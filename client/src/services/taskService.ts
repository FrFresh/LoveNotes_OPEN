import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  CareTask, 
  createCareTask, 
  getCareTasksByUser, 
  updateCareTask, 
  deleteCareTask 
} from '@/lib/firestore';
import { 
  Timestamp, 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  getDocs 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { apiRequest } from '@/lib/queryClient';
import { CareTask as DbCareTask } from '@shared/schema';
import { dummyCareTasks } from '@/lib/dummyData';

// Hook for managing care tasks
export const useTasks = () => {
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState<CareTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch tasks for the current user - using direct Firebase approach as in your code snippet
  const fetchTasks = async () => {
    try {
      console.log("Starting to fetch tasks - setting loading to true");
      setLoading(true); // Start spinner
      
      if (!currentUser) {
        // Return placeholder data when not authenticated (for development)
        if (process.env.NODE_ENV === 'development') {
          const devTasks = [
            {
              id: 'task-001',
              uid: 'dev-user',
              title: 'Care Task #1',
              description: 'Perform caregiving task #1 like assisting with walking or medication.',
              date: Timestamp.fromDate(new Date()),
              time: '08:00 AM',
              completed: false,
              priority: 'low' as const,
              createdAt: Timestamp.fromDate(new Date())
            },
            {
              id: 'task-002',
              uid: 'dev-user',
              title: 'Care Task #2',
              description: 'Perform caregiving task #2 like assisting with walking or medication.',
              date: Timestamp.fromDate(new Date()),
              time: '10:00 AM',
              completed: false,
              priority: 'medium' as const,
              createdAt: Timestamp.fromDate(new Date())
            },
            {
              id: 'task-003',
              uid: 'dev-user',
              title: 'Care Task #3',
              description: 'Perform caregiving task #3 like assisting with walking or medication.',
              date: Timestamp.fromDate(new Date()),
              time: '12:00 PM',
              completed: false,
              priority: 'high' as const,
              createdAt: Timestamp.fromDate(new Date())
            },
            {
              id: 'task-004',
              uid: 'dev-user',
              title: 'Care Task #4',
              description: 'Perform caregiving task #4 like assisting with walking or medication.',
              date: Timestamp.fromDate(new Date()),
              time: '02:00 PM',
              completed: false,
              priority: 'medium' as const,
              createdAt: Timestamp.fromDate(new Date())
            },
            {
              id: 'task-005',
              uid: 'dev-user',
              title: 'Care Task #5',
              description: 'Perform caregiving task #5 like assisting with walking or medication.',
              date: Timestamp.fromDate(new Date()),
              time: '04:00 PM',
              completed: false,
              priority: 'high' as const,
              createdAt: Timestamp.fromDate(new Date())
            }
          ];
          console.log("Development mode, returning mock tasks, setting loading to false");
          setLoading(false); // Stop spinner for dev data
          return devTasks;
        }
        console.log("No current user, setting loading to false");
        setLoading(false); // Stop spinner for no user
        setTasks([]);
        return [];
      }

      console.log("Fetching tasks for user:", currentUser.uid);
      
      try {
        // Create a query to filter by current user
        const taskQuery = query(
          collection(db, "careTasks"),
          where("uid", "==", currentUser.uid),
          orderBy("date", "asc")
        );
        
        // Execute the query
        const querySnapshot = await getDocs(taskQuery);
        const firebaseTasks = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as CareTask[];
        
        console.log("Fetched Firebase tasks:", firebaseTasks.length);
        
        // Then try to get tasks from PostgreSQL if we have a user ID
        let postgresTasks: CareTask[] = [];
        try {
          // Get the database user by Firebase UID
          const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
          if (userResponse.ok) {
            const user = await userResponse.json();
            // Get tasks for this user from PostgreSQL
            const tasksResponse = await fetch(`/api/users/${user.id}/tasks`);
            if (tasksResponse.ok) {
              const dbTasks: DbCareTask[] = await tasksResponse.json();
              // Convert database tasks to the format expected by the frontend
              postgresTasks = dbTasks.map(task => ({
                id: task.id.toString(),
                uid: currentUser.uid,
                title: task.title,
                description: task.description || '',
                date: Timestamp.fromDate(new Date(task.date)),
                time: task.time || undefined,
                completed: task.completed || false,
                priority: task.priority || 'medium',
              }));
              console.log("Fetched PostgreSQL tasks:", postgresTasks.length);
            }
          }
        } catch (dbError) {
          console.error('Error fetching tasks from database:', dbError);
          // Even if PostgreSQL fetch fails, we still have Firebase tasks
        }
        
        // Combine tasks from both sources, removing duplicates by title
        const combinedTasks = [...firebaseTasks];
        postgresTasks.forEach(pgTask => {
          if (!combinedTasks.some(fbTask => fbTask.title === pgTask.title)) {
            combinedTasks.push(pgTask);
          }
        });
        
        console.log("Tasks fetched successfully, setting loading to false");
        setLoading(false); // Successfully got data, stop spinner
        return combinedTasks;
      } catch (firestoreError) {
        console.error("Error fetching tasks from Firestore:", firestoreError);
        // If Firebase fetch fails, try the fallback method
        try {
          const firebaseTasks = await getCareTasksByUser(currentUser.uid);
          console.log("Used fallback method, setting loading to false");
          setLoading(false); // Fallback method done, stop spinner
          return firebaseTasks;
        } catch (fallbackError) {
          console.error("Fallback method also failed:", fallbackError);
          setError('Failed to load tasks. Please try again later.');
          setLoading(false); // Ensure loading is false even if fallback fails
          return [];
        }
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setError('Failed to load tasks. Please try again later.');
      console.log("Error occurred, setting loading to false");
      setLoading(false); // Error occurred, stop spinner
      return [];
    }
  };

  // Load tasks on component mount or when user changes
  useEffect(() => {
    console.log("useEffect triggered - setting loading to true");
    setLoading(true);
    setError(null);
    
    if (!currentUser) {
      console.log("No current user in useEffect");
      // Return placeholder data when not authenticated (for development)
      if (process.env.NODE_ENV === 'development') {
        console.log("Development mode in useEffect - setting mock tasks");
        setTasks([
          {
            id: 'task-001',
            uid: 'dev-user',
            title: 'Care Task #1',
            description: 'Perform caregiving task #1 like assisting with walking or medication.',
            date: Timestamp.fromDate(new Date()),
            time: '08:00 AM',
            completed: false,
            priority: 'low' as const,
            createdAt: Timestamp.fromDate(new Date())
          },
          {
            id: 'task-002',
            uid: 'dev-user',
            title: 'Care Task #2',
            description: 'Perform caregiving task #2 like assisting with walking or medication.',
            date: Timestamp.fromDate(new Date()),
            time: '10:00 AM',
            completed: false,
            priority: 'medium' as const,
            createdAt: Timestamp.fromDate(new Date())
          },
          {
            id: 'task-003',
            uid: 'dev-user',
            title: 'Care Task #3',
            description: 'Perform caregiving task #3 like assisting with walking or medication.',
            date: Timestamp.fromDate(new Date()),
            time: '12:00 PM',
            completed: false,
            priority: 'high' as const,
            createdAt: Timestamp.fromDate(new Date())
          },
          {
            id: 'task-004',
            uid: 'dev-user',
            title: 'Care Task #4',
            description: 'Perform caregiving task #4 like assisting with walking or medication.',
            date: Timestamp.fromDate(new Date()),
            time: '02:00 PM',
            completed: false,
            priority: 'medium' as const,
            createdAt: Timestamp.fromDate(new Date())
          },
          {
            id: 'task-005',
            uid: 'dev-user',
            title: 'Care Task #5',
            description: 'Perform caregiving task #5 like assisting with walking or medication.',
            date: Timestamp.fromDate(new Date()),
            time: '04:00 PM',
            completed: false,
            priority: 'high' as const,
            createdAt: Timestamp.fromDate(new Date())
          }
        ]);
      } else {
        setTasks([]);
      }
      console.log("No user - setting loading to false");
      setLoading(false);
      return;
    }
    
    try {
      console.log("Setting up Firebase real-time listener");
      // Set up real-time listener for Firebase tasks
      const tasksRef = collection(db, 'careTasks');
      const q = query(
        tasksRef,
        where('uid', '==', currentUser.uid),
        orderBy('date', 'asc')
      );
      
      // Subscribe to real-time updates
      const unsubscribe = onSnapshot(q, async (snapshot) => {
        console.log("Firebase snapshot received");
        const firebaseTasks = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }) as CareTask);
        
        // Also try to get tasks from PostgreSQL
        let postgresTasks: CareTask[] = [];
        try {
          console.log("Fetching PostgreSQL tasks");
          // Get the database user by Firebase UID
          const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
          if (userResponse.ok) {
            const user = await userResponse.json();
            // Get tasks for this user from PostgreSQL
            const tasksResponse = await fetch(`/api/users/${user.id}/tasks`);
            if (tasksResponse.ok) {
              const dbTasks: DbCareTask[] = await tasksResponse.json();
              postgresTasks = dbTasks.map(task => ({
                id: task.id.toString(),
                uid: currentUser.uid,
                title: task.title,
                description: task.description || '',
                date: Timestamp.fromDate(new Date(task.date)),
                time: task.time || undefined,
                completed: task.completed || false,
                priority: task.priority || 'medium',
              }));
              console.log("PostgreSQL tasks fetched:", postgresTasks.length);
            }
          }
        } catch (dbError) {
          console.error('Error fetching tasks from database:', dbError);
        }
        
        // Combine tasks from both sources
        const combinedTasks = [...firebaseTasks];
        postgresTasks.forEach(pgTask => {
          if (!combinedTasks.some(fbTask => fbTask.title === pgTask.title)) {
            combinedTasks.push(pgTask);
          }
        });
        
        console.log("Setting combined tasks and setting loading to false");
        setTasks(combinedTasks);
        setLoading(false);
      }, (error) => {
        console.error('Error in Firestore listener:', error);
        setError('Failed to load tasks');
        console.log("Error in listener - setting loading to false");
        setLoading(false);
      });
      
      // Clean up listener on unmount
      return () => {
        console.log("Cleaning up Firebase listener");
        unsubscribe();
      };
    } catch (err) {
      console.error('Error setting up task listener:', err);
      setError('Failed to load tasks');
      console.log("Error in setup - setting loading to false");
      setLoading(false);
      // Set empty tasks array to avoid showing stale data
      setTasks([]);
    }
  }, [currentUser]);

  // Add a new task
  const addTask = async (taskData: Omit<CareTask, 'id' | 'uid' | 'createdAt' | 'updatedAt'>) => {
    if (!currentUser) {
      setError('You must be logged in to add tasks');
      return null;
    }

    try {
      console.log("Adding task with data:", taskData);
      
      // Create the task with the current user's UID
      const newTask = {
        ...taskData,
        uid: currentUser.uid,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      // First use the existing helper function (which has error handling)
      const createdTask = await createCareTask(newTask);
      
      // Then also try to save to PostgreSQL if possible
      try {
        // Find the database user ID for the current Firebase user
        const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          
          // Create a PostgreSQL compatible task
          const dbTaskData = {
            userId: user.id,
            title: taskData.title,
            description: taskData.description,
            date: taskData.date instanceof Timestamp 
              ? taskData.date.toDate().toISOString() 
              : new Date(taskData.date).toISOString(),
            time: taskData.time,
            completed: taskData.completed || false,
            priority: taskData.priority || 'medium'
          };
          
          // Send to API
          await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dbTaskData)
          });
        }
      } catch (dbError) {
        console.error('Error saving task to database:', dbError);
        // Continue even if database save fails - we already have Firebase data
      }
      
      // Update state with the new task 
      if (createdTask) {
        // Use a direct state update for immediate feedback
        setTasks(prevTasks => [...prevTasks, createdTask]);
        
        console.log("Task created successfully:", createdTask);
      }
      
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
      // First mark the task as being deleted so AnimatePresence can handle the exit animation
      setTasks(prevTasks => prevTasks.map(task => 
        task.id === taskId 
          ? { ...task, isBeingDeleted: true } 
          : task
      ));
      
      // Wait for animation to complete before actually removing from state
      setTimeout(async () => {
        // Update UI by removing the task completely
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
        
        // Then delete from backend
        const success = await deleteCareTask(taskId);
        
        // Also try to delete from PostgreSQL if possible
        try {
          // Find the database user ID for the current Firebase user
          const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
          if (userResponse.ok) {
            const user = await userResponse.json();
            
            // Delete from database
            await fetch(`/api/tasks/${taskId}`, {
              method: 'DELETE'
            });
          }
        } catch (dbError) {
          console.error('Error deleting task from database:', dbError);
          // Continue even if database delete fails - we already removed from Firebase
        }
        
        if (!success) {
          console.error('Error deleting task from Firebase');
          // Reload tasks in case of error to restore the correct state
          const tasksData = await fetchTasks();
          setTasks(tasksData);
        }
      }, 500); // This duration should match the exit animation duration
      
      return true; // Return true immediately for UI responsiveness
    } catch (error) {
      console.error('Error deleting task:', error);
      setError('Failed to delete task. Please try again.');
      
      // Reload tasks in case of error to restore the correct state
      const tasksData = await fetchTasks();
      setTasks(tasksData);
      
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

  // Function to archive a task
  const archiveTask = async (taskId: string) => {
    if (!currentUser) {
      setError('You must be logged in to archive tasks');
      return false;
    }
    
    try {
      // First find the task
      const taskToArchive = tasks.find(task => task.id === taskId);
      if (!taskToArchive) {
        setError('Task not found');
        return false;
      }
      
      // Update UI immediately for better user experience
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId ? { ...task, completed: true } : task
        )
      );
      
      // Then update in backend
      const success = await updateCareTask(taskId, { completed: true });
      
      // Also try to update in PostgreSQL if possible
      try {
        // Find the database user ID for the current Firebase user
        const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          
          // Update in database
          await fetch(`/api/tasks/${taskId}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: true }),
          });
        }
      } catch (dbError) {
        console.error('Error archiving task in database:', dbError);
        // Continue even if database update fails - we already updated Firebase
      }
      
      return success;
    } catch (error) {
      console.error('Error archiving task:', error);
      setError('Failed to archive task. Please try again.');
      
      // Reload tasks in case of error to restore the correct state
      const tasksData = await fetchTasks();
      setTasks(tasksData);
      
      return false;
    }
  };
  
  return {
    tasks: getAllTasks(),
    todayTasks: getTodayTasks(),
    loading, // Critical for loading spinner to work properly
    error,
    addTask,
    updateTask,
    toggleTaskCompletion,
    removeTask: removeTask, // This is the delete task function
    archiveTask,
    deleteTask: removeTask, // Alias for clarity
    setTasks, // Export the setTasks function for direct state updates
    refreshTasks: async () => {
      console.log("Refreshing tasks - setting loading to true");
      setLoading(true);
      try {
        const tasksData = await fetchTasks();
        setTasks(tasksData);
        console.log("Tasks refreshed - setting loading to false");
      } catch (error) {
        console.error("Error refreshing tasks:", error);
        setError('Failed to refresh tasks. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };
};