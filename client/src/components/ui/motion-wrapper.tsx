import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  variant?: 'fade' | 'slide' | 'scale' | 'none';
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
}

interface MotionItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  index?: number;
}

const getAnimation = (
  variant: 'fade' | 'slide' | 'scale' | 'none',
  direction?: 'up' | 'down' | 'left' | 'right'
) => {
  switch (variant) {
    case 'fade':
      return {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
      };
    case 'scale':
      return {
        initial: { opacity: 0, scale: 0.9 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
      };
    case 'slide':
      const offsets = {
        up: { y: 40 },
        down: { y: -40 },
        left: { x: 40 },
        right: { x: -40 },
      };
      
      const offset = direction ? offsets[direction] : offsets.up;
      
      return {
        initial: { opacity: 0, ...offset },
        whileInView: { opacity: 1, y: 0, x: 0 },
        viewport: { once: true },
      };
    default:
      return {};
  }
};

const MotionWrapper = ({
  children,
  className = '',
  variant = 'none',
  direction,
  delay = 0,
  duration = 0.5,
}: MotionWrapperProps) => {
  const animation = getAnimation(variant, direction);

  return (
    <motion.div
      className={className}
      initial={animation.initial}
      whileInView={animation.whileInView}
      viewport={animation.viewport}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
};

export const MotionItem = ({
  children,
  className = '',
  delay = 0,
  index = 0,
}: MotionItemProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: delay + index * 0.1 }}
    >
      {children}
    </motion.div>
  );
};

export default MotionWrapper;