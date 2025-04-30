import React, { useState } from 'react';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CareTask } from "@/lib/firestore";
import { Timestamp } from 'firebase/firestore';
import { format } from 'date-fns';
import { ArchiveIcon, Trash2Icon } from 'lucide-react';
import { motion } from "framer-motion";

interface CareTaskItemProps {
  task: CareTask;
  onComplete: (id: string) => void;
  onDelete?: (id: string) => void;
  onArchive?: (id: string) => void;
}

// Animation variants
const taskItemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 30,
      duration: 0.5
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.9, 
    y: -10,
    transition: { 
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};

export default function CareTaskItem({ task, onComplete, onDelete, onArchive }: CareTaskItemProps) {
  const [isHovering, setIsHovering] = useState(false);
  
  // Format date for display
  const formatTaskDate = (timestamp: any): string => {
    if (!timestamp) return 'No date';
    
    const date = timestamp instanceof Timestamp 
      ? timestamp.toDate() 
      : timestamp instanceof Date 
        ? timestamp 
        : new Date(timestamp);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);
    
    if (taskDate.getTime() === today.getTime()) {
      return 'Today';
    } else {
      return format(date, 'MMM d');
    }
  };
  
  // Get priority badge color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  return (
    <motion.div
      variants={taskItemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      className={`
        border rounded-md p-3 mb-2 bg-white transition-all
        ${task.completed ? 'bg-gray-50 border-gray-200' : 'border-gray-200 hover:border-primary-300'}
        ${isHovering ? 'shadow-sm' : ''}
      `}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="flex items-start">
        <Checkbox 
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onComplete(task.id as string)}
          className="mt-1 mr-3"
        />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <label 
              htmlFor={`task-${task.id}`}
              className={`font-medium cursor-pointer ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}
            >
              {task.title}
            </label>
            <div className="ml-2 flex items-center">
              <span className="text-xs text-gray-500 mr-2">
                {formatTaskDate(task.date)}
                {task.time && <span className="ml-1">• {task.time}</span>}
              </span>
              <Badge 
                variant="outline" 
                className={`text-xs ${getPriorityColor(task.priority)}`}
              >
                {task.priority}
              </Badge>
            </div>
          </div>
          {task.description && (
            <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-700'}`}>
              {task.description}
            </p>
          )}
        </div>
      </div>
      
      {/* Action buttons that appear on hover */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="mt-2 pt-2 border-t border-gray-100 flex justify-end space-x-2"
      >
        {onArchive && !task.completed && (
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 px-2 text-gray-500 hover:text-gray-700"
            onClick={() => onArchive(task.id as string)}
          >
            <ArchiveIcon className="h-4 w-4 mr-1" />
            <span className="text-xs">Archive</span>
          </Button>
        )}
        {onDelete && (
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 px-2 text-red-500 hover:text-red-700"
            onClick={() => onDelete(task.id as string)}
          >
            <Trash2Icon className="h-4 w-4 mr-1" />
            <span className="text-xs">Delete</span>
          </Button>
        )}
      </motion.div>
    </motion.div>
  );
}