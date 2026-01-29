import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ActionBar() {
  return (
    <View style={styles.container}>
      <TouchableOpacity><Text style={styles.icon}>❤️</Text></TouchableOpacity>
      {/* <TouchableOpacity><Text style={styles.icon}>🎁</Text></TouchableOpacity> */}
      <TouchableOpacity><Text style={styles.icon}>🔄</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 12,
    bottom: 120,
    alignItems: "center",
    gap: 16,
  },
  icon: { fontSize: 32 },
});
