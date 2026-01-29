import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ScoreBar() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Writer A</Text>
      <Text style={styles.score}>120 ❤️</Text>
      <Text style={styles.vs}>VS</Text>
      <Text style={styles.score}>98 ❤️</Text>
      <Text style={styles.name}>Writer B</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 80,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
    borderRadius: 20,
  },
  name: { color: "#fff", marginHorizontal: 6 },
  score: { color: "gold", fontWeight: "700" },
  vs: { color: "#fff", marginHorizontal: 8 },
});
