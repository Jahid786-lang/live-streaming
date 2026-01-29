import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

export function HeartItem({ onEnd, bottomHight, item }: { onEnd: () => void, bottomHight?: number, item?: any }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => onEnd());
  }, []);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -250],
  });

  const opacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const scale = anim.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [0.5, 1.2, 1],
  });

  return (
    <Animated.View
      style={[
        styles.heart,
        {
          transform: [{ translateY }, { scale }],
          opacity,
          bottom: bottomHight || 120,
        },
      ]}
    >
      <Text style={{ fontSize: 40 }}>{item ? item : "❤️"}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heart: {
    position: "absolute",
    right: 20,
  },
});



export default function FloatingHearts({ trigger, item, bottomHight, zIndex }: { trigger: number, item?: any, bottomHight?: number, zIndex?: number }) {
  const [hearts, setHearts] = useState<number[]>([]);

  React.useEffect(() => {
    setHearts(prev => [...prev, Date.now()]);
  }, [trigger]);

  return (
    <View style={{ position: "absolute", right: 0, bottom: 0, top: 0, zIndex }}>
      {hearts.map(id => (
        <HeartItem
          key={id}
          onEnd={() =>
            setHearts(prev => prev.filter(h => h !== id))
          }
          bottomHight={bottomHight}
          item={item}
        />
      ))}
    </View>
  );
}
