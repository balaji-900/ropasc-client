'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playMoveSelect } from '@/lib/sounds';

const moves = [
  { id: 'rock', emoji: '🪨', label: 'Rock' },
  { id: 'paper', emoji: '📄', label: 'Paper' },
  { id: 'scissors', emoji: '✂️', label: 'Scissors' },
];

export default function MoveSelector({ onSelect, disabled, selectedMove }) {
  const { theme } = useTheme();

  const handleSelect = (moveId) => {
    if (disabled) return;
    playMoveSelect();
    onSelect(moveId);
  };

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6" id="move-selector">
      {moves.map((move) => {
        const isSelected = selectedMove === move.id;
        return (
          <motion.button
            key={move.id}
            onClick={() => handleSelect(move.id)}
            disabled={disabled}
            className={`relative flex flex-col items-center justify-center w-24 h-28 sm:w-28 sm:h-32 rounded-2xl transition-all duration-300 ${
              disabled && !isSelected
                ? 'opacity-30 cursor-not-allowed'
                : isSelected
                ? theme === 'dark'
                  ? 'bg-neon-cyan/20 border-2 border-neon-cyan shadow-neon-cyan'
                  : 'bg-neon-purple/20 border-2 border-neon-purple shadow-neon-purple'
                : theme === 'dark'
                ? 'glass-card border border-white/10 hover:border-neon-cyan/50 cursor-pointer'
                : 'glass-card border border-gray-200 hover:border-neon-purple/50 cursor-pointer'
            }`}
            whileHover={!disabled ? { scale: 1.1, y: -5 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
            animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
            transition={isSelected ? { repeat: Infinity, duration: 1.5 } : {}}
            id={`move-${move.id}`}
          >
            <span className="text-4xl sm:text-5xl mb-2">{move.emoji}</span>
            <span
              className={`text-xs font-display font-semibold uppercase tracking-wider ${
                isSelected
                  ? theme === 'dark'
                    ? 'text-neon-cyan'
                    : 'text-neon-purple'
                  : theme === 'dark'
                  ? 'text-gray-400'
                  : 'text-gray-500'
              }`}
            >
              {move.label}
            </span>
            {isSelected && (
              <motion.div
                className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  theme === 'dark' ? 'bg-neon-cyan text-dark-900' : 'bg-neon-purple text-white'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
