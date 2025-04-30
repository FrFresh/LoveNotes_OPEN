import React from "react";
import { motion, MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

// Animation variants
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.5
    }
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
};

export const slideUpVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: {
      duration: 0.4
    }
  },
  exit: { 
    y: 20, 
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
};

export const scaleVariants = {
  hidden: { scale: 0.97, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: {
      duration: 0.4
    }
  },
  exit: { 
    scale: 0.97, 
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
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
    },
  },
};

export const staggerItemVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
  exit: {
    y: 10,
    opacity: 0,
    transition: {
      duration: 0.3,
    },
  },
};

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade" | "slide" | "scale" | "none";
  delay?: number;
  duration?: number;
  [key: string]: any;
}

export function MotionWrapper({
  children,
  className,
  animation = "fade",
  delay = 0,
  duration,
  ...props
}: MotionWrapperProps) {
  let variants;
  
  switch (animation) {
    case "slide":
      variants = slideUpVariants;
      break;
    case "scale":
      variants = scaleVariants;
      break;
    case "fade":
      variants = fadeInVariants;
      break;
    case "none":
      variants = undefined;
      break;
    default:
      variants = fadeInVariants;
  }

  const transition = {
    delay,
    duration: duration || undefined,
  };

  return (
    <motion.div
      initial={animation !== "none" ? "hidden" : undefined}
      animate={animation !== "none" ? "visible" : undefined}
      exit={animation !== "none" ? "exit" : undefined}
      variants={variants}
      transition={transition}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className, ...props }: any) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={staggerContainerVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...props }: any) {
  return (
    <motion.div
      variants={staggerItemVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}