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
        await apiRequest('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            uid: userCredential.user.uid,
            email: userCredential.user.email || '',
            fullName: fullName,
            role: 'caregiver', // Default role
          })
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
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // No additional Firestore operations needed on login since we'll
    // fetch user profile data as needed in the application
    
    return userCredential.user;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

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
