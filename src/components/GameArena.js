'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const moveEmojis = {
  rock: '🪨',
  paper: '📄',
  scissors: '✂️',
};

export default function GameArena({
  players,
  currentPlayerId,
  roundResult,
  opponentMoved,
  selectedMove,
  timeLeft,
  phase, // 'choosing' | 'revealing' | 'result'
}) {
  const { theme } = useTheme();

  if (!players || players.length < 2) return null;

  const you = players.find((p) => p.id === currentPlayerId);
  const opponent = players.find((p) => p.id !== currentPlayerId);

  const yourMove = roundResult?.moves?.[currentPlayerId];
  const opponentMove = roundResult?.moves?.[opponent?.id];

  const isRevealPhase = phase === 'revealing' || phase === 'result';

  return (
    <div className="w-full max-w-2xl mx-auto px-4" id="game-arena">
      {/* Timer bar */}
      {phase === 'choosing' && (
        <div className="mb-6">
          <div className={`h-2 rounded-full overflow-hidden ${
            theme === 'dark' ? 'bg-dark-600' : 'bg-gray-200'
          }`}>
            <motion.div
              className={`h-full rounded-full ${
                timeLeft > 5
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-green'
                  : 'bg-gradient-to-r from-neon-pink to-red-500'
              }`}
              initial={{ width: '100%' }}
              animate={{ width: `${(timeLeft / 15) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className={`text-center text-sm font-mono mt-1 ${
            timeLeft > 5
              ? theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              : 'text-red-400'
          }`}>
            {timeLeft}s remaining
          </p>
        </div>
      )}

      {/* Battle arena */}
      <div className="flex items-center justify-between gap-4">
        {/* Your side */}
        <div className="flex-1 text-center">
          <p className={`text-sm font-semibold mb-3 ${
            theme === 'dark' ? 'text-neon-cyan' : 'text-neon-purple'
          }`}>
            {you?.username || 'You'}
          </p>
          <motion.div
            className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-2xl flex items-center justify-center text-5xl sm:text-6xl ${
              theme === 'dark'
                ? 'bg-dark-600 border border-neon-cyan/20'
                : 'bg-light-200 border border-neon-purple/20'
            }`}
            animate={isRevealPhase ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {isRevealPhase && yourMove ? (
                <motion.span
                  key="revealed"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {moveEmojis[yourMove]}
                </motion.span>
              ) : selectedMove ? (
                <motion.span
                  key="selected"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  {moveEmojis[selectedMove]}
                </motion.span>
              ) : (
                <motion.span
                  key="waiting"
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  ❓
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* VS */}
        <div className="flex flex-col items-center">
          <motion.div
            className={`font-display text-2xl sm:text-3xl font-black ${
              theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
            }`}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            VS
          </motion.div>
          {phase === 'result' && roundResult && (
            <motion.div
              className={`mt-2 px-3 py-1 rounded-full text-xs font-display font-bold ${
                roundResult.result === 'draw'
                  ? 'bg-neon-yellow/20 text-neon-yellow'
                  : roundResult.winnerId === currentPlayerId
                  ? 'bg-neon-green/20 text-neon-green'
                  : 'bg-red-500/20 text-red-400'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              {roundResult.result === 'draw'
                ? 'DRAW'
                : roundResult.winnerId === currentPlayerId
                ? 'WIN!'
                : 'LOSE'}
            </motion.div>
          )}
        </div>

        {/* Opponent side */}
        <div className="flex-1 text-center">
          <p className={`text-sm font-semibold mb-3 ${
            theme === 'dark' ? 'text-neon-pink' : 'text-neon-pink'
          }`}>
            {opponent?.username || 'Opponent'}
          </p>
          <motion.div
            className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-2xl flex items-center justify-center text-5xl sm:text-6xl ${
              theme === 'dark'
                ? 'bg-dark-600 border border-neon-pink/20'
                : 'bg-light-200 border border-neon-pink/20'
            }`}
            animate={isRevealPhase ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {isRevealPhase && opponentMove ? (
                <motion.span
                  key="revealed"
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {moveEmojis[opponentMove]}
                </motion.span>
              ) : opponentMoved ? (
                <motion.span
                  key="locked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-3xl"
                >
                  🔒
                </motion.span>
              ) : (
                <motion.span
                  key="waiting"
                  className="text-3xl"
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  ❓
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
