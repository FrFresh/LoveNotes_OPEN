import { useState, useEffect, useCallback } from 'react';
import { 
  getDatabase, 
  ref, 
  push, 
  set, 
  onValue, 
  remove, 
  update, 
  DatabaseReference, 
  DataSnapshot 
} from 'firebase/database';
import { useAuth } from '@/context/AuthContext';
import { realtimeDb } from '@/lib/firebase';

export interface FamilyNote {
  id?: string;
  uid: string;
  authorName: string;
  content: string;
  createdAt: string; // ISO date string
}

// Hook for managing family notes in Realtime Database
export const useFamilyNotes = () => {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState<FamilyNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Create the database reference
  const getNotesRef = useCallback((): DatabaseReference | null => {
    if (!currentUser) return null;
    return ref(realtimeDb, `users/${currentUser.uid}/familyNotes`);
  }, [currentUser]);

  // Fetch notes for the current user
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    const notesRef = getNotesRef();
    if (!notesRef) {
      // Return mock notes for development
      if (process.env.NODE_ENV === 'development') {
        const mockNotes: FamilyNote[] = [
          {
            id: 'note-1',
            uid: 'dev-user',
            authorName: 'Francis Rutledge III',
            content: 'Mom seems a bit tired this morning. Keeping things light today.',
            createdAt: 'Today, 9:00 AM' // Use exact string from provided data
          },
          {
            id: 'note-2',
            uid: 'dev-user',
            authorName: 'Francis Rutledge III',
            content: 'She finished dinner and watched her favorite show. No issues.',
            createdAt: 'Yesterday, 7:45 PM' // Use exact string from provided data
          }
        ];
        setNotes(mockNotes);
        setLoading(false);
        return;
      }
      
      setNotes([]);
      setLoading(false);
      return;
    }

    const unsubscribe = onValue(notesRef, (snapshot: DataSnapshot) => {
      try {
        const notesData: FamilyNote[] = [];
        snapshot.forEach((childSnapshot) => {
          const noteData = childSnapshot.val();
          notesData.push({
            id: childSnapshot.key || undefined,
            uid: noteData.uid,
            authorName: noteData.authorName,
            content: noteData.content,
            createdAt: noteData.createdAt
          });
        });
        
        // Sort notes by createdAt (newest first)
        notesData.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        
        setNotes(notesData);
        setLoading(false);
      } catch (err) {
        console.error('Error processing notes data:', err);
        setError('Failed to process notes data');
        setLoading(false);
      }
    }, (err) => {
      console.error('Error fetching notes:', err);
      setError('Failed to load notes. Please try again later.');
      setLoading(false);
    });

    // Cleanup function
    return () => {
      unsubscribe();
    };
  }, [currentUser, getNotesRef]);

  // Add a new note
  const addNote = async (content: string): Promise<FamilyNote | null> => {
    if (!currentUser) {
      setError('You must be logged in to add notes');
      return null;
    }

    try {
      const notesRef = getNotesRef();
      if (!notesRef) {
        throw new Error('Failed to get database reference');
      }

      // Create a new note with current timestamp
      const newNote: Omit<FamilyNote, 'id'> = {
        uid: currentUser.uid,
        authorName: currentUser.displayName || 'Unknown User',
        content,
        createdAt: new Date().toISOString()
      };

      // Push to Firebase Realtime Database
      const newNoteRef = push(notesRef);
      await set(newNoteRef, newNote);
      
      // Return the created note with its ID
      const createdNote: FamilyNote = {
        ...newNote,
        id: newNoteRef.key || undefined
      };
      
      return createdNote;
    } catch (error) {
      console.error('Error adding note:', error);
      setError('Failed to add note. Please try again.');
      return null;
    }
  };

  // Update a note
  const updateNote = async (noteId: string, content: string): Promise<boolean> => {
    if (!currentUser) {
      setError('You must be logged in to update notes');
      return false;
    }

    try {
      const notesRef = getNotesRef();
      if (!notesRef) {
        throw new Error('Failed to get database reference');
      }

      const noteRef = ref(realtimeDb, `users/${currentUser.uid}/familyNotes/${noteId}`);
      await update(noteRef, { 
        content,
        updatedAt: new Date().toISOString()
      });
      
      return true;
    } catch (error) {
      console.error('Error updating note:', error);
      setError('Failed to update note. Please try again.');
      return false;
    }
  };

  // Delete a note
  const removeNote = async (noteId: string): Promise<boolean> => {
    if (!currentUser) {
      setError('You must be logged in to delete notes');
      return false;
    }

    try {
      const notesRef = getNotesRef();
      if (!notesRef) {
        throw new Error('Failed to get database reference');
      }

      const noteRef = ref(realtimeDb, `users/${currentUser.uid}/familyNotes/${noteId}`);
      await remove(noteRef);
      
      return true;
    } catch (error) {
      console.error('Error deleting note:', error);
      setError('Failed to delete note. Please try again.');
      return false;
    }
  };

  return {
    notes,
    loading,
    error,
    addNote,
    updateNote,
    removeNote
  };
};