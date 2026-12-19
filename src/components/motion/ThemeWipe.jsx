import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useAtlas } from '../../context/AtlasContext';

export default function ThemeWipe() {
  const { wipeState } = useAtlas();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  const targetBg = wipeState.targetTheme === 'dark' ? '#101E19' : '#F7F4EA';

  return (
    <AnimatePresence>
      {wipeState.active && (
        <motion.div
          key="theme-wipe-overlay"
          initial={{
            clipPath: `circle(0px at ${wipeState.x}px ${wipeState.y}px)`,
            opacity: 0.96,
          }}
          animate={{
            clipPath: `circle(160vmax at ${wipeState.x}px ${wipeState.y}px)`,
            opacity: 0,
          }}
          exit={{ opacity: 0 }}
          transition={{
            clipPath: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.35, delay: 0.35 },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            pointerEvents: 'none',
            backgroundColor: targetBg,
          }}
        />
      )}
    </AnimatePresence>
  );
}
