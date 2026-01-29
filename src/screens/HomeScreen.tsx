import { navigate } from "@/navigation/navigationRef";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen () {

  return (
    <View style={styles.componenet}>
      <Text>Home</Text>
      <TouchableOpacity style={styles.button} onPress={()=>navigate("CreateBattle")}>
        <Text>Create Battle</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={()=>navigate("BattleRoom", { battleId: '69693caa3e40b67e4194c759', role: "writer" }) }>
        <Text>Go To Battle Room</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={()=>navigate("Battle") }>
        <Text>Battle</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={()=>navigate("Result") }>
        <Text>Go To Result</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  componenet: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  button: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#AFEEEE",
    borderRadius: 5,
  },
});
