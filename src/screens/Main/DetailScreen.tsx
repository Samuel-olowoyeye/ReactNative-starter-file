import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DetailScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detail Screen</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 24 },
  button: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  buttonText: { fontSize: 15, color: "#444" },
});
