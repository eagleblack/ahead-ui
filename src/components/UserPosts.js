// UserPosts.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Alert,
} from "react-native";
import { Avatar, Card } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";
import Hyperlink from "react-native-hyperlink";
import { useTheme } from "../context/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import {
  listenToUserPosts,
  toggleLikeUserPost,
  toggleUserPostOptimistic,
} from "../store/userPostsSlice";
import { toggleLikeOptimistic } from "../store/feedSlice";
import firestore from "@react-native-firebase/firestore";
import { timeAgo } from "../utils/time";

export default function UserPosts() {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.userPosts);
  const { user: userData } = useSelector((state) => state.user);
  const [expanded, setExpanded] = useState({});
  console.log(posts)
  useEffect(() => {
    if (posts.length === 0) {
      dispatch(listenToUserPosts());
    }
  }, [dispatch, posts.length]);

  const handleDeletePost = (postId) => {
    Alert.alert(
      "Delete Post",
      "Are you sure you want to delete this post?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await firestore().collection("posts").doc(postId).delete();
            } catch (err) {
              console.error("❌ Error deleting post:", err);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (posts.length === 0) {
    return (
      <View style={styles.loader}>
        <Text style={{ color: colors.text, fontSize: 16 }}>No posts yet</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => {
    const isExpanded = expanded[item.id];
    const displayText = isExpanded
      ? item.content
      : item.content?.slice(0, 100) + (item.content?.length > 100 ? "..." : "");

    return (
      <Card
        style={[
          styles.postCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Card.Content>
          {/* Header */}
          <View style={styles.postHeader}>
            <View style={styles.userInfo}>
              <Avatar.Image
                size={40}
                source={{ uri: item.userAvatar || "https://i.pravatar.cc/150" }}
              />
              <View style={styles.userDetails}>
                <Text style={[styles.userName, { color: colors.text }]}>
                  {userData.name || "Anonymous"}
                </Text>
                <Text
                  style={[styles.userTagline, { color: colors.textSecondary }]}
                >
                  {userData?.profileTitle || ""}
                </Text>
              </View>
            </View>

            <View style={styles.headerRight}>
              <Text style={[styles.timeAgo, { color: colors.textSecondary }]}>
                {timeAgo(item.createdAt)}
              </Text>
           
            </View>
          </View>

          {/* Content */}
          {item.content ? (
            <Hyperlink
              linkStyle={{
                color: colors.link,
                textDecorationLine: "underline",
              }}
              onPress={(url) => Linking.openURL(url)}
            >
              <Text style={[styles.postContent, { color: colors.text }]}>
                {displayText}
              </Text>
            </Hyperlink>
          ) : null}

          {/* Read More */}
          {item.content?.length > 100 && (
            <TouchableOpacity
              onPress={() =>
                setExpanded((prev) => ({
                  ...prev,
                  [item.id]: !isExpanded,
                }))
              }
            >
              <Text
                style={{
                  color: colors.primary,
                  marginTop: 4,
                  fontWeight: "600",
                }}
              >
                {isExpanded ? "Read less" : "Read more"}
              </Text>
            </TouchableOpacity>
          )}

          {/* Image */}
          {item.imageUrl && (
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.postImage}
              resizeMode="cover"
            />
          )}

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => {
                  dispatch(toggleUserPostOptimistic({ postId: item.id }));
                  dispatch(toggleLikeUserPost(item));
                  dispatch(toggleLikeOptimistic({ postId: item.id }));
                }}
              >
                <Icon
                  name={item.likedByCurrentUser ? "favorite" : "favorite-border"}
                  size={20}
                  color={
                    item.likedByCurrentUser
                      ? colors.primary
                      : colors.textSecondary
                  }
                />
                <Text
                  style={[styles.statsText, { color: colors.text }]}
                >
                  {item.totalLikes || 0}
                </Text>
              </TouchableOpacity>

              <View style={styles.actionItem}>
                <Icon
                  name="chat-bubble-outline"
                  size={20}
                  color={colors.textSecondary}
                />
                <Text style={[styles.statsText, { color: colors.text }]}>
                  {item.comments || 0}
                </Text>
              </View>

              <TouchableOpacity style={styles.actionItem}>
                <Icon
                  name="share"
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>

                 <TouchableOpacity
                style={styles.actionItem}
                onPress={() => handleDeletePost(item.id)}
              >
                <Icon name="delete-outline" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

  return (
    <FlatList
      data={posts}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 12 }}
      nestedScrollEnabled={true}
    />
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  postCard: {
    marginBottom: 16,
   
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  userInfo: { flexDirection: "row", alignItems: "center", flex: 1 },
  userDetails: { marginLeft: 10, flexShrink: 1 },
  userName: { fontWeight: "bold", fontSize: 15 },
  userTagline: { fontSize: 12 },
  headerRight: {
    alignItems: "flex-end",
    marginLeft: 10,
  },
  deleteBtn: {
    marginTop: 2,
  },
  timeAgo: { fontSize: 12 },
  postContent: { marginVertical: 8, fontSize: 14, lineHeight: 20 },
  postImage: {
    width: "100%",
    borderRadius: 8,
    marginTop: 8,
    minHeight: 200,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  actionsRow: { flexDirection: "row", alignItems: "center" },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
  },
  statsText: { fontSize: 14, marginLeft: 4 },
});
