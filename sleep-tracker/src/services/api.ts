import { Platform } from "react-native";

// Configure the backend API address based on the platform
const API_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:4000"
    : "http://localhost:4000";

// Custom error for invalid or expired authentication
export class UnauthorizedError extends Error {
  constructor() {
    super("Session expired. Please log in again.");
    this.name = "UnauthorizedError";
  }
}

// Register a new user
export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

// Log in an existing user
export async function loginUser(
  email: string,
  password: string
) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

// Retrieve the authenticated user's information
export async function getCurrentUser(token: string) {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Check for invalid or expired authentication
  if (response.status === 401) {
    throw new UnauthorizedError();
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to retrieve user");
  }

  return data;
}

// Retrieve records belonging to the authenticated user
export async function getRecords(token: string) {
  const response = await fetch(`${API_URL}/entries`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Check for invalid or expired authentication
  if (response.status === 401) {
    throw new UnauthorizedError();
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to retrieve records");
  }

  return data.records;
}

// Create a new record for the authenticated user
export async function createRecord(
  token: string,
  record: {
    date: string;
    title: string;
    category: string;
    value: number;
    rating: number;
    notes?: string;
    details?: {
      bedTime: string;
      wakeTime: string;
      quality: string;
    };
  }
) {
  const response = await fetch(`${API_URL}/entries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(record),
  });

  // Check for invalid or expired authentication
  if (response.status === 401) {
    throw new UnauthorizedError();
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to create record");
  }

  return data;
}