// src/app/index.tsx
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { styles } from "@/styles/input.styles";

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
      <View style={styles.bottomSection}>
        <Image
          source={require("@/assets/images/forest-scene.png")}
          style={styles.lowerImage}
          resizeMode="contain"
        ></Image>
      </View>
    </SafeAreaView>
  );
}
