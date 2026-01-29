import React from "react";
import { View, StyleSheet } from "react-native";

export default function VideoSplit() {
  return (
    <View style={styles.container}>
      <View style={[styles.videoBox, {backgroundColor: "#1d27e1"}]} />
      <View style={[styles.videoBox, {backgroundColor: "#78e11d"}]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    height: "50%",
  },
  videoBox: {
    flex: 1,
    backgroundColor: "#111", // later LiveKit view here
  },
});
