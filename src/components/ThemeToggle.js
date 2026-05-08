'use client';

import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none"
      style={{
        background: theme === 'dark'
          ? 'linear-gradient(135deg, #0a0a1a, #1a1a3e)'
          : 'linear-gradient(135deg, #dde2ff, #eef0ff)',
        border: `1px solid ${theme === 'dark' ? 'rgba(0,240,255,0.3)' : 'rgba(184,41,221,0.3)'}`,
      }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
      id="theme-toggle"
    >
      <motion.div
        className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
        animate={{
          x: theme === 'dark' ? 0 : 26,
          backgroundColor: theme === 'dark' ? '#00f0ff' : '#b829dd',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </motion.div>
    </motion.button>
  );
}
