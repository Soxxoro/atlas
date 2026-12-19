import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DepthCarousel({ items = [], renderItem }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };

  return (
    <div
      className="relative w-full py-6 select-none outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive carousel"
    >
      <div className="relative flex items-center justify-center min-h-[400px] sm:min-h-[430px] overflow-hidden">
        {items.map((item, idx) => {
          let offset = idx - activeIndex;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;

          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          if (!isVisible) return null;

          return (
            <motion.div
              key={item.id || idx}
              onClick={() => !isCenter && setActiveIndex(idx)}
              initial={false}
              animate={{
                x: `${offset * 68}%`,
                scale: isCenter ? 1 : 0.84,
                opacity: isCenter ? 1 : 0.62,
                filter: isCenter ? 'blur(0px)' : 'blur(2.5px)',
                zIndex: isCenter ? 20 : 10,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`absolute w-[88%] sm:w-[62%] lg:w-[46%] ${
                !isCenter ? 'cursor-pointer' : ''
              }`}
            >
              {renderItem(item, isCenter)}
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="w-11 h-11 rounded-full surface-card flex items-center justify-center hover:bg-[var(--accent-forest)] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 bg-[#173F35] dark:bg-[#D6AE65]'
                  : 'w-2.5 bg-[var(--border-color)]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="w-11 h-11 rounded-full surface-card flex items-center justify-center hover:bg-[var(--accent-forest)] hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
