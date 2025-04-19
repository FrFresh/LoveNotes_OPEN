import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  SharedNote,
  createSharedNote,
  getSharedNotes,
  updateSharedNote,
  deleteSharedNote
} from '@/lib/firestore';
import { Timestamp } from 'firebase/firestore';

// Hook for managing shared notes
export const useNotes = (patientId?: string) => {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState<SharedNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch notes for all users or a specific patient
  const fetchNotes = async () => {
    if (!currentUser) {
      // Return placeholder data when not authenticated (for development)
      if (process.env.NODE_ENV === 'development') {
        return [
          {
            id: 'note1',
            uid: 'dev-user-1',
            authorName: 'James Smith',
            content: 'Mom seemed to enjoy the music therapy session yesterday. Let\'s continue with it next week.',
            createdAt: Timestamp.fromDate(new Date()),
          },
          {
            id: 'note2',
            uid: 'dev-user-2',
            authorName: 'Sarah Johnson',
            content: 'I picked up the new prescription from the pharmacy. It\'s in the medicine cabinet.',
            createdAt: Timestamp.fromDate(new Date(Date.now() - 24 * 60 * 60 * 1000)), // yesterday
          },
          {
            id: 'note3',
            uid: 'dev-user-3',
            authorName: 'Michael Edwards',
            content: 'Dad mentioned he\'d like to try the new restaurant near the park this weekend. Maybe we can plan a family lunch?',
            createdAt: Timestamp.fromDate(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)), // 2 days ago
          }
        ];
      }
      setNotes([]);
      return [];
    }

    try {
      const fetchedNotes = await getSharedNotes(patientId);
      return fetchedNotes;
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError('Failed to load notes. Please try again later.');
      return [];
    }
  };

  // Load notes on component mount or when user changes
  useEffect(() => {
    const loadNotes = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const notesData = await fetchNotes();
        setNotes(notesData);
      } catch (err) {
        console.error('Error in loadNotes:', err);
        setError('Failed to load notes');
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, [currentUser, patientId]);

  // Add a new note
  const addNote = async (content: string, patientId?: string) => {
    if (!currentUser) {
      setError('You must be logged in to add notes');
      return null;
    }

    try {
      const newNote: SharedNote = {
        uid: currentUser.uid,
        authorName: currentUser.displayName || 'Unknown User',
        content,
        patientId
      };

      const createdNote = await createSharedNote(newNote);
      setNotes(prevNotes => [createdNote, ...prevNotes]);
      return createdNote;
    } catch (error) {
      console.error('Error adding note:', error);
      setError('Failed to add note. Please try again.');
      return null;
    }
  };

  // Update a note
  const updateNote = async (noteId: string, content: string) => {
    if (!currentUser) {
      setError('You must be logged in to update notes');
      return false;
    }

    try {
      const success = await updateSharedNote(noteId, { content });
      if (success) {
        setNotes(prevNotes => 
          prevNotes.map(note => 
            note.id === noteId ? { ...note, content, updatedAt: Timestamp.now() } : note
          )
        );
      }
      return success;
    } catch (error) {
      console.error('Error updating note:', error);
      setError('Failed to update note. Please try again.');
      return false;
    }
  };

  // Delete a note
  const removeNote = async (noteId: string) => {
    if (!currentUser) {
      setError('You must be logged in to delete notes');
      return false;
    }

    try {
      const success = await deleteSharedNote(noteId);
      if (success) {
        setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
      }
      return success;
    } catch (error) {
      console.error('Error deleting note:', error);
      setError('Failed to delete note. Please try again.');
      return false;
    }
  };

  // Get all notes sorted by creation date (newest first)
  const getAllNotes = () => {
    return [...notes].sort((a, b) => {
      // Convert Firestore Timestamps to Date objects
      const dateA = a.createdAt instanceof Timestamp ? a.createdAt.toDate() : new Date(a.createdAt || 0);
      const dateB = b.createdAt instanceof Timestamp ? b.createdAt.toDate() : new Date(b.createdAt || 0);
      return dateB.getTime() - dateA.getTime(); // Newest first
    });
  };

  return {
    notes: getAllNotes(),
    loading,
    error,
    addNote,
    updateNote,
    removeNote,
    refreshNotes: async () => {
      setLoading(true);
      const notesData = await fetchNotes();
      setNotes(notesData);
      setLoading(false);
    }
  };
};