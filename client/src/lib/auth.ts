import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, User } from "firebase/auth";
import { auth } from "./firebase";
import { apiRequest } from "./queryClient";
import { createUserProfile, UserProfile } from "./firestore";

export const registerUser = async (email: string, password: string, fullName: string) => {
  try {
    // Check if Firebase is available
    if (!auth) {
      console.error("Firebase Auth is not initialized properly");
      throw new Error("Authentication service is not available");
    }
    
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update the user's display name
    if (userCredential.user) {
      await updateProfile(userCredential.user, {
        displayName: fullName
      });
      
      // Create user profile in Firestore
      try {
        const userProfile: UserProfile = {
          uid: userCredential.user.uid,
          displayName: fullName,
          email: email,
          role: 'caregiver', // Default role
          photoURL: userCredential.user.photoURL || undefined
        };
        
        await createUserProfile(userProfile);
      } catch (firestoreError) {
        console.error("Error creating user profile in Firestore:", firestoreError);
        // Continue registration even if Firestore profile creation fails
      }
      
      // Save user to our PostgreSQL database
      try {
        await apiRequest('POST', '/api/users', {
          uid: userCredential.user.uid,
          email: userCredential.user.email || '',
          fullName: fullName,
          role: 'caregiver' // Default role
        });
        console.log('User successfully saved to PostgreSQL database');
      } catch (apiError) {
        console.error("Error saving user to database:", apiError);
        // Continue registration even if database save fails
      }
    }
    
    return userCredential.user;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    // Check if Firebase is available
    if (!auth) {
      console.error("Firebase Auth is not initialized properly");
      throw new Error("Authentication service is not available");
    }
    
    // Direct approach as in your code snippet
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Check if the login was successful and user is available
    if (!userCredential || !userCredential.user) {
      throw new Error("Login failed - user data not available");
    }
    
    // Log successful login
    console.log("User successfully logged in:", userCredential.user.email);
    
    return userCredential.user;
  } catch (error: any) {
    console.error("Login error:", error);
    // Format the error message to be more user-friendly
    const errorMessage = getAuthErrorMessage(error.code || error.message);
    throw new Error(errorMessage);
  }
};

// Helper function to get user-friendly auth error messages
function getAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'auth/user-not-found':
      return 'No account found with this email. Please check your email or sign up.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again or reset your password.';
    case 'auth/invalid-email':
      return 'The email address is not valid.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful login attempts. Please try again later.';
    default:
      return 'Login failed. Please check your credentials and try again.';
  }
}

export const logoutUser = async () => {
  try {
    // Check if Firebase is available
    if (!auth) {
      console.error("Firebase Auth is not initialized properly");
      throw new Error("Authentication service is not available");
    }
    
    await signOut(auth);
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};

export const getCurrentUser = (): User | null => {
  // Check if Firebase is available
  if (!auth) {
    console.error("Firebase Auth is not initialized properly");
    return null;
  }
  
  return auth.currentUser;
};
