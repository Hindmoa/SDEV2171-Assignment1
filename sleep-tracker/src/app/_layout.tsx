import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { RecordsProvider } from "../context/RecordsContext";

// Manage navigation based on authentication status
function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack>
      {/* Public screens */}
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      {/* Protected screens */}
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="index" />
        <Stack.Screen name="sleep-log" />
        <Stack.Screen name="sleep-list" />
        <Stack.Screen name="statistics" />
        <Stack.Screen name="explore" />
      </Stack.Protected>
    </Stack>
  );
}

// Provide shared authentication state
export default function RootLayout() {
  return (
    <AuthProvider>
      <RecordsProvider>
        <RootNavigator />
      </RecordsProvider>
    </AuthProvider>
  );
}