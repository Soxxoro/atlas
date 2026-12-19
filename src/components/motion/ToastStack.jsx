import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';

export default function ToastStack() {
  const { toasts, dismissToast } = useAtlas();
  const [expanded, setExpanded] = useState(false);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 w-80 sm:w-96 flex flex-col items-end"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="relative w-full">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast, idx) => {
            const isTop = idx === 0;
            const collapsedY = -idx * 10;
            const expandedY = -idx * 78;
            const scale = expanded ? 1 : 1 - idx * 0.04;
            const opacity = expanded ? 1 : isTop ? 1 : Math.max(0.45, 1 - idx * 0.25);

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.92 }}
                animate={{
                  opacity,
                  y: expanded ? expandedY : collapsedY,
                  scale,
                }}
                exit={{ opacity: 0, x: 60, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                style={{ zIndex: toasts.length - idx }}
                className="absolute bottom-0 right-0 w-full surface-card rounded-2xl p-4 flex items-start gap-3 backdrop-blur-md"
              >
                <div className="mt-0.5 shrink-0">
                  {toast.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#245C4A] dark:text-[#D6AE65]" />
                  ) : (
                    <Info className="w-5 h-5 text-[#D98268]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {toast.title}
                  </p>
                  {toast.description && (
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
