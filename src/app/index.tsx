import { Image, Pressable, Text, View } from "react-native";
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

        <View style={styles.buttonOverlay}>
          <Pressable
            style={styles.buttonStart}
            onPress={() => {
              console.log("You have started your journey");
            }}
          >
            <Text style={styles.buttonStartText}>Get Started</Text>
          </Pressable>

          <Pressable
            style={styles.buttonContinue}
            onPress={() => {
              console.log("Welcome back, Adventurer!");
            }}
          >
            <Text>Continue</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
