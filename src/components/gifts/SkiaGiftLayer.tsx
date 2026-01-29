import React, { useEffect } from "react";
import { Text, useFont } from "@shopify/react-native-skia";
import { useSharedValue, withTiming } from "react-native-reanimated";
import { Dimensions } from "react-native";
export type GiftEvent = {
  id: string;
  emoji: string;
  type: "small" | "big";
};

const { width, height } = Dimensions.get("window");

export function SkiaGiftParticle({ emoji }: { emoji: string }) {
  const startX = Math.random() * (width - 60) + 30;
  const y = useSharedValue(height - 120);
  const opacity = useSharedValue(1);

  useEffect(() => {
    y.value = withTiming(120, { duration: 3000 });
    opacity.value = withTiming(0, { duration: 3000 });
  }, []);
const font = useFont('ragular', 32);
  return (
    <Text
      text={emoji}
      x={startX}
      y={42}
      font={font}
      opacity={opacity}
    />
  );
}

import { Canvas } from "@shopify/react-native-skia";
import { StyleSheet } from "react-native";
// import { GiftEvent } from "./types";
// import { SkiaGiftParticle } from "./SkiaGiftParticle";

export default function SkiaGiftLayer({ gifts }: { gifts: GiftEvent[] }) {
  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      {gifts.map((g) => (
        <SkiaGiftParticle key={g.id} emoji={g.emoji} />
      ))}
    </Canvas>
  );
}
