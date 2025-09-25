// ExpertScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Card, Avatar } from "react-native-paper";
import Icon from "@react-native-vector-icons/material-icons";
import { useTheme } from "../context/ThemeContext";

// Dummy services
const dummyServices = [
  { id: "1", title: "Career Guidance", price: "₹500", description: "30 min video consultation" },
  { id: "2", title: "Portfolio Review", price: "₹800", description: "Detailed feedback session" },
];

const ExpertonScreen = ({navigation}) => {
  const { colors } = useTheme();

  // Simulate expert state (toggle to test UI)
  const [isVerified, setIsVerified] = useState(false);

  // ---- FORM STATE ----
  const [form, setForm] = useState({
    name: "",
    profession: "",
    bio: "",
  });

  // ---- Handlers ----
  const handleSubmitVerification = () => {
    console.log("Form submitted:", form);
    setIsVerified(true); // pretend success
  };

  const renderForm = () => (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    >

      <Text style={[styles.heading, { color: colors.text }]}>
        Become an Expert on Ahead
      </Text>
      <Text style={[styles.subHeading, { color: colors.textSecondary }]}>
        Get your verified badge today and connect with people seeking your expertise.
      </Text>

      <Card style={[styles.formCard, { backgroundColor: colors.surface }]}>
        <Card.Content>
          <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
          <TextInput
            placeholder="Enter your full name"
            style={[styles.input, { borderColor: colors.textSecondary, color: colors.text }]}
            value={form.name}
            onChangeText={(t) => setForm({ ...form, name: t })}
          />

          <Text style={[styles.label, { color: colors.text }]}>Profession</Text>
          <TextInput
            placeholder="Eg: Psychologist, Career Coach"
            style={[styles.input, { borderColor: colors.textSecondary, color: colors.text }]}
            value={form.profession}
            onChangeText={(t) => setForm({ ...form, profession: t })}
          />

          <Text style={[styles.label, { color: colors.text }]}>Short Bio</Text>
          <TextInput
            placeholder="Introduce yourself in 2–3 lines"
            style={[
              styles.input,
              { borderColor: colors.textSecondary, height: 80, textAlignVertical: "top", color: colors.text },
            ]}
            value={form.bio}
            multiline
            onChangeText={(t) => setForm({ ...form, bio: t })}
          />

          <TouchableOpacity style={[styles.uploadButton, { borderColor: colors.primary }]}>
            <Icon name="upload-file" size={20} color={colors.primary} />
            <Text style={[styles.uploadText, { color: colors.primary }]}>
              Upload Certificates
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.submitButton, { backgroundColor: colors.primary }]}
            onPress={handleSubmitVerification}
          >
            <Text style={styles.submitText}>Submit for Verification</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    </ScrollView>
  );

  const renderDashboard = () => (
    <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
      {/* Expert Header */}
      <View style={styles.expertHeader}>
        <Avatar.Image size={60} source={{ uri: "https://i.pravatar.cc/150?img=5" }} />
        <View style={{ marginLeft: 12 }}>
          <Text style={[styles.userName, { color: colors.text }]}>Dr. Jane Doe</Text>
          <Text style={[styles.userProfession, { color: colors.textSecondary }]}>
            Career Coach
          </Text>
          <View style={styles.badgeRow}>
            <Icon name="verified" size={18} color={colors.primary} />
            <Text style={[styles.verifiedText, { color: colors.primary }]}>
              Verified Expert
            </Text>
          </View>
        </View>
      </View>

      {/* Services */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Services</Text>
      {dummyServices.map((s) => (
        <Card key={s.id} style={[styles.serviceCard, { backgroundColor: colors.surface }]}>
          <Card.Content>
            <View style={styles.serviceHeader}>
              <Text style={[styles.serviceTitle, { color: colors.text }]}>{s.title}</Text>
              <Text style={[styles.servicePrice, { color: colors.primary }]}>{s.price}</Text>
            </View>
            <Text style={[styles.serviceDesc, { color: colors.textSecondary }]}>
              {s.description}
            </Text>
          </Card.Content>
        </Card>
      ))}

      <TouchableOpacity
        style={[styles.addButton, { borderColor: colors.primary }]}
        onPress={() => console.log("Add Service")}
      >
        <Icon name="add-circle-outline" size={22} color={colors.primary} />
        <Text style={[styles.addText, { color: colors.primary }]}>Add New Service</Text>
      </TouchableOpacity>

      {/* Availability */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Availability</Text>
      <Card style={[styles.availabilityCard, { backgroundColor: colors.surface }]}>
        <Card.Content>
          <Text style={[styles.availabilityText, { color: colors.textSecondary }]}>
            Set your calendar slots so people can book sessions with you.
          </Text>
          <TouchableOpacity
            style={[styles.manageButton, { backgroundColor: colors.primary }]}
            onPress={() => console.log("Manage Availability")}
          >
            <Text style={styles.manageText}>Manage Availability</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    </ScrollView>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
             <View style={[styles.headerBar, { borderBottomColor: colors.surface }]}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: "row", alignItems: "center" }}>
                          <Icon name="arrow-back" size={24} color={colors.text} />
                          <Text style={[styles.headerTitle, { color: colors.text, marginLeft: 10 }]}>
                            {isVerified ?'Manage Services' : 'Become an Expert'}
                          </Text>
                        </TouchableOpacity>
                      </View>
      {isVerified ? renderDashboard() : renderForm()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 6 },
  subHeading: { fontSize: 14, marginBottom: 16, lineHeight: 20 },
  formCard: { borderRadius: 12, padding: 10, elevation: 3 },
  label: { fontSize: 14, fontWeight: "600", marginTop: 12 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginTop: 6,
    fontSize: 14,
  },
  uploadButton: {
    marginTop: 16,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: { marginLeft: 8, fontWeight: "600" },
  submitButton: {
    marginTop: 20,
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontWeight: "bold", fontSize: 16 },

  // Expert Dashboard
  expertHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  userName: { fontSize: 18, fontWeight: "bold" },
  userProfession: { fontSize: 14 },
  badgeRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  verifiedText: { marginLeft: 4, fontSize: 12, fontWeight: "600" },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 8, marginTop: 16 },
  serviceCard: { borderRadius: 12, marginBottom: 12, elevation: 2 },
  serviceHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  serviceTitle: { fontSize: 15, fontWeight: "600" },
  servicePrice: { fontSize: 14, fontWeight: "bold" },
  serviceDesc: { fontSize: 13 },
  addButton: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  addText: { marginLeft: 6, fontWeight: "600" },
  availabilityCard: { borderRadius: 12, padding: 12, elevation: 2 },
  availabilityText: { fontSize: 14, marginBottom: 12 },
  manageButton: { borderRadius: 8, padding: 12, alignItems: "center" },
  manageText: { color: "#fff", fontWeight: "bold" },
  headerBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 18, fontWeight: "700" },
});

export default ExpertonScreen;
