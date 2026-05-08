'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playCopySuccess } from '@/lib/sounds';

export default function WaitingRoom({ roomCode, winScore, onCancel }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      playCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = roomCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      playCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      id="waiting-room"
    >
      <div className={`glass-card rounded-2xl p-8 sm:p-12 text-center max-w-md w-full`}>
        {/* Animated waiting indicator */}
        <div className="mb-8">
          <motion.div
            className="flex items-center justify-center gap-3 mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-4xl">⏳</span>
          </motion.div>
          <h2
            className={`font-display text-2xl font-bold mb-2 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            Waiting for Opponent
          </h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Share the room code with your friend
          </p>
        </div>

        {/* Room code display */}
        <div className="mb-6">
          <p
            className={`text-xs uppercase tracking-widest mb-2 font-display ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
            }`}
          >
            Room Code
          </p>
          <motion.div
            className={`font-display text-4xl sm:text-5xl font-black tracking-[0.4em] py-4 px-6 rounded-xl ${
              theme === 'dark'
                ? 'bg-dark-600 text-neon-cyan border border-neon-cyan/20'
                : 'bg-light-200 text-neon-purple border border-neon-purple/20'
            }`}
            animate={{ boxShadow: theme === 'dark'
              ? ['0 0 0px rgba(0,240,255,0)', '0 0 20px rgba(0,240,255,0.2)', '0 0 0px rgba(0,240,255,0)']
              : ['0 0 0px rgba(184,41,221,0)', '0 0 20px rgba(184,41,221,0.2)', '0 0 0px rgba(184,41,221,0)']
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            {roomCode}
          </motion.div>
        </div>

        {/* Copy button */}
        <motion.button
          onClick={handleCopy}
          className={`w-full py-3 rounded-lg font-display font-semibold text-sm uppercase tracking-widest transition-all duration-300 mb-4 ${
            copied
              ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
              : theme === 'dark'
              ? 'bg-dark-600 text-white border border-white/10 hover:border-neon-cyan/30'
              : 'bg-gray-100 text-gray-900 border border-gray-200 hover:border-neon-purple/30'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          id="copy-room-code-btn"
        >
          {copied ? '✓ Copied!' : '📋 Copy Room Code'}
        </motion.button>

        {/* Win score badge */}
        <div className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          First to{' '}
          <span className={`font-bold ${theme === 'dark' ? 'text-neon-purple' : 'text-neon-purple'}`}>
            {winScore}
          </span>{' '}
          wins
        </div>

        {/* Loading dots */}
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${
                theme === 'dark' ? 'bg-neon-cyan' : 'bg-neon-purple'
              }`}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
            />
          ))}
        </div>

        {/* Cancel */}
        <button
          onClick={onCancel}
          className={`text-sm transition-colors ${
            theme === 'dark' ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
          }`}
          id="cancel-waiting-btn"
        >
          Cancel
        </button>
      </div>
    </motion.div>
  );
}
