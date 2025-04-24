import { useState } from 'react';
import { CareTask } from '@/lib/firestore';
import { format } from 'date-fns';
import { Timestamp } from 'firebase/firestore';

interface CareTaskItemProps {
  task: CareTask;
  onComplete: (id: string) => void;
  onDelete?: (id: string) => void;
  onArchive?: (id: string) => void;
}

export default function CareTaskItem({ task, onComplete, onDelete, onArchive }: CareTaskItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Format the time from Timestamp or Date object
  const formatTime = (date: Timestamp | Date | string) => {
    if (!date) return '';
    
    const dateObj = date instanceof Timestamp 
      ? date.toDate() 
      : date instanceof Date 
        ? date 
        : new Date(date);
        
    return format(dateObj, 'h:mm a');
  };

  return (
    <div 
      className="flex items-center justify-between bg-white shadow-sm border border-gray-200 rounded-xl p-4 mb-2 hover:bg-gray-50 transition"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-3">
        <input 
          type="checkbox" 
          onChange={() => onComplete(task.id as string)} 
          checked={task.completed} 
          className="mt-1 accent-primary"
        />
        <div>
          <h3 className={`font-semibold ${task.completed ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-500">
              {formatTime(task.date)} {task.description ? `– ${task.description}` : ''}
            </p>
          )}
          <div className="mt-1">
            <span className={`text-xs px-2 py-0.5 rounded-full 
              ${task.priority === 'high' ? 'bg-green-100 text-green-800' : 
                task.priority === 'medium' ? 'bg-blue-100 text-blue-800' : 
                'bg-yellow-100 text-yellow-800'}`}>
              {task.priority === 'high' ? 'High Priority' : 
                task.priority === 'medium' ? 'Medium' : 'Low'}
            </span>
          </div>
        </div>
      </div>
      
      {isHovered && (
        <div className="flex gap-2">
          {onArchive && (
            <button 
              onClick={() => onArchive(task.id as string)} 
              className="text-blue-500 text-sm hover:underline"
            >
              Archive
            </button>
          )}
          {onDelete && (
            <button 
              onClick={() => onDelete(task.id as string)} 
              className="text-red-500 text-sm hover:underline"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}