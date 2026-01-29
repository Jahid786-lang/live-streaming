import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { VideoSplit, TopBar, ScoreBar, ActionBar, CommentOverlay, ChatBar, GiftBar } from "@/components/battleComponents";
import SkiaGiftLayer, { GiftEvent } from "@/components/gifts/SkiaGiftLayer";

export default function BattleScreen() {
  const [giftQueue, setGiftQueue] = useState<GiftEvent[]>([]);
  const sendGift = (gift: { emoji: string; type: "small" | "big" }) => {
  const event = {
    id: Date.now().toString(),
    emoji: gift.emoji,
    type: gift.type,
  };

  setGiftQueue((q) => [...q, event]);

  // later: socket.emit("sendGift", {...})
};
useEffect(() => {
  if (giftQueue.length === 0) return;

  const timer = setTimeout(() => {
    setGiftQueue((q) => q.slice(1));
  }, 3000);

  return () => clearTimeout(timer);
}, [giftQueue]);
  
  return (
    <View style={styles.container}>
      {/* Video Layer */}
      <VideoSplit />

      {/* Overlay Layers */}
      <TopBar />
      <ScoreBar />
      <ActionBar />
      <CommentOverlay />
      <GiftBar onGiftPress={(gift) => {
        console.log("Gift sent:", gift);
      }} />
      <SkiaGiftLayer gifts={giftQueue} />
      <ChatBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
});
