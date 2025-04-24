import { 
  collection, 
  doc, 
  addDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp, 
  Timestamp,
  setDoc
} from 'firebase/firestore';
import { db } from './firebase';

// Type definitions
export interface UserProfile {
  id?: string;
  uid: string;
  displayName: string;
  email: string;
  role: 'caregiver' | 'family-member';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  photoURL?: string;
  bio?: string;
  phoneNumber?: string;
}

export interface CareTask {
  id?: string;
  uid: string; // User ID of the caregiver
  title: string;
  description?: string;
  date: Timestamp;
  time?: string; // Time in 12-hour or 24-hour format, e.g. "8:00 AM" or "14:30"
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SharedNote {
  id?: string;
  uid: string; // User ID of the author
  authorName: string;
  content: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  patientId?: string; // Optional: to associate notes with specific patients
}

// User Profiles
export const createUserProfile = async (userProfile: UserProfile) => {
  try {
    if (!db || !userProfile.uid) {
      console.error("Firestore or user ID not available");
      return null;
    }
    
    // Use the auth UID as the document ID
    const userDocRef = doc(db, 'userProfiles', userProfile.uid);
    
    // Add timestamps
    const profileWithTimestamps = {
      ...userProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    await setDoc(userDocRef, profileWithTimestamps);
    return { ...profileWithTimestamps, id: userProfile.uid };
  } catch (error) {
    console.error("Error creating user profile:", error);
    throw error;
  }
};

export const getUserProfile = async (uid: string) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return null;
    }
    
    const userDocRef = doc(db, 'userProfiles', uid);
    const userDoc = await getDoc(userDocRef);
    
    if (userDoc.exists()) {
      return { id: userDoc.id, ...userDoc.data() } as UserProfile;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error getting user profile:", error);
    throw error;
  }
};

export const updateUserProfile = async (uid: string, userData: Partial<UserProfile>) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return false;
    }
    
    const userDocRef = doc(db, 'userProfiles', uid);
    
    // Add updated timestamp
    const updates = {
      ...userData,
      updatedAt: serverTimestamp(),
    };
    
    await updateDoc(userDocRef, updates);
    return true;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

// Care Tasks
export const createCareTask = async (careTask: Omit<CareTask, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return null;
    }
    
    const tasksCollectionRef = collection(db, 'careTasks');
    
    // Add timestamps
    const taskWithTimestamps = {
      ...careTask,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(tasksCollectionRef, taskWithTimestamps);
    
    // Return the task with the ID and make sure it's properly typed
    const taskWithId: CareTask = {
      ...careTask,
      id: docRef.id,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    
    return taskWithId;
  } catch (error) {
    console.error("Error creating care task:", error);
    return null;
  }
};

export const getCareTasksByUser = async (uid: string) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return [];
    }
    
    const tasksCollectionRef = collection(db, 'careTasks');
    const q = query(
      tasksCollectionRef, 
      where('uid', '==', uid),
      orderBy('date', 'asc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as CareTask);
  } catch (error) {
    console.error("Error getting care tasks:", error);
    throw error;
  }
};

export const updateCareTask = async (taskId: string, updates: Partial<CareTask>) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return false;
    }
    
    const taskDocRef = doc(db, 'careTasks', taskId);
    
    // Add updated timestamp
    const taskUpdates = {
      ...updates,
      updatedAt: serverTimestamp(),
    };
    
    await updateDoc(taskDocRef, taskUpdates);
    return true;
  } catch (error) {
    console.error("Error updating care task:", error);
    throw error;
  }
};

export const deleteCareTask = async (taskId: string) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return false;
    }
    
    const taskDocRef = doc(db, 'careTasks', taskId);
    await deleteDoc(taskDocRef);
    return true;
  } catch (error) {
    console.error("Error deleting care task:", error);
    throw error;
  }
};

// Shared Notes
export const createSharedNote = async (note: SharedNote) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return null;
    }
    
    const notesCollectionRef = collection(db, 'sharedNotes');
    
    // Add timestamps
    const noteWithTimestamps = {
      ...note,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(notesCollectionRef, noteWithTimestamps);
    return { ...noteWithTimestamps, id: docRef.id };
  } catch (error) {
    console.error("Error creating shared note:", error);
    throw error;
  }
};

export const getSharedNotes = async (patientId?: string) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return [];
    }
    
    const notesCollectionRef = collection(db, 'sharedNotes');
    let q;
    
    if (patientId) {
      // If patientId is provided, filter by patientId
      q = query(
        notesCollectionRef, 
        where('patientId', '==', patientId),
        orderBy('createdAt', 'desc')
      );
    } else {
      // Otherwise, just get all notes sorted by creation time
      q = query(
        notesCollectionRef, 
        orderBy('createdAt', 'desc')
      );
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as SharedNote);
  } catch (error) {
    console.error("Error getting shared notes:", error);
    throw error;
  }
};

export const updateSharedNote = async (noteId: string, updates: Partial<SharedNote>) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return false;
    }
    
    const noteDocRef = doc(db, 'sharedNotes', noteId);
    
    // Add updated timestamp
    const noteUpdates = {
      ...updates,
      updatedAt: serverTimestamp(),
    };
    
    await updateDoc(noteDocRef, noteUpdates);
    return true;
  } catch (error) {
    console.error("Error updating shared note:", error);
    throw error;
  }
};

export const deleteSharedNote = async (noteId: string) => {
  try {
    if (!db) {
      console.error("Firestore not available");
      return false;
    }
    
    const noteDocRef = doc(db, 'sharedNotes', noteId);
    await deleteDoc(noteDocRef);
    return true;
  } catch (error) {
    console.error("Error deleting shared note:", error);
    throw error;
  }
};