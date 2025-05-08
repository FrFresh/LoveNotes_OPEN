import { useState, useEffect } from 'react';
import { addDoc, collection, serverTimestamp, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface CareTask {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: any;
}

export default function DailyCareTasks() {
  const [tasks, setTasks] = useState<CareTask[]>([]);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [isSaving, setIsSaving] = useState(false);
  const { currentUser } = useAuth();
  const { toast } = useToast();

  // Fetch tasks in real-time
  useEffect(() => {
    if (!currentUser) return;

    // Create a query filtered by the current user
    const tasksQuery = query(
      collection(db, 'careTasks'),
      where('uid', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(tasksQuery, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CareTask));
      setTasks(tasksData);
    });

    // Clean up the subscription
    return () => unsubscribe();
  }, [currentUser]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || !currentUser) return;

    setIsSaving(true);
    try {
      await addDoc(collection(db, 'careTasks'), {
        title: newTask,
        priority,
        completed: false,
        uid: currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Reset form
      setNewTask('');
      setPriority('medium');
      
      // Show success toast
      toast({
        title: "Success",
        description: "Task added successfully",
      });
    } catch (err) {
      console.error('Error adding task:', err);
      toast({
        title: "Error",
        description: "Failed to add task. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Care Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Task List */}
          <div className="space-y-2">
            {tasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No tasks yet. Add your first task below.</p>
            ) : (
              tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-3 border rounded-md">
                  <span className="font-medium">{task.title}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' : 
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Add Task Form */}
          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">New Task</Label>
              <Input
                id="task-title"
                type="text"
                placeholder="Enter task title"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="task-priority">Priority</Label>
              <Select 
                value={priority} 
                onValueChange={(value: 'high' | 'medium' | 'low') => setPriority(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Add Task'}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}