import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Button, PaperProvider } from "react-native-paper";
import { useTheme } from "../context/ThemeContext";
import Dropdown from "../components/Dropdown"; // your custom Dropdown

const ProfessionSelectPage = ({ navigation }) => {
  const { colors } = useTheme();

  const [role, setRole] = useState(null);
  const [prep, setPrep] = useState(null);

  return (
    <PaperProvider>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Let’s get started</Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>What are You Looking For?</Text>

        {/* I am a */}
        <Dropdown
          label="I am a"
          value={role}
          options={["Marine Student", "Professional"]}
          onSelect={setRole}
          colors={colors}
            navigation={navigation}
  targetScreen="UserDetailsPage" // all selections go here

        />
        <Text style={{fontSize:20,color:colors.primary,marginVertical:30,textAlign:'center',marginBottom:-20}}>OR</Text>
        {/* I am preparing for */}
       
  <Dropdown
          label="I am preparing for"
          value={prep}
          options={["Job Preparation", "Exam Preparation"]}
          onSelect={setPrep}
          colors={colors}
          navigation={navigation}
  targetScreen="UserDetailsPage" // all selections go here
        />
      
      

        {/* Company login option */}
        <Button
          mode="contained"
          onPress={() => navigation.navigate("CompanyVerificationPage")}
          style={[styles.companyBtn, { backgroundColor: colors.link }]}
          labelStyle={{ color: colors.text }}
        >
          Join as  A Company
        </Button>
      </View>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 8, textAlign: "center" },
  subtitle: { fontSize: 16, marginBottom: 24, textAlign: "center" },
  companyBtn: { marginTop: 40, borderRadius: 10 },
});

export default ProfessionSelectPage;
