import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  View,
} from "react-native";
import { Button, TextInput, Snackbar } from "react-native-paper";
import { useTheme } from "../context/ThemeContext";
import firestore, { serverTimestamp } from "@react-native-firebase/firestore";

import auth from "@react-native-firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";

const OTPVerificationPage = ({ route, navigation }) => {
  const { colors } = useTheme();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { mobile, countryCode, confirmation } = route.params;

   
  const handleVerifyOtp = async () => {
    if (!otp) {
      setErrorMessage("Please enter the OTP");
      return;
    }

    try {
      setLoading(true); 

      const userCredential = await confirmation.confirm(otp);
      const { uid, phoneNumber } = userCredential.user;

      const userDoc = await firestore().collection("users").doc(uid).get();

      if (userDoc.exists()) {
        navigation.replace("MainApp");
      } else {
        await firestore().collection("users").doc(uid).set({
          uid,
          phoneNumber,
          createdAt: serverTimestamp(),
        });

        navigation.replace("ProfessionSelectPage");
      }

      setLoading(false);
    } catch (err) {
      setLoading(false);
      setErrorMessage("Invalid or expired OTP. Please try again.");
      console.error("OTP verification error:", err);
    }
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <View style={styles.container}>
          <Text style={[styles.title, { color: colors.text }]}>
            Verify OTP
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Enter the code sent to {countryCode} {mobile}
          </Text>

          <TextInput
            mode="outlined"
            value={otp}
            onChangeText={setOtp}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            style={[styles.input]}
            outlineColor={colors.primary}
            activeOutlineColor={colors.primary}
          />

          <Button
            mode="contained"
            loading={loading}
            onPress={handleVerifyOtp}
            style={[styles.button, { backgroundColor: colors.primary }]}
            contentStyle={{ paddingVertical: 10 }}
            labelStyle={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.onPrimary,
            }}
          >
            Verify & Continue
          </Button>
        </View>

        <Snackbar
          visible={!!errorMessage}
          onDismiss={() => setErrorMessage("")}
          duration={3000}
          style={{ backgroundColor: colors.error }}
        >
          {errorMessage}
        </Snackbar>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    textAlign: "center",
    lineHeight: 22,
  },
  input: {
    width: "100%",
    marginBottom: 24,
    fontSize: 16,
  },
  button: {
    borderRadius: 12,
    elevation: 2,
    width: "100%",
  },
});

export default OTPVerificationPage;
