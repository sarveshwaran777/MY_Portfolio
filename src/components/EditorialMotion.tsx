import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../utils/motion';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  direction?: RevealDirection;
}

function getInitialTransform(direction: RevealDirection, yOffset: number) {
  switch (direction) {
    case 'left':
      return { opacity: 0, x: -24, y: 0, scale: 1 };
    case 'right':
      return { opacity: 0, x: 24, y: 0, scale: 1 };
    case 'scale':
      return { opacity: 0, x: 0, y: 14, scale: 0.96 };
    default:
      return { opacity: 0, x: 0, y: yOffset, scale: 1 };
  }
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
  direction = 'up',
}: EditorialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={getInitialTransform(direction, yOffset)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialLineMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialLineMask({
  children,
  delay = 0,
  className = '',
}: EditorialLineMaskProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
