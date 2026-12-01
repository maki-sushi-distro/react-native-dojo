// src/app/index.tsx
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Landing() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>The Sage War</Text>
        <Image
          source={require("@/assets/images/heroIcon.jpg")}
          style={styles.img}
        ></Image>
      </View>
      <View style={styles.caption}>
        <Text style={styles.subtitle}>The world is in chaos</Text>
        <Text style={styles.subtitle}>The heroes have fallen</Text>
        <Text style={styles.subtitle}>We call upon the brave individuals.</Text>
        <Text style={styles.subtitle}>Help us win the war and become Sage</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "flex-start",
  },
  hero: {
    alignItems: "center",
    gap: 12,
  },
  caption: {
    alignItems: "center",
    marginTop: 24,
    color: "#D6D3D1",
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#A71211",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    lineHeight: 26,
  },
  img: {
    width: 360,
    height: 280,
    borderRadius: 16,
    alignSelf: "center",
  },
});
