import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useLocation } from "wouter";

type AuthContextType = {
  currentUser: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  isRedirectingToLogin: boolean;
  autoRedirectToDashboard: (fromPath?: string) => void;
};

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  isAuthenticated: false,
  isRedirectingToLogin: false,
  autoRedirectToDashboard: () => {},
});

// Hook for using authentication context
export function useAuth() {
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRedirectingToLogin, setIsRedirectingToLogin] = useState(false);
  const [, navigate] = useLocation();

  // Authentication listener
  useEffect(() => {
    // Check if Firebase Auth is properly initialized
    if (auth && typeof auth.onAuthStateChanged === 'function') {
      // Firebase is properly initialized, use auth listener
      const unsubscribe = auth.onAuthStateChanged((user) => {
        console.log("Auth state changed. User:", user ? `${user.email} (${user.uid})` : "signed out");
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

  // Function to handle automatic redirection to dashboard after successful login
  const autoRedirectToDashboard = (fromPath?: string) => {
    if (currentUser && !loading) {
      // User is authenticated, redirect to dashboard
      // We use setTimeout to ensure this happens after the current execution context
      setTimeout(() => {
        // Only navigate if we're not already on the dashboard or if we were explicitly redirected
        if (fromPath !== '/dashboard') {
          navigate('/dashboard');
        }
      }, 100);
      return true;
    }
    return false;
  };

  const value = {
    currentUser,
    loading,
    isAuthenticated: !!currentUser,
    isRedirectingToLogin,
    autoRedirectToDashboard,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
