import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedCheckmark({
  checked = false,
  size = 28,
  onClick,
  ariaLabel = 'Toggle completion',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="relative inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE65]"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <motion.circle
          cx="16"
          cy="16"
          r="14"
          stroke={checked ? '#245C4A' : 'currentColor'}
          strokeWidth="2.2"
          fill={checked ? '#245C4A' : 'transparent'}
          initial={false}
          animate={{
            pathLength: 1,
            scale: checked ? [1, 1.12, 1] : 1,
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={checked ? '' : 'text-[var(--text-muted)]'}
        />
        {checked && (
          <motion.path
            d="M10 16.5L14.2 20.5L22.5 11.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
          />
        )}
      </svg>
    </button>
  );
}
