import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User } from "firebase/auth";
import { auth } from "@/lib/firebase";

type AuthContextType = {
  currentUser: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
});

// Hook for using authentication context
export function useAuth() {
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if Firebase Auth is properly initialized
    if (auth && typeof auth.onAuthStateChanged === 'function') {
      // Firebase is properly initialized, use auth listener
      const unsubscribe = auth.onAuthStateChanged((user) => {
        setCurrentUser(user);
        setLoading(false);
      });
      
      return unsubscribe;
    } else {
      // Firebase is not initialized, immediately stop loading
      console.log("Firebase Auth not initialized. Using development mode without authentication.");
      setLoading(false);
      // Return a no-op function as cleanup
      return () => {};
    }
  }, []);

  const value = {
    currentUser,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
