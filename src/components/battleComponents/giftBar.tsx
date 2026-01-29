const gifts = [
  { id: "rose", icon: "🌹", coin: 5 },
  { id: "heart", icon: "❤️", coin: 10 },
  { id: "diamond", icon: "💎", coin: 20 },
  { id: "rocket", icon: "🚀", coin: 15 },
  { id: "crown", icon: "👑", coin: 25 },
  { id: "tiger", icon: "🐯", coin: 30 },
  { id: "party", icon: "🎉", coin: 50 },
  { id: "money", icon: "💰", coin: 100 },
];


import { FlatList, View, Text, TouchableOpacity, StyleSheet } from "react-native";

function GiftBar({ onGiftPress }: { onGiftPress: (gift: string) => void }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={gifts}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.giftItem}
            onPress={() => onGiftPress(item.icon)}
          >
            <Text style={styles.giftIcon}>{item.icon}</Text>
            <Text style={{ color: "#fff", textAlign: "center" }}>{item.coin}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
export default GiftBar;
const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 70, // chat input ke upar
    width: "100%",
    paddingHorizontal: 10,
  },
  giftItem: {
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 25,
    padding: 7,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5
  },
  giftIcon: {
    fontSize: 15,
  },
});
