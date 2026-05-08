'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playCountdownTick, playCountdownGo } from '@/lib/sounds';

export default function CountdownTimer({ onComplete, isActive }) {
  const { theme } = useTheme();
  const [count, setCount] = useState(3);
  const [showGo, setShowGo] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setCount(3);
      setShowGo(false);
      return;
    }

    if (count > 0) {
      playCountdownTick();
      const timer = setTimeout(() => setCount((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }

    if (count === 0 && !showGo) {
      playCountdownGo();
      setShowGo(true);
      setTimeout(() => {
        onComplete();
      }, 600);
    }
  }, [count, isActive, showGo, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.div
            key={count}
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`font-display text-[120px] sm:text-[180px] font-black ${
              theme === 'dark' ? 'text-neon-cyan neon-text-cyan' : 'text-neon-purple neon-text-purple'
            }`}
          >
            {count}
          </motion.div>
        ) : showGo ? (
          <motion.div
            key="go"
            initial={{ scale: 3, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="font-display text-[80px] sm:text-[120px] font-black text-neon-green neon-text-cyan"
          >
            GO!
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
