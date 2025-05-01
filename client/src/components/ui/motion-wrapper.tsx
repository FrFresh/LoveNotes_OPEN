import React, { ReactNode } from 'react';
import { motion, AnimatePresence, Variant } from 'framer-motion';

interface MotionWrapperProps {
  children: ReactNode;
  variant?: 'fade' | 'slide' | 'scale' | 'stagger';
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  staggerChildren?: number;
  triggerOnce?: boolean;
  id?: string;
}

const MotionWrapper = ({
  children,
  variant = 'fade',
  delay = 0,
  className = '',
  direction = 'up',
  duration = 0.5,
  staggerChildren = 0.1,
  triggerOnce = true,
  id
}: MotionWrapperProps) => {
  // Define animation variants
  const getVariants = () => {
    const baseTransition = {
      duration,
      ease: [0.22, 1, 0.36, 1],
    };

    const fadeVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          ...baseTransition,
          delay,
        },
      },
    };

    const scaleVariants = {
      hidden: { opacity: 0, scale: 0.85 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          ...baseTransition,
          delay,
        },
      },
    };

    const getSlideDirection = (): { x: number | null; y: number | null } => {
      switch (direction) {
        case 'up':
          return { x: 0, y: 30 };
        case 'down':
          return { x: 0, y: -30 };
        case 'left':
          return { x: 30, y: 0 };
        case 'right':
          return { x: -30, y: 0 };
        default:
          return { x: 0, y: 30 };
      }
    };

    const { x, y } = getSlideDirection();

    const slideVariants = {
      hidden: { opacity: 0, x: x, y: y },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          ...baseTransition,
          delay,
        },
      },
    };

    const staggerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          ...baseTransition,
          delay,
          staggerChildren,
          delayChildren: delay,
        },
      },
    };

    switch (variant) {
      case 'fade':
        return fadeVariants;
      case 'slide':
        return slideVariants;
      case 'scale':
        return scaleVariants;
      case 'stagger':
        return staggerVariants;
      default:
        return fadeVariants;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        id={id}
        initial="hidden"
        whileInView="visible"
        exit="hidden"
        viewport={{ once: triggerOnce }}
        variants={getVariants()}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Child component for stagger animations
export const MotionItem = ({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default MotionWrapper;