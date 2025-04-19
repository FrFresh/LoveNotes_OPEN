import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  CareTask, 
  createCareTask, 
  getCareTasksByUser, 
  updateCareTask, 
  deleteCareTask 
} from '@/lib/firestore';
import { Timestamp } from 'firebase/firestore';

// Hook for managing care tasks
export const useTasks = () => {
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState<CareTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch tasks for the current user
  const fetchTasks = async () => {
    if (!currentUser) {
      // Return placeholder data when not authenticated (for development)
      if (process.env.NODE_ENV === 'development') {
        return [
          {
            id: 'task1',
            uid: 'dev-user',
            title: 'Morning Medication',
            description: 'Blood pressure pills, vitamin D',
            date: Timestamp.fromDate(new Date()),
            completed: false,
            priority: 'high' as const,
          },
          {
            id: 'task2',
            uid: 'dev-user',
            title: 'Light Exercise',
            description: '15 minute walk in the garden',
            date: Timestamp.fromDate(new Date()),
            completed: false,
            priority: 'medium' as const,
          },
          {
            id: 'task3',
            uid: 'dev-user',
            title: 'Afternoon Medication',
            description: 'Pain reliever, anti-inflammatory',
            date: Timestamp.fromDate(new Date()),
            completed: false,
            priority: 'high' as const,
          },
          {
            id: 'task4',
            uid: 'dev-user',
            title: 'Evening Medication',
            description: 'Sleep aid, heart medication',
            date: Timestamp.fromDate(new Date()),
            completed: false,
            priority: 'high' as const,
          },
          {
            id: 'task5',
            uid: 'dev-user',
            title: 'Hydration Check',
            description: 'Ensure 8 glasses of water',
            date: Timestamp.fromDate(new Date()),
            completed: false,
            priority: 'low' as const,
          }
        ];
      }
      setTasks([]);
      return [];
    }

    try {
      const fetchedTasks = await getCareTasksByUser(currentUser.uid);
      return fetchedTasks;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setError('Failed to load tasks. Please try again later.');
      return [];
    }
  };

  // Load tasks on component mount or when user changes
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const tasksData = await fetchTasks();
        setTasks(tasksData);
      } catch (err) {
        console.error('Error in loadTasks:', err);
        setError('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, [currentUser]);

  // Add a new task
  const addTask = async (taskData: Omit<CareTask, 'id' | 'uid' | 'createdAt' | 'updatedAt'>) => {
    if (!currentUser) {
      setError('You must be logged in to add tasks');
      return null;
    }

    try {
      const newTask = {
        ...taskData,
        uid: currentUser.uid,
      };

      const createdTask = await createCareTask(newTask);
      setTasks(prevTasks => [...prevTasks, createdTask]);
      return createdTask;
    } catch (error) {
      console.error('Error adding task:', error);
      setError('Failed to add task. Please try again.');
      return null;
    }
  };

  // Update a task
  const updateTask = async (taskId: string, updates: Partial<CareTask>) => {
    if (!currentUser) {
      setError('You must be logged in to update tasks');
      return false;
    }

    try {
      const success = await updateCareTask(taskId, updates);
      if (success) {
        setTasks(prevTasks => 
          prevTasks.map(task => 
            task.id === taskId ? { ...task, ...updates } : task
          )
        );
      }
      return success;
    } catch (error) {
      console.error('Error updating task:', error);
      setError('Failed to update task. Please try again.');
      return false;
    }
  };

  // Toggle task completion
  const toggleTaskCompletion = async (taskId: string, completed: boolean) => {
    return updateTask(taskId, { completed });
  };

  // Delete a task
  const removeTask = async (taskId: string) => {
    if (!currentUser) {
      setError('You must be logged in to delete tasks');
      return false;
    }

    try {
      const success = await deleteCareTask(taskId);
      if (success) {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
      }
      return success;
    } catch (error) {
      console.error('Error deleting task:', error);
      setError('Failed to delete task. Please try again.');
      return false;
    }
  };

  // Get all tasks sorted by date
  const getAllTasks = () => {
    return [...tasks].sort((a, b) => {
      // Convert Firestore Timestamps to Date objects
      const dateA = a.date instanceof Timestamp ? a.date.toDate() : new Date(a.date);
      const dateB = b.date instanceof Timestamp ? b.date.toDate() : new Date(b.date);
      return dateA.getTime() - dateB.getTime();
    });
  };

  // Get tasks for today
  const getTodayTasks = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return tasks.filter(task => {
      const taskDate = task.date instanceof Timestamp ? task.date.toDate() : new Date(task.date);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === today.getTime();
    });
  };

  return {
    tasks: getAllTasks(),
    todayTasks: getTodayTasks(),
    loading,
    error,
    addTask,
    updateTask,
    toggleTaskCompletion,
    removeTask,
    refreshTasks: async () => {
      setLoading(true);
      const tasksData = await fetchTasks();
      setTasks(tasksData);
      setLoading(false);
    }
  };
};