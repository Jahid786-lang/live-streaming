import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CommentOverlay() {
  return (
    <View style={styles.container}>
      <Text style={styles.comment}>User1: Nice 🔥</Text>
      <Text style={styles.comment}>User2: Go A 💪</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 12,
    bottom: 120,
    width: "70%",
  },
  comment: {
    color: "#fff",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 8,
    marginBottom: 4,
  },
});
