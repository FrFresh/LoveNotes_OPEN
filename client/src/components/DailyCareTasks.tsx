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
// Import sample data
import { sampleCareTasks } from '@/utils/sampleData';

interface CareTask {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: any;
  time?: string;
  date?: any;
}

export default function DailyCareTasks() {
  const [tasks, setTasks] = useState<CareTask[]>(sampleCareTasks); // Initialize with sample data
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [isSaving, setIsSaving] = useState(false);
  const { currentUser } = useAuth();
  const { toast } = useToast();

  // Fetch tasks in real-time (only if not using sample data)
  useEffect(() => {
    if (!currentUser) return;

    // Toggle this flag to use Firebase instead of sample data
    const useSampleData = true;
    if (useSampleData) return; // Skip Firebase connection if using sample data
    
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
    if (!newTask.trim()) return;

    setIsSaving(true);
    try {
      // Create new task object
      const newTaskObj: CareTask = {
        id: `task-${tasks.length + 1}`,
        title: newTask,
        priority,
        completed: false,
        uid: currentUser?.uid || 'sample-user-1',
        createdAt: new Date(),
        date: new Date(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      // Add to state directly (for sample data) or to Firestore
      setTasks(prevTasks => [...prevTasks, newTaskObj]);
      
      // If you want to also add to Firebase, uncomment this block
      /*
      if (currentUser) {
        await addDoc(collection(db, 'careTasks'), {
          title: newTask,
          priority,
          completed: false,
          uid: currentUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      */
      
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
                  <div className="flex flex-col">
                    <span className="font-medium">{task.title}</span>
                    {task.time && <span className="text-xs text-gray-500">{task.time}</span>}
                  </div>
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