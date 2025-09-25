// GroupScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Avatar, Card, Divider } from "react-native-paper";
import Icon from  'react-native-vector-icons/MaterialIcons'
import { useTheme } from "../context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

const GroupScreen = ({navigation}) => {
  const { colors } = useTheme();
  const [groups, setGroups] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const mockGroups = [{
      id: "g12",
      name: "Project Team",
      lastMessage: "Mike: Deadline is tomorrow!",
      lastMessageTime: "1 hour ago",
      unread: false,
      members: [
        "https://randomuser.me/api/portraits/men/4.jpg",
        "https://randomuser.me/api/portraits/women/5.jpg",
        "https://randomuser.me/api/portraits/women/6.jpg",
        "https://randomuser.me/api/portraits/men/7.jpg",
      ],
    },
    {
      id: "g36",
      name: "Book Club",
      lastMessage: "Emma: Don’t forget our meeting on Friday.",
      lastMessageTime: "3 hours ago",
      unread: true,
      members: [
        "https://randomuser.me/api/portraits/women/8.jpg",
        "https://randomuser.me/api/portraits/men/9.jpg",
      ],
    },
    {
      id: "g45",
      name: "Gaming Squad",
      lastMessage: "Alex: Ready for tonight’s match?",
      lastMessageTime: "Yesterday",
      unread: false,
      members: [
        "https://randomuser.me/api/portraits/men/10.jpg",
        "https://randomuser.me/api/portraits/men/11.jpg",
        "https://randomuser.me/api/portraits/women/12.jpg",
      ],
    },
  ];

  useEffect(() => {
    setGroups(mockGroups);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setGroups(mockGroups);
    setRefreshing(false);
  };

  const renderGroup = ({ item }) => (
    <TouchableOpacity activeOpacity={0.8} style={styles.groupItem} onPress={()=>{navigation.navigate("GroupChats")}}>
      <Card style={[styles.groupCard, { backgroundColor: colors.surface }]}>
        <Card.Content style={styles.groupContent}>
          <View style={styles.groupHeader}>
            <View style={styles.avatarRow}>
              {item.members.slice(0, 3).map((uri, index) => (
                <Avatar.Image
                  key={index}
                  size={44}
                  source={{ uri }}
                  style={[
                    styles.groupAvatar,
                    { marginLeft: index === 0 ? 0 : -14, borderColor: colors.background },
                  ]}
                />
              ))}
            </View>
            <View style={styles.groupText}>
              <Text style={[styles.groupName, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text
                style={[styles.lastMessage, { color: colors.textSecondary }]}
                numberOfLines={1}
              >
                {item.lastMessage}
              </Text>
            </View>
            <View style={styles.groupMeta}>
              <Text style={[styles.timeAgo, { color: colors.textSecondary }]}>
                {item.lastMessageTime}
              </Text>
              {item.unread && (
                <View
                  style={[
                    styles.unreadIndicator,
                    { backgroundColor: colors.primary },
                  ]}
                />
              )}
            </View>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
           <SafeAreaView style={{ flex:1, backgroundColor: colors.background }}>
     <View style={[styles.header, { backgroundColor: colors.surface }]}>
  <View style={styles.headerTop}>
    <Text style={[styles.headerTitle, { color: colors.text }]}>
      Groups 
    </Text>
  </View>
</View>
   
      <FlatList
        data={groups}
        renderItem={renderGroup}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <Divider style={{ marginVertical: 8, backgroundColor: colors.secondary }} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="group" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Groups
            </Text>
            <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>
              You have no group messages yet.
            </Text>
          </View>
        }
      />
  
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: { padding: 16 },
  groupItem: {},
  groupCard: {
    borderRadius: 12,
    elevation: 2,
  },
  groupContent: { paddingVertical: 12 },
  groupHeader: { flexDirection: "row", alignItems: "center" },
  avatarRow: { flexDirection: "row" },
  groupAvatar: { borderWidth: 2 },
  groupText: { flex: 1, marginLeft: 12 },
  groupName: { fontSize: 16, fontWeight: "600" },
  lastMessage: { fontSize: 14, marginTop: 2 },
  groupMeta: { alignItems: "flex-end" },
  timeAgo: { fontSize: 12 },
  unreadIndicator: { width: 10, height: 10, borderRadius: 5, marginTop: 6 },
  emptyState: { alignItems: "center", justifyContent: "center", padding: 64 },
  emptyTitle: { fontSize: 20, fontWeight: "bold", marginTop: 16, marginBottom: 8 },
  emptyMessage: { fontSize: 16, textAlign: "center", lineHeight: 24 },
   header: {paddingHorizontal: 10,paddingVertical:6,justifyContent:'center' }, // removed border bottom
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
});

export default GroupScreen;
