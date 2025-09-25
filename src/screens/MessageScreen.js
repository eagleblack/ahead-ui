import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  Keyboard,
  Platform,
} from "react-native";
import Icon from "@react-native-vector-icons/material-icons";
import { useTheme } from "../context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const mockMessages = [
  { id: "1", user: "Alice", avatar: "https://randomuser.me/api/portraits/women/68.jpg", text: "Hey, how are you?" },
  { id: "2", user: "You", avatar: "https://randomuser.me/api/portraits/lego/1.jpg", text: "I'm good! How about you?" },
  { id: "3", user: "Alice", avatar: "https://randomuser.me/api/portraits/women/68.jpg", text: "Doing great, thanks!" },
];

const MessageScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const flatListRef = useRef();

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", (e) => setKeyboardHeight(e.endCoordinates.height));
    const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardHeight(0));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    const msgToAdd = { id: Date.now().toString(), user: "You", avatar: "https://randomuser.me/api/portraits/lego/1.jpg", text: newMessage };
    setMessages([...messages, msgToAdd]);
    setNewMessage("");
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }) => {
    const isMe = item.user === "You";
    return (
      <View style={[styles.messageRow, isMe ? styles.messageRight : styles.messageLeft]}>
        {!isMe && <Image source={{ uri: item.avatar }} style={styles.avatar} />}
        <View style={[styles.messageBubble, { backgroundColor: isMe ? "#4B7BE5" : colors.surface }]}>
          <Text style={[styles.messageText, { color: isMe ? "white" : colors.text }]}>{item.text}</Text>
        </View>
        {isMe && <Image source={{ uri: item.avatar }} style={styles.avatar} />}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={[styles.headerBar, { borderBottomColor: colors.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: "row", alignItems: "center" }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
          <Text style={[styles.headerTitle, { color: colors.text, marginLeft: 10 }]}>Chat</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 16, paddingBottom: 16 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Input */}
      <View style={[styles.inputContainer, { paddingBottom: keyboardHeight, backgroundColor: colors.surface }]}>
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Type a message..."
          placeholderTextColor={colors.textSecondary}
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <TouchableOpacity onPress={handleSendMessage} style={styles.sendBtn}>
          <Icon name="send" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MessageScreen;

const styles = StyleSheet.create({
  headerBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  messageRow: { flexDirection: "row", alignItems: "flex-end", marginBottom: 12 },
  messageLeft: { justifyContent: "flex-start" },
  messageRight: { justifyContent: "flex-end", alignSelf: "flex-end" },
  avatar: { width: 36, height: 36, borderRadius: 18, marginHorizontal: 8 },
  messageBubble: { maxWidth: "70%", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 },
  messageText: { fontSize: 14, lineHeight: 20 },
  inputContainer: { flexDirection: "row", paddingHorizontal: 16, paddingVertical: 8, borderTopWidth: 2, borderTopColor: "#4B7BE5", alignItems: "center" },
  input: { flex: 1, height: 44, paddingHorizontal: 12, borderRadius: 22, backgroundColor: "rgba(0,0,0,0.05)", marginRight: 8 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#4B7BE5", alignItems: "center", justifyContent: "center" },
});
