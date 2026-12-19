import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function TextDecode({ text, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const [output, setOutput] = useState(shouldReduceMotion ? text : '');

  useEffect(() => {
    if (shouldReduceMotion) {
      setOutput(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.min(24, Math.max(12, text.length));
    let intervalId;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const resolvedCount = Math.floor(progress * text.length);

        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '\n') return char;
            if (idx < resolvedCount) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');

        setOutput(next);

        if (frame >= totalFrames) {
          clearInterval(intervalId);
          setOutput(text);
        }
      }, 28);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, delay, shouldReduceMotion]);

  return <span className={className}>{output || text}</span>;
}
