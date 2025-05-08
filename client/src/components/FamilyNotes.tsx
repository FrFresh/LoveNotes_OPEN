import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { sampleFamilyNotes } from '@/utils/sampleData';

interface FamilyNote {
  id: string;
  authorName: string;
  content: string;
  createdAt: any; // Timestamp
}

export default function FamilyNotes() {
  const [notes, setNotes] = useState<FamilyNote[]>(sampleFamilyNotes);
  const [newNote, setNewNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setIsSaving(true);
    try {
      // Create new note
      const newNoteObj: FamilyNote = {
        id: `note-${Date.now()}`,
        authorName: currentUser?.displayName || 'Francis Rutledge III',
        content: newNote,
        createdAt: new Date()
      };

      // Add to state
      setNotes(prevNotes => [newNoteObj, ...prevNotes]);
      
      // Reset form
      setNewNote('');
      
      // Show success toast
      toast({
        title: "Success",
        description: "Note added successfully",
      });
    } catch (err) {
      console.error('Error adding note:', err);
      toast({
        title: "Error",
        description: "Failed to add note. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Format timestamp for display
  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return '';
    
    const date = timestamp instanceof Date ? timestamp : timestamp.toDate();
    return format(date, 'MMM d, yyyy h:mm a');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Family Notes & Updates</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Add Note Form */}
          <form onSubmit={handleAddNote} className="space-y-4">
            <Textarea
              placeholder="Share an update with your family..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="min-h-[100px]"
            />
            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Posting...' : 'Post Update'}
            </Button>
          </form>

          {/* Notes List */}
          <div className="space-y-4 mt-6">
            {notes.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No updates yet. Be the first to post!</p>
            ) : (
              notes.map(note => (
                <div key={note.id} className="border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <div className="font-semibold">{note.authorName}</div>
                    <div className="text-xs text-muted-foreground">
                      {formatTimestamp(note.createdAt)}
                    </div>
                  </div>
                  <p className="text-sm">{note.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}