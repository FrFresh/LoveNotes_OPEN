import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface MotionDivProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

// Animation variants
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeInOut",
    },
  }),
  exit: { 
    opacity: 0,
    scale: 0.96,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    }
  }
};

export const slideUpVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4, 
      ease: "easeOut",
    },
  }),
  exit: { 
    y: 20, 
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    }
  }
};

export const scaleVariants = {
  hidden: { scale: 0.97, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
  exit: { 
    scale: 0.97, 
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    }
  }
};

// Motion components with preset animations
export const FadeIn = ({ 
  children, 
  delay = 0, 
  className, 
  ...props 
}: MotionDivProps) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={fadeInVariants}
      custom={delay}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const SlideUp = ({ 
  children, 
  delay = 0, 
  className, 
  ...props 
}: MotionDivProps) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={slideUpVariants}
      custom={delay}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const ScaleIn = ({ 
  children, 
  delay = 0, 
  className, 
  ...props 
}: MotionDivProps) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={scaleVariants}
      custom={delay}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

export const StaggerContainer = ({ 
  children, 
  className, 
  ...props 
}: Omit<MotionDivProps, 'delay'>) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={staggerContainerVariants}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 0.3,
    },
  },
};

export const StaggerItem = ({ 
  children, 
  className, 
  ...props 
}: Omit<MotionDivProps, 'delay'>) => {
  return (
    <motion.div
      variants={staggerItemVariants}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};