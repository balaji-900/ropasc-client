'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useEffect } from 'react';
import { playMatchWin, playMatchLose } from '@/lib/sounds';

// Simple confetti effect using divs
function Confetti() {
  const colors = ['#00f0ff', '#b829dd', '#ff2d75', '#39ff14', '#f5f534'];
  const pieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
    size: 4 + Math.random() * 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: -20,
          }}
          animate={{
            y: [0, window?.innerHeight || 800],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, 720],
            opacity: [1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}

export default function WinnerPopup({ winnerName, isWinner, scores, players, onPlayAgain, onLeave }) {
  const { theme } = useTheme();

  useEffect(() => {
    if (isWinner) {
      playMatchWin();
    } else {
      playMatchLose();
    }
  }, [isWinner]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        id="winner-popup"
      >
        {isWinner && <Confetti />}

        <motion.div
          className={`glass-card rounded-3xl p-8 sm:p-12 text-center max-w-md w-full relative overflow-hidden`}
          initial={{ scale: 0.5, opacity: 0, rotateX: 20 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          {/* Top gradient */}
          <div className={`absolute top-0 left-0 right-0 h-1 ${
            isWinner
              ? 'bg-gradient-to-r from-neon-green via-neon-cyan to-neon-green'
              : 'bg-gradient-to-r from-red-500 via-neon-pink to-red-500'
          }`} />

          {/* Trophy / Result */}
          <motion.div
            className="text-7xl mb-4"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            {isWinner ? '🏆' : '😔'}
          </motion.div>

          <h2
            className={`font-display text-3xl sm:text-4xl font-black mb-2 ${
              isWinner
                ? 'text-neon-green'
                : theme === 'dark'
                ? 'text-red-400'
                : 'text-red-500'
            }`}
          >
            {isWinner ? 'VICTORY!' : 'DEFEAT'}
          </h2>

          <p
            className={`text-lg mb-6 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            <span className="font-bold">{winnerName}</span> wins the match!
          </p>

          {/* Final scores */}
          {players && players.length === 2 && (
            <div className={`flex items-center justify-center gap-6 mb-8 py-4 px-6 rounded-xl ${
              theme === 'dark' ? 'bg-dark-600' : 'bg-gray-100'
            }`}>
              {players.map((player, idx) => (
                <div key={player.id} className="text-center">
                  <p className={`text-xs font-semibold mb-1 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {player.username}
                  </p>
                  <p className={`font-display text-3xl font-black ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {scores[player.id] || 0}
                  </p>
                  {idx === 0 && (
                    <span className={`absolute left-1/2 -translate-x-1/2 font-display text-sm font-bold ${
                      theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                    }`}>
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              onClick={onPlayAgain}
              className="btn-solid w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="play-again-btn"
            >
              🔄 Play Again
            </motion.button>
            <motion.button
              onClick={onLeave}
              className={`btn-neon-pink w-full sm:w-auto`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="leave-btn"
            >
              🚪 Leave
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
