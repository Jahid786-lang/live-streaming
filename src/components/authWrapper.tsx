import React, { ReactNode } from "react";
import {
  View,
  ImageBackground,
  StyleSheet,
  StatusBar,
  Platform,
} from "react-native";
import CurvedCard from "./CurvedCard";

interface AuthWrapperProps {
  children: ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ImageBackground
        source={require("../assets/bg_image.jpg")}
        style={styles.bg}
        resizeMode="cover"
      >
        <CurvedCard>{children}</CurvedCard>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  bg: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});

export default AuthWrapper;
