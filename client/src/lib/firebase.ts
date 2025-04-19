import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

// Check if Firebase API keys are provided
const hasApiKeys = () => {
  return import.meta.env.VITE_FIREBASE_API_KEY && 
         import.meta.env.VITE_FIREBASE_PROJECT_ID && 
         import.meta.env.VITE_FIREBASE_APP_ID;
};

// Create placeholder objects if Firebase keys aren't available
let app: FirebaseApp | null = null;
let auth: Auth;
let db: Firestore;

// Only initialize Firebase if we have the required API keys
if (hasApiKeys()) {
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.appspot.com`,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  };

  // Initialize Firebase
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase initialized successfully");
  } catch (error) {
    console.error("Error initializing Firebase:", error);
    // Create mock objects in case of initialization failure
    auth = {} as Auth;
    db = {} as Firestore;
  }
} else {
  console.log("Firebase API keys not provided. Using mock Firebase objects for development.");
  // Create mock objects for development
  auth = {} as Auth;
  db = {} as Firestore;
}

export { auth, db };
export default app;
