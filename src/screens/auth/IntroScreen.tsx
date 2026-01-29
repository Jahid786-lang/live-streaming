import React, { useEffect } from "react";
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import CurvedCard from "../../components/CurvedCard";
import { navigate } from "@/navigation/navigationRef";
import AuthWrapper from "@/components/authWrapper";
import { bootstrapAuth } from "@/store/useAuthBootstrap";

const IntroScreen: React.FC = () => {
  // Splash Screen
  useEffect(() => {
    if (bootstrapAuth()) {
      navigate("Home");
    } else {
      navigate("Login");
    }
  }, []);
  return (
    <AuthWrapper>
      <Text style={styles.heading}>Explore.</Text>
      <Text style={styles.desc}>
        Explore local adventures uploaded and maintained by users like you.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigate("Signup")}
      >
        <Text style={styles.btnText}>Sign up</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigate("Login")}>
        <Text style={styles.link}> Sign in</Text>
      </TouchableOpacity>
    </AuthWrapper>
  );
};

const styles = StyleSheet.create({
  heading: { fontSize: 26, fontWeight: "700" },
  desc: { color: "#666", marginVertical: 10 },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 20,
  },
  btnText: { color: "#fff" },
  link: { textAlign: "center", marginTop: 12, color: "#fff" },
});

export default IntroScreen;
