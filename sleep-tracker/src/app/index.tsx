import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const router = useRouter();

  // Access the authenticated user and logout function
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sleep Tracker</Text>

      {/* Display the authenticated user's name */}
      <Text style={styles.welcome}>
        Welcome, {user?.name}!
      </Text>

      <Text style={styles.subtitle}>
        Track your sleep and improve your sleeping habits.
      </Text>

      {/* Navigate to sleep log entry */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/sleep-log")}
      >
        <Text style={styles.buttonText}>Sleep Log Entry</Text>
      </TouchableOpacity>

      {/* Navigate to sleep list */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/sleep-list")}
      >
        <Text style={styles.buttonText}>View Sleep Logs</Text>
      </TouchableOpacity>

      {/* Navigate to statistics */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/statistics")}
      >
        <Text style={styles.buttonText}>Sleep Statistics</Text>
      </TouchableOpacity>

      {/* Navigate to the Sleep Environment screen */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/sleep-environment")}>
        <Text style={styles.buttonText}>Sleep Environment</Text>
      </TouchableOpacity>

      {/* Log out the authenticated user */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => logout()}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F4F7FB",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#243B53",
    textAlign: "center",
    marginBottom: 10,
  },
  welcome: {
    fontSize: 18,
    color: "#243B53",
    textAlign: "center",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#4F6DDE",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});