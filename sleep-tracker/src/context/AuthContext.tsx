import { createContext, useContext, useState, ReactNode } from "react";
import { loginUser } from "../services/api";

// Define the authenticated user's information
type User = {
  id: string;
  name: string;
  email: string;
};

// Define the authentication context
type AuthContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  sessionMessage: string;
  login: (email: string, password: string) => Promise<void>;
  logout: (message?: string) => void;
};

// Create the authentication context
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

// Provide authentication state to the application
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [sessionMessage, setSessionMessage] = useState("");

  // Authenticate the user and store the token
  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);

    setUser(data.user);
    setToken(data.token);

    // Clear previous session messages after successful login
    setSessionMessage("");
  };

  // Clear authentication state and store an optional message
  const logout = (message: string = "") => {
    setUser(null);
    setToken(null);
    setSessionMessage(message);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        sessionMessage,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for accessing authentication state
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}