import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function ChatBar() {
  return (
    <View style={styles.container}>
      <TextInput placeholder="Type a comment..." style={styles.input} />
      <TouchableOpacity>
        <Text style={styles.send}>➤</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20,
    left: 12,
    right: 12,
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  input: { flex: 1, height: 40 },
  send: { fontSize: 20 },
});
