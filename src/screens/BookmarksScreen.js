// BookmarksScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { Card, Avatar } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";
import { useTheme } from "../context/ThemeContext";
import { timeAgo } from "../utils/time";
import Hyperlink from "react-native-hyperlink";
import { SafeAreaView } from "react-native-safe-area-context";

// --- Dummy data for bookmarked posts ---
const dummyBookmarks = [
  {
    id: "1",
    user: { name: "Alice Johnson", avatar: "https://i.pravatar.cc/150?img=1", tagline: "Frontend Dev" },
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque sit amet.",
    imageUrl: "https://picsum.photos/400/200?random=1",
    likedByCurrentUser: true,
    totalLikes: 12,
    totalComments: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    user: { name: "Bob Smith", avatar: "https://i.pravatar.cc/150?img=2", tagline: "Designer" },
    content: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    imageUrl: "https://picsum.photos/400/200?random=2",
    likedByCurrentUser: false,
    totalLikes: 5,
    totalComments: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    user: { name: "Carol Lee", avatar: "https://i.pravatar.cc/150?img=3", tagline: "Photographer" },
    content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    imageUrl: "https://picsum.photos/400/200?random=3",
    likedByCurrentUser: true,
    totalLikes: 20,
    totalComments: 8,
    createdAt: new Date().toISOString(),
  },
];

const BookmarksScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [expanded, setExpanded] = useState({}); // track expanded posts

  const handleLike = (postId) => {
    // dummy like toggle
    console.log("Liked post:", postId);
  };

  const renderPost = ({ item }) => {
    const isExpanded = expanded[item.id] || false;
    const displayText = isExpanded
      ? item.content
      : item.content?.slice(0, 100) + (item.content?.length > 100 ? "..." : "");

    return (
      <Card style={[styles.postCard, { backgroundColor: colors.surface }]}>
        <Card.Content>
          {/* Header */}
          <View style={styles.postHeader}>
            <View style={styles.userInfo}>
              <Avatar.Image size={40} source={{ uri: item.user.avatar }} />
              <View style={styles.userDetails}>
                <Text style={[styles.userName, { color: colors.text }]}>{item.user.name}</Text>
                <Text style={[styles.userTagline, { color: colors.textSecondary }]}>{item.user.tagline}</Text>
              </View>
            </View>
            <Text style={[styles.timeAgo, { color: colors.textSecondary }]}>{timeAgo(item.createdAt)}</Text>
          </View>

          {/* Content */}
          {item.content && (
            <Hyperlink
              linkStyle={{ color: colors.link, textDecorationLine: "underline" }}
              onPress={(url) => Linking.openURL(url)}
            >
              <Text style={[styles.postContent, { color: colors.text }]}>{displayText}</Text>
            </Hyperlink>
          )}

          {item.content?.length > 100 && (
            <TouchableOpacity
              onPress={() => setExpanded((prev) => ({ ...prev, [item.id]: !isExpanded }))}
            >
              <Text style={{ color: colors.primary, marginTop: 4, fontWeight: "600" }}>
                {isExpanded ? "Read less" : "Read more"}
              </Text>
            </TouchableOpacity>
          )}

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
              <TouchableOpacity style={styles.actionItem} onPress={() => handleLike(item.id)}>
                <Icon
                  name={item.likedByCurrentUser ? "favorite" : "favorite-border"}
                  size={20}
                  color={item.likedByCurrentUser ? colors.primary : colors.textSecondary}
                />
                <Text style={[styles.statsText, { color: colors.text }]}>{item.totalLikes}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => navigation.navigate("Comments")}
              >
                <Icon name="chat-bubble-outline" size={20} color={colors.textSecondary} />
                <Text style={[styles.statsText, { color: colors.text }]}>{item.totalComments}</Text>
              </TouchableOpacity>

              <Icon
                name="share"
                size={20}
                color={colors.textSecondary}
                style={{ marginLeft: 12 }}
              />
            </View>

            <TouchableOpacity>
              <Icon name="bookmark" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>
    );
  };

  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top", "bottom"]}>

    <View style={[styles.container, { backgroundColor: colors.background }]}>
         <View style={[styles.headerBar, { borderBottomColor: colors.surface }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: "row", alignItems: "center" }}>
                  <Icon name="arrow-back" size={24} color={colors.text} />
                  <Text style={[styles.headerTitle, { color: colors.text, marginLeft: 10 }]}>BookMark</Text>
                </TouchableOpacity>
              </View>
      <FlatList
        data={dummyBookmarks}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
      </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  postCard: { marginBottom: 16, borderRadius: 12, elevation: 3 },
  postHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  userInfo: { flexDirection: "row", alignItems: "center" },
  userDetails: { marginLeft: 10 },
  userName: { fontWeight: "bold", fontSize: 15 },
  userTagline: { fontSize: 12 },
  timeAgo: { fontSize: 12 },
  postContent: { marginVertical: 8, fontSize: 14, lineHeight: 20 },
  postImage: { width: "100%", height: 200, borderRadius: 12, marginTop: 8 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  actionsRow: { flexDirection: "row", alignItems: "center" },
  actionItem: { flexDirection: "row", alignItems: "center", marginRight: 16 },
  statsText: { fontSize: 12, marginLeft: 4 },
    headerBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 18, fontWeight: "700" },
});

export default BookmarksScreen;
