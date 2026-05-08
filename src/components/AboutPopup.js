'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const features = [
  { icon: '⚡', title: 'Realtime', desc: 'Instant move sync via WebSocket' },
  { icon: '🎯', title: 'Custom Scores', desc: 'First to 5, 10, 20, or 30' },
  { icon: '🔒', title: 'Private Rooms', desc: 'Unique room codes for friends' },
  { icon: '🤖', title: 'Play vs AI', desc: 'Practice against computer' },
  { icon: '📱', title: 'Responsive', desc: 'Play on any device' },
  { icon: '🎨', title: 'Themes', desc: 'Dark & light mode support' },
];

export default function AboutPopup({ isOpen, onClose }) {
  const { theme } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Popup */}
          <motion.div
            className="fixed z-[70] top-16 right-4 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-20 w-[calc(100%-2rem)] sm:w-[420px]"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            id="about-popup"
          >
            <div
              className={`rounded-2xl border shadow-2xl overflow-hidden ${
                theme === 'dark'
                  ? 'bg-dark-800/95 border-white/10 backdrop-blur-xl'
                  : 'bg-white/95 border-gray-200 backdrop-blur-xl'
              }`}
            >
              {/* Top gradient bar */}
              <div className="h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h3
                      className={`font-display text-xl font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      About{' '}
                      <span className={theme === 'dark' ? 'text-neon-cyan' : 'text-neon-purple'}>
                        RoPaSc
                      </span>
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                        theme === 'dark'
                          ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                          : 'bg-neon-purple/10 text-neon-purple border border-neon-purple/20'
                      }`}
                    >
                      v0.1
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors ${
                      theme === 'dark'
                        ? 'text-gray-500 hover:text-white hover:bg-white/10'
                        : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    id="close-about-popup"
                  >
                    ✕
                  </button>
                </div>

                {/* Description */}
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  A realtime multiplayer Rock Paper Scissors game designed for fast
                  online gameplay with customizable winning score settings.
                </p>

                {/* Features grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {features.map((f) => (
                    <div
                      key={f.title}
                      className={`flex items-center gap-2.5 p-2.5 rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'bg-dark-700/50 hover:bg-dark-600/50'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-lg shrink-0">{f.icon}</span>
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            theme === 'dark' ? 'text-white' : 'text-gray-900'
                          }`}
                        >
                          {f.title}
                        </p>
                        <p
                          className={`text-[10px] ${
                            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                          }`}
                        >
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
