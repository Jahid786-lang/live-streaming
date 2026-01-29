import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TopBar() {
  return (
    <View style={styles.container}>
      <View style={{flexDirection: "row", gap: 10}}>
      <Text style={styles.live}>🔴 LIVE</Text>
      <Text style={styles.timer}>00:21</Text>
      </View>
      <Text style={styles.viewers}>👁 128</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 40,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  live: { color: "red", fontWeight: "700" },
  timer: { color: "#fff" },
  viewers: { color: "#fff" },
});
