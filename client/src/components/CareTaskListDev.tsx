import React, { useState, useEffect } from 'react';
import { dummyCareTasks } from '@/lib/dummyData';
import CareTaskItem from './CareTaskItem';
import SkeletonTaskCard from './SkeletonTaskCard';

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
    setCareTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  const handleDeleteTask = (taskId: string) => {
    setCareTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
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
    <div className="space-y-2">
      {tasksWithUid.map(task => (
        <CareTaskItem
          key={task.id}
          task={task}
          onComplete={handleToggleTask}
          onDelete={handleDeleteTask}
        />
      ))}
    </div>
  );
};

export default CareTaskListDev;