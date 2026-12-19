import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function DigitColumn({ digit }) {
  const shouldReduceMotion = useReducedMotion();
  const num = parseInt(digit, 10);

  if (Number.isNaN(num)) {
    return <span className="inline-block">{digit}</span>;
  }

  if (shouldReduceMotion) {
    return <span className="inline-block">{num}</span>;
  }

  return (
    <span className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-top">
      <motion.span
        animate={{ y: `-${num * 10}%` }}
        transition={{ type: 'spring', stiffness: 110, damping: 18, mass: 0.8 }}
        className="absolute left-0 top-0 flex flex-col items-center leading-[1.15em]"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1.15em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default function OdometerNumber({ value, suffix = '', prefix = '', className = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setDisplayValue(value), 80);
    return () => clearTimeout(timer);
  }, [value]);

  const chars = String(displayValue).split('');

  return (
    <span className={`font-metric inline-flex items-baseline tabular-nums ${className}`}>
      {prefix && <span>{prefix}</span>}
      {chars.map((char, idx) => (
        <DigitColumn key={`${idx}-${chars.length}`} digit={char} />
      ))}
      {suffix && <span className="ml-0.5">{suffix}</span>}
    </span>
  );
}
