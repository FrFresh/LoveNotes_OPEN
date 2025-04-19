import { ReactNode, useState, useEffect } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { currentUser, loading } = useAuth();
  // This is a temporary workaround to allow viewing the dashboard without Firebase authentication
  // while waiting for the Firebase API keys from the user
  const [bypassAuth, setBypassAuth] = useState(false);

  useEffect(() => {
    // Check if we have Firebase API keys set
    const hasApiKey = import.meta.env.VITE_FIREBASE_API_KEY && 
                     import.meta.env.VITE_FIREBASE_API_KEY.length > 0;
    
    // If API keys are not set, we'll temporarily bypass authentication
    setBypassAuth(!hasApiKey);
  }, []);

  if (loading && !bypassAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If we're bypassing auth or the user is authenticated, render the children
  if (bypassAuth || currentUser) {
    return <>{children}</>;
  }

  // Otherwise redirect to login
  return <Redirect to="/login" />;
};

export default ProtectedRoute;
