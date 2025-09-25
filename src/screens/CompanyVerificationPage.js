import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useTheme } from "../context/ThemeContext";

// Wrapper to make TextInput follow theme properly
const ThemedTextInput = ({ style, ...props }) => {
  const { colors } = useTheme();
  return (
    <TextInput
      mode="outlined"
      style={[styles.input, style]}
      theme={{
        colors: {
          background: colors.background, // fixes floating label background
          text: colors.text,
          placeholder: colors.textSecondary || colors.text,
          primary: colors.primary, // outline + caret color
        },
      }}
      {...props}
    />
  );
};

const CompanyVerificationPage = () => {
  const { colors } = useTheme();
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [about, setAbout] = useState("");

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Company Verification
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Provide details for verification before posting jobs/articles
      </Text>

      <ThemedTextInput
        label="Company Name"
        value={companyName}
        onChangeText={setCompanyName}
      />

      <ThemedTextInput
        label="Company Website"
        value={website}
        onChangeText={setWebsite}
      />

      <ThemedTextInput
        label="About Company"
        value={about}
        onChangeText={setAbout}
        multiline
      />

      <Button
        mode="contained"
        onPress={() => {}}
        style={[styles.button, { backgroundColor: colors.primary }]}
      >
        Request Verification
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  input: { marginBottom: 16 },
  button: { borderRadius: 12, elevation: 2 },
});

export default CompanyVerificationPage;
