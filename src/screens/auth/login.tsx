// screens/LoginScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AuthWrapper from "@/components/authWrapper";
import { useLogin } from "@/hooks/useAuth";
import { navigate } from "@/navigation/navigationRef";

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate: login, isPending, error } = useLogin();
console.log("error", error)
  const onSubmit = () => {
    login(
      { loginId: email, password },
      {
        onSuccess: () => navigate("Home"),
      }
    );
  };
  return (
    <AuthWrapper>
      <Text style={styles.title}>Welcome back.</Text>

      <TextInput
        placeholder="Email"
        keyboardType="email-address"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <View style={styles.rememberRow}>
        <Text style={styles.rememberText}>Remember me</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onSubmit}
        disabled={isPending}
      >
        {isPending ? (
          <ActivityIndicator />
        ) : (
          <Text style={styles.btnText}>Login</Text>
        )}
      </TouchableOpacity>
    </AuthWrapper>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  rememberText: {
    color: "#555",
  },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default LoginScreen;
