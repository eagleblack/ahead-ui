// HomeScreen.js
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  RefreshControl,
  FlatList,
  Linking,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { Card, Avatar, FAB } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";
import { useTheme } from "../context/ThemeContext";
import CustomHeader from "../components/CustomHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, toggleLike, toggleLikeOptimistic } from "../store/feedSlice";
import Hyperlink from "react-native-hyperlink";
import { timeAgo } from "../utils/time";

const NEWS_URL = "https://feeds.feedburner.com/ndtvnews-top-stories";

const HomeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.feed);

  const [refreshing, setRefreshing] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("Post");
  const [news, setNews] = React.useState([]);
  const [expanded, setExpanded] = React.useState({});

  const fetchNews = async () => {
    try {
      const response = await fetch(NEWS_URL);
      const text = await response.text();
      const items = [...text.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);

      const formatted = items.slice(0, 10).map((item, index) => {
        const title = (item.match(/<title>(.*?)<\/title>/)?.[1] || "")
          .replace("<![CDATA[", "")
          .replace("]]>", "");
        const link = item.match(/<link>(.*?)<\/link>/)?.[1] || "";
        const description = (item.match(/<description>(.*?)<\/description>/)?.[1] || "")
          .replace("<![CDATA[", "")
          .replace("]]>", "");
        const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || "";
        const media = item.match(/<media:content[^>]+url="(.*?)"/)?.[1];
        const enclosure = item.match(/<enclosure[^>]+url="(.*?)"/)?.[1];
        const imageUrl = media || enclosure || `https://picsum.photos/400/200?random=${index}`;
        return {
          id: "news-" + index,
          title,
          content: description,
          imageUrl,
          readMoreUrl: link,
          publishedAt: pubDate,
        };
      });
      setNews(formatted);
    } catch (err) {
      console.error("Error fetching news:", err);
    }
  };

  useEffect(() => {
    dispatch(fetchPosts());
    fetchNews();
  }, [dispatch]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchPosts());
    await fetchNews();
    setRefreshing(false);
  };

  const handleLike = (post) => {
    dispatch(toggleLikeOptimistic({ postId: post.id }));
    dispatch(toggleLike(post));
  };

  // --- Post Card ---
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
                <Text style={[styles.userTagline, { color: colors.textSecondary }]}>
                  {item.user.tagline}
                </Text>
              </View>
            </View>
            <Text style={[styles.timeAgo, { color: colors.textSecondary }]}>
              {timeAgo(item.createdAt)}
            </Text>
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
              <TouchableOpacity style={styles.actionItem} onPress={() => handleLike(item)}>
                <Icon
                  name={item.likedByCurrentUser ? "favorite" : "favorite-border"}
                  size={20}
                  color={item.likedByCurrentUser ? colors.primary : colors.textSecondary}
                />
                <Text style={[styles.statsText, { color: colors.text }]}>
                  {item.totalLikes || 0}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => navigation.navigate("Comments")}
              >
                <Icon name="chat-bubble-outline" size={20} color={colors.textSecondary} />
                <Text style={[styles.statsText, { color: colors.text }]}>
                  {item.totalComments || 0}
                </Text>
              </TouchableOpacity>

              <Icon
                name="share"
                size={20}
                color={colors.textSecondary}
                style={{ marginLeft: 12 }}
              />
            </View>

            <TouchableOpacity>
              <Icon name="bookmark-border" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>
    );
  };

  // --- News Card ---
  const renderNews = ({ item }) => (
    <Card style={[styles.newsCard, { backgroundColor: colors.surface }]}>
      {item.imageUrl && <Card.Cover source={{ uri: item.imageUrl }} style={styles.newsImage} />}
      <Card.Content>
        <Text style={[styles.newsTitle, { color: colors.text }]}>{item.title}</Text>
        <Text style={[styles.newsSummary, { color: colors.textSecondary }]} numberOfLines={3}>
          {item.content}
        </Text>
        {item.readMoreUrl && (
          <TouchableOpacity
            style={styles.readMoreButton}
            onPress={() => Linking.openURL(item.readMoreUrl)}
          >
            <Text style={styles.readMoreText}>Read Full Article</Text>
          </TouchableOpacity>
        )}
      </Card.Content>
    </Card>
  );

  const renderContent = () => {
    if (activeTab === "Post") {
      if (loading && posts.length === 0) {
        return (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        );
      }
      return (
        <FlatList
          data={posts}
          renderItem={renderPost}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          showsVerticalScrollIndicator={false}
        />
      );
    }

    if (activeTab === "News") {
      return (
        <FlatList
          data={news}
          renderItem={renderNews}
          keyExtractor={(item, index) => String(index)}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          showsVerticalScrollIndicator={false}
        />
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <CustomHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        <View style={styles.content}>{renderContent()}</View>
        <FAB
          icon="pencil"
          onPress={() => navigation.navigate("AddPost")}
          style={[styles.fab, { backgroundColor: colors.link }]}
          color="#fff"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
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
  newsCard: { marginBottom: 16, borderRadius: 12, elevation: 3 },
  newsImage: { height: 180, borderRadius: 12 },
  newsTitle: { fontSize: 16, fontWeight: "bold", marginVertical: 8 },
  newsSummary: { fontSize: 14, lineHeight: 20 },
  readMoreButton: { marginTop: 6 },
  readMoreText: { color: "#1e88e5", fontWeight: "600" },
  fab: { position: "absolute", bottom: 16, right: 16, elevation: 6 },
});

export default HomeScreen;
