import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Avatar, Card, Button } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";
import { useTheme } from "../context/ThemeContext";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const NotificationsScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [notifications, setNotifications] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const mockNotifications = [
    {
      id: "1",
      type: "follower",
      title: "New Follower",
      message: "Sarah Johnson started following you",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      timeAgo: "2 min ago",
      read: false,
      actionType: "follow",
      userId: "user123",
    },
    {
      id: "2",
      type: "admin",
      title: "Post Approved",
      message:
        'Your post "Building React Native Apps" has been approved and is now live',
      icon: "check-circle",
      timeAgo: "1 hour ago",
      read: false,
      actionType: "post_approved",
      postId: "post456",
    },
    {
      id: "3",
      type: "follower",
      title: "Like",
      message: "Mike Chen liked your post",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      timeAgo: "2 hours ago",
      read: true,
      actionType: "like",
      postId: "post789",
    },
    {
      id: "4",
      type: "admin",
      title: "Article Under Review",
      message:
        'Your article "The Future of Mobile Development" is currently under review',
      icon: "schedule",
      timeAgo: "4 hours ago",
      read: true,
      actionType: "article_review",
      articleId: "article101",
    },
    {
      id: "5",
      type: "follower",
      title: "Comment",
      message: "Emma Davis commented on your post",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      timeAgo: "1 day ago",
      read: true,
      actionType: "comment",
      postId: "post789",
    },
    {
      id: "6",
      type: "system",
      title: "Weekly Summary",
      message: "Your posts received 45 likes and 12 comments this week",
      icon: "analytics",
      timeAgo: "3 days ago",
      read: true,
      actionType: "weekly_summary",
    },
    {
      id: "7",
      type: "admin",
      title: "Profile Verification",
      message: "Your profile has been verified! You now have a verified badge.",
      icon: "verified",
      timeAgo: "1 week ago",
      read: true,
      actionType: "profile_verified",
    },
    {
      id: "8",
      type: "follower",
      title: "New Follower",
      message: "Tech Recruiter Alex started following you",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
      timeAgo: "1 week ago",
      read: true,
      actionType: "follow",
      userId: "user789",
    },
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setNotifications(mockNotifications);
    setRefreshing(false);
  };

  const markAsRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  const markAllAsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const handleNotificationPress = (notification) => {
    if (!notification.read) markAsRead(notification.id);

    switch (notification.actionType) {
      case "follow":
        console.log("Navigate to user profile:", notification.userId);
        break;
      case "like":
      case "comment":
        console.log("Navigate to post:", notification.postId);
        break;
      case "post_approved":
        console.log("Navigate to approved post:", notification.postId);
        break;
      case "article_review":
        console.log("Navigate to article:", notification.articleId);
        break;
      default:
        break;
    }
  };

  const getNotificationIcon = (notification) => (
    <View style={styles.iconWrapper}>
      {notification.avatar ? (
        <Avatar.Image size={40} source={{ uri: notification.avatar }} />
      ) : (
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: getIconColor(notification.icon) },
          ]}
        >
          <Icon
            name={getIconName(notification.icon)}
            size={24}
            color={colors.text}
          />
        </View>
      )}
    </View>
  );

  const getIconColor = (icon) => {
    const config = {
      "check-circle": colors.primary,
      schedule: colors.secondary,
      analytics: colors.primary,
      verified: colors.primary,
    };
    return config[icon] || colors.textSecondary;
  };

  const getIconName = (icon) => {
    const config = {
      "check-circle": "check-circle",
      schedule: "schedule",
      analytics: "analytics",
      verified: "verified",
    };
    return config[icon] || "notifications";
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleNotificationPress(item)}
      style={[styles.notificationItem, !item.read && styles.unreadNotification]}
    >
      <Card
        style={[styles.notificationCard, { backgroundColor: colors.surface }]}
      >
        <Card.Content style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            {getNotificationIcon(item)}
            <View style={styles.notificationText}>
              <Text style={[styles.notificationTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text
                style={[
                  styles.notificationMessage,
                  { color: colors.textSecondary },
                ]}
                numberOfLines={2}
              >
                {item.message}
              </Text>
              <Text style={[styles.timeAgo, { color: colors.textSecondary }]}>
                {item.timeAgo}
              </Text>
            </View>
            {!item.read && (
              <View
                style={[
                  styles.unreadIndicator,
                  { backgroundColor: colors.primary },
                ]}
              />
            )}
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  const getUnreadCount = () => notifications.filter((n) => !n.read).length;

  return (
    <SafeAreaView style={{  backgroundColor: colors.background }}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <View style={styles.headerTop}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Notifications {getUnreadCount() > 0 && `(${getUnreadCount()})`}
          </Text>
          {getUnreadCount() > 0 && (
            <Button
              mode="text"
              onPress={markAllAsRead}
              textColor={colors.primary}
            >
              Mark all read
            </Button>
          )}
        </View>
      </View>

      {/* List */}
   <FlatList
  data={notifications}
  renderItem={renderNotification}
  keyExtractor={(item) => item.id}
  showsVerticalScrollIndicator={false}
  refreshControl={
    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  }
  contentContainerStyle={{
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 0,     // 👈 no forced gap
    flexGrow: 1,          // 👈 let list stretch
  }}
  ListFooterComponent={<View style={{ height: 16 }} />} // 👈 tiny footer, not 100px
/>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    justifyContent: "center",
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  notificationItem: { marginBottom: 8 },
  notificationCard: { elevation: 1 },
  unreadNotification: {},
  notificationContent: { paddingVertical: 12 },
  notificationHeader: { flexDirection: "row", alignItems: "center" },
  iconWrapper: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationText: { flex: 1, marginRight: 8 },
  notificationTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  notificationMessage: { fontSize: 14, lineHeight: 20, marginBottom: 4 },
  timeAgo: { fontSize: 12 },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: "center",
    marginLeft: 8,
  },
  emptyState: { alignItems: "center", justifyContent: "center", padding: 64 },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: { fontSize: 16, textAlign: "center", lineHeight: 24 },
});

export default NotificationsScreen;
