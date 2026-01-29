// screens/SignUpScreen.tsx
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
import { useSignup } from "@/hooks/useAuth";
import { navigate } from "@/navigation/navigationRef";

const intialFormData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const SignUpScreen: React.FC = () => {
  const [formdata, setFormData] = useState(intialFormData);
const {mutate: signup, isPending} = useSignup();
  const handleChange = (name: string, value: string) => {
    setFormData({
      ...formdata,
      [name]: value,
    });
  };
  const onSubmit =()=>{
    signup({
      name: formdata.name,
      email: formdata.email,
      password: formdata.password
    },
    {
      onSuccess: () => navigate("Home"),
    });
    
  }
  return (
    <AuthWrapper>
      <Text style={styles.title}>Welcome To Live Streaming</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={(txt: string) => handleChange("name", txt)}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={(txt: string) => handleChange("email", txt)}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={(txt: string) => handleChange("password", txt)}
      />
      <TextInput
        placeholder="Confirm Password"
        secureTextEntry
        style={styles.input}
        onChangeText={(txt: string) => handleChange("confirmPassword", txt)}
      />

      <TouchableOpacity style={styles.button} onPress={onSubmit}>
        {isPending ? <ActivityIndicator /> : <Text style={styles.btnText}>Sign up</Text>}
      </TouchableOpacity>
    </AuthWrapper>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: { color: "#fff" },
});

export default SignUpScreen;
