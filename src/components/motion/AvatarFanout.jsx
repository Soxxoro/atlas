import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function AvatarFanout({ avatars = [], label = 'Core Transformation Team' }) {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="inline-flex items-center gap-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative flex items-center h-12">
        {avatars.map((avatar, idx) => {
          const baseOffset = idx * 26;
          const fanOffset = idx * 44;
          const rotation = hovered ? (idx - (avatars.length - 1) / 2) * 5 : 0;

          return (
            <motion.div
              key={avatar.name}
              animate={{
                x: shouldReduceMotion ? baseOffset : hovered ? fanOffset : baseOffset,
                scale: hovered ? 1.1 : 1,
                rotate: shouldReduceMotion ? 0 : rotation,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              style={{ zIndex: hovered ? 20 + idx : avatars.length - idx }}
              className="absolute left-0 top-0 group"
              title={`${avatar.name} — ${avatar.role}`}
            >
              <div className="w-11 h-11 rounded-full border-2 border-[var(--bg-card)] overflow-hidden shadow-md bg-[var(--accent-forest)] flex items-center justify-center text-white text-xs font-semibold">
                {avatar.image ? (
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  avatar.initials
                )}
              </div>
            </motion.div>
          );
        })}
        {/* Spacer to reserve width */}
        <div
          style={{ width: hovered ? avatars.length * 44 + 12 : avatars.length * 26 + 24 }}
          className="h-11 transition-all duration-300"
        />
      </div>
      {label && (
        <div className="text-xs sm:text-sm">
          <p className="font-semibold text-[var(--text-primary)]">{label}</p>
          <p className="text-[var(--text-muted)]">{avatars.length} active changemakers</p>
        </div>
      )}
    </div>
  );
}
