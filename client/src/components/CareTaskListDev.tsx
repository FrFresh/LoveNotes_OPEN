import React, { useState, useEffect } from 'react';
import { dummyCareTasks } from '@/lib/dummyData';
import CareTaskItem from './CareTaskItem';
import SkeletonTaskCard from './SkeletonTaskCard';
import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

interface CareTaskListDevProps {
  loading?: boolean;
  onTasksUpdated?: (tasks: any[]) => void;
  newTask?: any;
}

/**
 * A simplified version of CareTaskList for development and testing
 * Uses dummy data directly rather than fetching from Firebase/database
 */
const CareTaskListDev: React.FC<CareTaskListDevProps> = ({ 
  loading = false, 
  onTasksUpdated,
  newTask 
}) => {
  const [careTasks, setCareTasks] = useState(dummyCareTasks);
  const { toast } = useToast();
  
  // Handle new task if it's provided
  useEffect(() => {
    if (newTask) {
      setCareTasks(prev => [newTask, ...prev]);
    }
  }, [newTask]);
  
  // Add uid to tasks since the dummy data doesn't include it
  const tasksWithUid = careTasks.map(task => ({
    ...task,
    uid: 'dev-user'
  }));
  
  const handleToggleTask = (taskId: string) => {
    setCareTasks(prevTasks => {
      const updatedTasks = prevTasks.map(task => {
        if (task.id === taskId) {
          const newStatus = !task.completed;
          // Show appropriate toast based on completion status
          setTimeout(() => {
            toast({
              title: newStatus ? "Task completed" : "Task marked incomplete",
              description: task.title,
              variant: newStatus ? "default" : "destructive",
            });
          }, 300);
          return { ...task, completed: newStatus };
        }
        return task;
      });
      
      return updatedTasks;
    });
  };
  
  const handleDeleteTask = (taskId: string) => {
    // Find the task to get its title for the toast
    const taskToDelete = careTasks.find(task => task.id === taskId);
    
    // First mark the task as being deleted so AnimatePresence can handle the exit animation
    setCareTasks(prevTasks => prevTasks.map(task => 
      task.id === taskId 
        ? { ...task, isBeingDeleted: true } 
        : task
    ));
    
    // Then actually remove it from state after animation completes
    setTimeout(() => {
      setCareTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
      
      // Show deletion toast
      if (taskToDelete) {
        toast({
          title: "Task deleted",
          description: taskToDelete.title,
          variant: "destructive",
        });
      }
    }, 500); // This should match the exit animation duration
  };
  
  if (loading) {
    return (
      <div className="space-y-3">
        <SkeletonTaskCard />
        <SkeletonTaskCard />
        <SkeletonTaskCard />
      </div>
    );
  }
  
  if (tasksWithUid.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No care tasks to display.</p>
      </div>
    );
  }
  
  return (
    <motion.div 
      className="space-y-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <AnimatePresence mode="popLayout">
        {tasksWithUid.map(task => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            layout
            className="mb-3"
          >
            <CareTaskItem
              task={task}
              onComplete={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default CareTaskListDev;