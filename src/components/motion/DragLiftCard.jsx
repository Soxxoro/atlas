import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function DragLiftCard({ children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.18}
      whileHover={{ y: -3 }}
      whileDrag={{
        scale: 1.03,
        rotate: 0.6,
        boxShadow: '0 28px 50px -12px rgba(23, 63, 53, 0.28)',
        zIndex: 40,
        cursor: 'grabbing',
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`cursor-grab ${className}`}
    >
      {children}
    </motion.div>
  );
}
