import { createContext, useContext, useState, useEffect, useRef, ReactNode, } from "react";
import { useAuth } from "./AuthContext";
import { getRecords, createRecord, UnauthorizedError } from "../services/api";

// Define sleep-specific information
type SleepDetails = {
  bedTime: string;
  wakeTime: string;
  quality: string;
};

// Define the structure of a record
export type RecordItem = {
  id: number;
  userId: string;
  date: string;
  title: string;
  category: string;
  value: number;
  rating: number;
  notes?: string;
  details?: Partial<SleepDetails>;
};

// Define the information required to create a record
type NewRecord = {
  date: string;
  title: string;
  category: string;
  value: number;
  rating: number;
  notes?: string;
  details?: SleepDetails;
};

// Define the shared records context
type RecordsContextType = {
  records: RecordItem[];
  setRecords: (records: RecordItem[]) => void;
  addRecord: (record: RecordItem) => void;
  clearRecords: () => void;
  saveRecord: (record: NewRecord) => Promise<void>;
  loading: boolean;
  error: string;
};

// Create the records context
const RecordsContext = createContext<RecordsContextType | undefined>(
  undefined
);

// Provide shared record state
export function RecordsProvider({ children }: { children: ReactNode }) {
  const { token, logout } = useAuth();

  // Track the current authentication token
const currentToken = useRef(token);

useEffect(() => {
  currentToken.current = token;
}, [token]);

  const [records, setRecords] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch protected records when the authentication token changes
  useEffect(() => {
    let cancelled = false;

    // Clear previous user data
    setRecords([]);
    setError("");

    // Do not fetch records if the user is logged out
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchRecords = async () => {
      setLoading(true);

      try {
        const data = await getRecords(token);

        if (!cancelled) {
          // Keep only sleep records
          const sleepRecords = data.filter(
            (record: RecordItem) => record.category === "Sleep"
          );

          setRecords(sleepRecords);
        }
      } catch (err) {
        if (!cancelled) {
          // Log out when authentication is invalid or expired
          if (err instanceof UnauthorizedError) {
            setRecords([]);
            logout();
            return;
          }

          // Display other errors without logging out
          setError(
            err instanceof Error
              ? err.message
              : "Unable to retrieve records"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchRecords();

    // Ignore outdated requests after logout or token changes
    return () => {
      cancelled = true;
    };
  }, [token]);

  // Add a newly created record to shared state
  const addRecord = (record: RecordItem) => {
    setRecords((previousRecords) => [...previousRecords, record]);
  };

  // Save a new record to the backend and update shared state
  // Save a new record to the backend and update shared state
    const saveRecord = async (record: NewRecord) => {
        if (!token) {
            throw new Error("You must log in first.");
        }

     // Store the token used for this request
    const requestToken = token;

    try {
        const data = await createRecord(requestToken, record);

        // Ignore responses from previous sessions
        if (currentToken.current !== requestToken) {
            return;
        }

        // Add the saved record to shared state
        addRecord(data.record);
    } catch (err) {
        // Ignore errors from previous sessions
        if (currentToken.current !== requestToken) {
            return;
        }

        // Clear records and log out if the session has expired
        if (err instanceof UnauthorizedError) {
            setRecords([]);
            logout("Session expired. Please log in again.");
        }

        // Pass the error back to the sleep log form
        throw err;
    }
};

  // Clear records when needed
  const clearRecords = () => {
    setRecords([]);
  };

  return (
    <RecordsContext.Provider
      value={{
        records,
        setRecords,
        addRecord,
        clearRecords,
        saveRecord,
        loading,
        error,
      }}
    >
      {children}
    </RecordsContext.Provider>
  );
}

// Custom hook for accessing shared records
export function useRecords() {
  const context = useContext(RecordsContext);

  if (!context) {
    throw new Error("useRecords must be used within RecordsProvider");
  }

  return context;
}