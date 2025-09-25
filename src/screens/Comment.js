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

const mockComments = [
  { user: { name: "Alice", avatar: "https://randomuser.me/api/portraits/women/68.jpg" }, comment: "Hello" },
  { user: { name: "Bob", avatar: "https://randomuser.me/api/portraits/men/65.jpg" }, comment: "World" },
];

const CommentScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState("");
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

  const handleSendComment = () => {
    if (!newComment.trim()) return;
    const commentToAdd = { user: { name: "You", avatar: "https://randomuser.me/api/portraits/lego/1.jpg" }, comment: newComment };
    setComments([commentToAdd, ...comments]);
    setNewComment("");
    setTimeout(() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true }), 100);
  };

  const renderComment = ({ item }) => (
    <View style={[styles.commentCard, { backgroundColor: colors.surface }]}>
      <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={[styles.userName, { color: colors.text }]}>{item.user.name}</Text>
        <Text style={[styles.commentText, { color: colors.textSecondary }]}>{item.comment}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={[styles.headerBar, { borderBottomColor: colors.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: "row", alignItems: "center" }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
          <Text style={[styles.headerTitle, { color: colors.text, marginLeft: 10 }]}>Comments</Text>
        </TouchableOpacity>
      </View>

      {/* Comment List */}
      <FlatList
        ref={flatListRef}
        contentContainerStyle={{ padding: 16, paddingBottom: 16 }}
        data={comments}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderComment}
        inverted
      />

      {/* Input */}
      <View style={[styles.inputContainer, { backgroundColor: colors.surface, paddingBottom: keyboardHeight }]}>
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Write a comment..."
          placeholderTextColor={colors.textSecondary}
          value={newComment}
          onChangeText={setNewComment}
        />
        <TouchableOpacity onPress={handleSendComment} style={styles.sendBtn}>
          <Icon name="send" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CommentScreen;

const styles = StyleSheet.create({
  headerBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  commentCard: { flexDirection: "row", padding: 12, borderRadius: 16, marginBottom: 12, elevation: 2, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  commentContent: { flex: 1 },
  userName: { fontWeight: "700", fontSize: 16, marginBottom: 2 },
  commentText: { fontSize: 14, lineHeight: 20 },
  inputContainer: { flexDirection: "row", paddingHorizontal: 16, paddingVertical: 8, borderTopWidth: 2, borderTopColor: "#4B7BE5", alignItems: "center" },
  input: { flex: 1, height: 44, paddingHorizontal: 12, borderRadius: 22, backgroundColor: "rgba(0,0,0,0.05)", marginRight: 8 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#4B7BE5", alignItems: "center", justifyContent: "center" },
});
