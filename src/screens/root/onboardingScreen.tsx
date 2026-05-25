import AsyncStorage from "@react-native-async-storage/async-storage";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingScreen({ navigation }: any) {
  const handleFinish = async () => {
    await AsyncStorage.setItem("onboarding_complete", "true");
    navigation.replace("Signin");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to AppStructure</Text>
      <Text style={styles.subtitle}>Your onboarding content goes here.</Text>
      <TouchableOpacity style={styles.button} onPress={handleFinish}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 48,
  },
  button: {
    backgroundColor: "#6C47FF",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 14,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
