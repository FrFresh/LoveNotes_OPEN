import { AnimatePresence, motion } from "framer-motion";
import CareTaskItem from "./CareTaskItem";
import SkeletonTaskCard from "./SkeletonTaskCard";
import { CareTask } from "@/lib/firestore";
import { useEffect } from "react";

interface CareTaskListProps {
  tasks: CareTask[];
  onComplete: (id: string) => void;
  onDelete?: (id: string) => void;
  onArchive?: (id: string) => void;
  loading?: boolean;
}

const CareTaskList = ({ tasks, onComplete, onDelete, onArchive, loading = false }: CareTaskListProps) => {
  // Log when loading state changes to debug the spinner issue
  useEffect(() => {
    console.log("CareTaskList loading state:", loading);
  }, [loading]);

  // Show skeleton loading state when loading is true
  if (loading) {
    console.log("Rendering skeleton cards because loading is true");
    return (
      <div>
        <SkeletonTaskCard />
        <SkeletonTaskCard />
        <SkeletonTaskCard />
      </div>
    );
  }
  
  console.log("Rendering actual tasks because loading is false, tasks count:", tasks.length);
  return (
    <AnimatePresence mode="popLayout">
      {tasks.map((task) => (
        <motion.div
          key={task.id}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }}
          transition={{ duration: 0.3 }}
          layout
          className="mb-3"
        >
          <CareTaskItem 
            task={task} 
            onComplete={onComplete}
            onDelete={onDelete}
            onArchive={onArchive}
          />
        </motion.div>
      ))}
      {tasks.length === 0 && !loading && (
        <div className="text-center py-6 text-muted-foreground">
          <p>No tasks found. Create a new task to get started.</p>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CareTaskList;