import AsyncStorage from "@react-native-async-storage/async-storage";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen({ navigation }: any) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem("user_token");
    navigation.replace("Signin");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>You&apos;re in! 🎉</Text>
      <Text style={styles.subtitle}>This is your home screen.</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Log out</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Detail")}
      >
        <Text style={styles.buttonText}>Go to Detail</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("test")}
      >
        <Text style={styles.buttonText}>Go to Test</Text>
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
  title: { fontSize: 28, fontWeight: "700", marginBottom: 12 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 40 },
  button: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: { fontSize: 15, color: "#444" },
});
