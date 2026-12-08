import { View, Text, StyleSheet } from "react-native";

export default function SleepEnvironmentScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sleep Environment</Text>

      <Text style={styles.description}>
        Capture a photo of your sleeping environment to document
        bedroom lighting, room setup, and other conditions that
        may affect your sleep experience.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555555",
  },
});