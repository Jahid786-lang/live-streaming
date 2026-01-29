import { View, Text, StyleSheet } from "react-native";

export default function ResultScreen () {
  return (
    <View style={styles.componenet}>
      <Text>Result Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  componenet: {
    justifyContent: "center",
    alignItems: "center",
  },
});
