import React, { useState, useEffect } from "react";
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "@react-native-vector-icons/material-icons";

const dummyChats = [
  {
    id: "1",
    name: "Acme Corp",
    lastMessage: "Hi John, we loved your profile!",
    profilePic:  "https://randomuser.me/api/portraits/men/75.jpg",
    timestamp: "10:45 AM",
    isCompany: true,
  },
  {
    id: "2",
    name: "Jane Doe",
    lastMessage: "I'm interested in the Frontend role.",
    profilePic:  "https://randomuser.me/api/portraits/men/75.jpg",
    timestamp: "Yesterday",
    isCompany: false,
  },
  {
    id: "3",
    name: "Globex Inc",
    lastMessage: "Can we schedule an interview tomorrow?",
    profilePic: "https://randomuser.me/api/portraits/men/75.jpg",
    timestamp: "2 days ago",
    isCompany: true,
  },
  {
    id: "4",
    name: "Mark Spencer",
    lastMessage: "Sent my resume for review!",
    profilePic:  "https://randomuser.me/api/portraits/men/75.jpg",
    timestamp: "3 days ago",
    isCompany: false,
  },
];

const ChatScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [chats, setChats] = useState(dummyChats);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.chatCard, { backgroundColor: colors.surface }]}
      onPress={() => navigation.navigate("Message", { matchId: item.id })}
    >
      <Image source={{ uri: item.profilePic }} style={styles.avatar} />
      <View style={styles.chatContent}>
        <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
        <Text style={[styles.lastMessage, { color: colors.textSecondary }]} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <Text style={[styles.timestamp, { color: colors.textSecondary }]}>{item.timestamp}</Text>
    </TouchableOpacity>
  );

  return (
   <SafeAreaView style={[{ flex: 1, backgroundColor: colors.background }]} edges={['bottom','top']}>
           {/* 🔹 Header with Back + Title + Edit */}
           <View style={[styles.headerBar, { borderBottomColor: colors.surface }]}>
             <TouchableOpacity onPress={() => navigation.goBack()} style={{flexDirection:'row',alignItems:'center'}}>
               <Icon name="arrow-back" size={24} color={colors.text} />
                    <Text style={[styles.headerTitle, { color: colors.text,marginLeft:10 }]}>Your Inbox</Text>
             </TouchableOpacity>
     
        
     
            
           </View>
             <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
    </SafeAreaView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
  },
  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  chatContent: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  lastMessage: {
    fontSize: 14,
    marginTop: 4,
  },
  timestamp: {
    fontSize: 12,
    marginLeft: 8,
  },
    headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  header: {
    alignItems: "center",
    padding: 20,
    marginBottom: 10,
  },
});
