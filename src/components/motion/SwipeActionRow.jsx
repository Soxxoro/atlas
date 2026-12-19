import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, Trash2 } from 'lucide-react';

export default function SwipeActionRow({
  children,
  onComplete,
  onDelete,
  className = '',
}) {
  const x = useMotionValue(0);
  const rightBgOpacity = useTransform(x, [-120, -30, 0], [1, 0.4, 0]);
  const leftBgOpacity = useTransform(x, [0, 30, 120], [0, 0.4, 1]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 95 && onComplete) {
      onComplete();
    } else if (info.offset.x < -95 && onDelete) {
      onDelete();
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`}>
      {/* Left revealed action: Complete */}
      <motion.div
        style={{ opacity: leftBgOpacity }}
        className="absolute inset-y-0 left-0 w-36 bg-[#245C4A] text-white flex items-center justify-start pl-5 gap-2 rounded-l-2xl pointer-events-none"
      >
        <Check className="w-5 h-5" />
        <span className="text-xs font-semibold uppercase tracking-wider">Complete</span>
      </motion.div>

      {/* Right revealed action: Delete */}
      <motion.div
        style={{ opacity: rightBgOpacity }}
        className="absolute inset-y-0 right-0 w-36 bg-[#D98268] text-white flex items-center justify-end pr-5 gap-2 rounded-r-2xl pointer-events-none"
      >
        <span className="text-xs font-semibold uppercase tracking-wider">Remove</span>
        <Trash2 className="w-5 h-5" />
      </motion.div>

      <motion.div
        drag="x"
        dragConstraints={{ left: -130, right: 130 }}
        dragElastic={0.2}
        dragSnapToOrigin
        style={{ x }}
        onDragEnd={handleDragEnd}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
