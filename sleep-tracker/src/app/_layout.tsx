import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { RecordsProvider } from "../context/RecordsContext";

// Manage navigation based on authentication status
function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack>
      {/* Screens available to unauthenticated users */}
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      {/* Screens available to authenticated users */}
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="index" />
        <Stack.Screen name="sleep-log" />
        <Stack.Screen name="sleep-list" />
        <Stack.Screen name="statistics" />
        <Stack.Screen name="explore" />

      {/* Assignment 4: Sleep Environment camera screen */}
      {/* Configure the Sleep Environment navigation title */}
        <Stack.Screen name="sleep-environment" options={{ title: "Sleep Environment" }} />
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