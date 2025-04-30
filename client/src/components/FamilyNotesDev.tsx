import React, { useState } from 'react';
import { dummyFamilyNotes } from '@/lib/dummyData';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import SkeletonNoteCard from './SkeletonNoteCard';
import { format, isToday, isYesterday } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

interface FamilyNotesDevProps {
  loading?: boolean;
}

/**
 * A simplified version of the family notes component for development
 * Uses dummy data directly rather than fetching from Firebase/database
 */
const FamilyNotesDev: React.FC<FamilyNotesDevProps> = ({ loading = false }) => {
  const [notes, setNotes] = useState(dummyFamilyNotes);
  const [newNote, setNewNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  
  // Function to get initials from name
  const getInitials = (name?: string) => {
    if (!name) return 'UN';
    return name
      .split(' ')
      .map(part => part[0] || '')
      .join('')
      .toUpperCase() || 'UN';
  };
  
  // Function to format date for notes
  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Unknown date';
    
    const date = new Date(timestamp);
    
    if (isToday(date)) {
      return `Today, ${format(date, 'h:mm a')}`;
    } else if (isYesterday(date)) {
      return `Yesterday, ${format(date, 'h:mm a')}`;
    } else {
      return format(date, 'MMM d, h:mm a');
    }
  };
  
  const handleAddNote = () => {
    if (!newNote.trim()) return;
    
    setSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newNoteObject = {
        id: `note-${Date.now()}`,
        uid: 'dev-user',
        authorName: 'You',
        content: newNote,
        createdAt: new Date().toISOString()
      };
      
      setNotes(prev => [newNoteObject, ...prev]);
      setNewNote('');
      setSubmitting(false);
      
      // Show a success toast
      toast({
        title: "Note posted",
        description: "Your note has been shared with the family",
        variant: "default",
      });
    }, 500);
  };
  
  if (loading) {
    return (
      <div>
        <SkeletonNoteCard />
        <SkeletonNoteCard />
        <SkeletonNoteCard />
      </div>
    );
  }
  
  // Animation variants for notes list
  const noteListVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  // Animation variants for individual notes
  const noteItemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    exit: { 
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <>
      <motion.div 
        className="space-y-4"
        variants={noteListVariants}
        initial="hidden"
        animate="visible"
      >
        {notes.length === 0 ? (
          <motion.div 
            className="text-center py-6 text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p>No family notes added yet.</p>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            {notes.map((note) => (
              <motion.div 
                key={note.id} 
                className="bg-gray-50 p-3 rounded-md shadow-sm"
                variants={noteItemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
              >
                <div className="flex items-start">
                  <div className="mr-3 flex-shrink-0">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback 
                        className={note.uid && note.uid.length > 0 ? 
                          (note.uid.charCodeAt(0) % 5 === 0 ? 'bg-primary text-white' : 
                          note.uid.charCodeAt(0) % 4 === 0 ? 'bg-purple-500 text-white' : 
                          note.uid.charCodeAt(0) % 3 === 0 ? 'bg-blue-500 text-white' : 
                          note.uid.charCodeAt(0) % 2 === 0 ? 'bg-green-500 text-white' : 
                          'bg-red-500 text-white') : 'bg-gray-500 text-white'}
                      >
                        {getInitials(note.authorName)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{note.authorName}</p>
                    <p className="text-xs text-gray-500">{formatDate(note.createdAt)}</p>
                    <p className="mt-1 text-sm text-gray-700">
                      {note.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </motion.div>
      
      <motion.div 
        className="mt-4" 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 0.3, 
          duration: 0.5,
          type: "spring",
          stiffness: 300,
          damping: 20
        }}
      >
        <div className="rounded-md border border-gray-200 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary hover:shadow-sm transition-shadow duration-200">
          <textarea 
            rows={3} 
            className="block w-full resize-none border-0 bg-transparent py-2 px-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-0 sm:text-sm" 
            placeholder="Add a note for the family..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            disabled={submitting}
          ></textarea>
          <div className="flex items-center justify-end p-2 border-t border-gray-200">
            <motion.div 
              whileHover={{ scale: newNote.trim() && !submitting ? 1.05 : 1 }}
              whileTap={{ scale: newNote.trim() && !submitting ? 0.95 : 1 }}
            >
              <Button 
                size="sm"
                disabled={!newNote.trim() || submitting}
                onClick={handleAddNote}
                className="relative"
              >
                {submitting ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center"
                  >
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-b-transparent"></div>
                    Posting...
                  </motion.div>
                ) : (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key="post-note"
                  >
                    Post Note
                  </motion.span>
                )}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default FamilyNotesDev;