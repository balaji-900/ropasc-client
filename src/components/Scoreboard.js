'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export default function Scoreboard({ players, scores, winScore, currentPlayerId }) {
  const { theme } = useTheme();

  if (!players || players.length < 2) return null;

  return (
    <div
      className={`glass-card rounded-xl p-4 sm:p-6 w-full max-w-lg mx-auto`}
      id="scoreboard"
    >
      <div className="flex items-center justify-between gap-4">
        {players.map((player, idx) => {
          const score = scores[player.id] || 0;
          const isYou = player.id === currentPlayerId;
          const progress = (score / winScore) * 100;

          return (
            <div key={player.id} className="flex-1 text-center">
              {/* Player name */}
              <p
                className={`text-sm font-semibold mb-1 truncate ${
                  isYou
                    ? theme === 'dark'
                      ? 'text-neon-cyan'
                      : 'text-accent-600'
                    : theme === 'dark'
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}
              >
                {player.username}
                {isYou && (
                  <span className="text-xs opacity-60 ml-1">(You)</span>
                )}
              </p>

              {/* Score */}
              <motion.p
                className={`font-display text-3xl sm:text-4xl font-black ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
                key={score}
                initial={{ scale: 1.5, color: '#00f0ff' }}
                animate={{ scale: 1, color: theme === 'dark' ? '#ffffff' : '#111827' }}
                transition={{ duration: 0.3 }}
              >
                {score}
              </motion.p>

              {/* Progress bar */}
              <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${
                theme === 'dark' ? 'bg-dark-600' : 'bg-accent-100'
              }`}>
                <motion.div
                  className={`h-full rounded-full ${
                    idx === 0
                      ? theme === 'dark'
                        ? 'bg-gradient-to-r from-neon-cyan to-neon-purple'
                        : 'bg-gradient-to-r from-accent-400 to-accent-600'
                      : 'bg-gradient-to-r from-neon-pink to-neon-purple'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>

              {/* VS separator */}
              {idx === 0 && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Win target */}
      <p className={`text-center text-xs mt-3 font-mono ${
        theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
      }`}>
        First to {winScore}
      </p>
    </div>
  );
}
