// PostJobScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { TextInput, Button, Card } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";

import { useTheme } from "../context/ThemeContext";
import { pick, types, isCancel } from "@react-native-documents/picker";
const PostJobScreen = ({ navigation }) => {
  const { colors } = useTheme();   

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    salary: "",
    experience: "",
    skills: "",
    description: "",
    deadline: "",
  });

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

const handleUploadExcel = async () => {
  try {
    const res = await pick({
      type: [types.xlsx, types.csv], // support Excel + CSV
    });

    if (isCancel(res)) {
      console.log("User cancelled file picker");
      return;
    }

    console.log("File picked:", res);
    // res.uri -> file path
    // Later: send this file to LLM or parse job info
  } catch (err) {
    console.error("Error picking document:", err);
  }
};
  const handleSubmit = () => {
    console.log("Job Posted:", form);
    // Later: send to Firestore or API
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[styles.headerBar, { borderBottomColor: colors.surface }]}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Icon name="arrow-back" size={24} color={colors.text} />
          <Text
            style={[styles.headerTitle, { color: colors.text, marginLeft: 10 }]}
          >
            Post a Job
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Upload Excel */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Content>
            <TouchableOpacity
              style={[styles.uploadBox, { borderColor: colors.primary }]}
              onPress={handleUploadExcel}
            >
              <Icon name="upload-file" size={32} color={colors.primary} />
              <Text style={[styles.uploadText, { color: colors.text }]}>
                Upload Excel File to Add Job
              </Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Job Form */}
        <Card style={[styles.card, { backgroundColor: colors.surface }]}>
          <Card.Content>
            <TextInput
              label="Job Title"
              mode="outlined"
              value={form.title}
              onChangeText={(t) => handleInputChange("title", t)}
              style={styles.input}
            />
            <TextInput
              label="Company Name"
              mode="outlined"
              value={form.company}
              onChangeText={(t) => handleInputChange("company", t)}
              style={styles.input}
            />
            <TextInput
              label="Location"
              mode="outlined"
              value={form.location}
              onChangeText={(t) => handleInputChange("location", t)}
              style={styles.input}
            />
            <TextInput
              label="Job Type (e.g. Full-time, Part-time)"
              mode="outlined"
              value={form.type}
              onChangeText={(t) => handleInputChange("type", t)}
              style={styles.input}
            />
            <TextInput
              label="Salary Range"
              mode="outlined"
              value={form.salary}
              onChangeText={(t) => handleInputChange("salary", t)}
              style={styles.input}
            />
            <TextInput
              label="Experience Required"
              mode="outlined"
              value={form.experience}
              onChangeText={(t) => handleInputChange("experience", t)}
              style={styles.input}
            />
            <TextInput
              label="Skills (comma separated)"
              mode="outlined"
              value={form.skills}
              onChangeText={(t) => handleInputChange("skills", t)}
              style={styles.input}
            />
            <TextInput
              label="Application Deadline"
              mode="outlined"
              placeholder="YYYY-MM-DD"
              value={form.deadline}
              onChangeText={(t) => handleInputChange("deadline", t)}
              style={styles.input}
            />
            <TextInput
              label="Job Description"
              mode="outlined"
              value={form.description}
              onChangeText={(t) => handleInputChange("description", t)}
              style={styles.input}
              multiline
              numberOfLines={4}
            />

            <Button
              mode="contained"
              onPress={handleSubmit}
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
            >
              Post Job
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  scrollContent: { padding: 12, paddingBottom: 40 },
  card: {
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  uploadBox: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: { marginTop: 8, fontSize: 14, fontWeight: "500" },
  input: { marginBottom: 12, backgroundColor: "transparent" },
  submitBtn: { marginTop: 16, borderRadius: 8, paddingVertical: 6 },
});

export default PostJobScreen;
