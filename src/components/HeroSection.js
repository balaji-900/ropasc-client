'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playButtonClick } from '@/lib/sounds';

const floatingIcons = [
  { emoji: '🪨', delay: 0, x: -120, y: -80 },
  { emoji: '📄', delay: 0.5, x: 120, y: -60 },
  { emoji: '✂️', delay: 1, x: 0, y: 100 },
];

export default function HeroSection() {
  const { theme } = useTheme();
  const [showOnlineMenu, setShowOnlineMenu] = useState(false);

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-16 ${
        theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'
      } grid-bg`}
      id="hero"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-pink/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating RPS icons */}
      {floatingIcons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl sm:text-6xl pointer-events-none select-none opacity-20"
          style={{ left: `calc(50% + ${icon.x}px)`, top: `calc(50% + ${icon.y}px)` }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            delay: icon.delay,
            ease: 'easeInOut',
          }}
        >
          {icon.emoji}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <h1
            className={`font-display text-7xl sm:text-8xl md:text-9xl font-black tracking-wider mb-2 ${
              theme === 'dark' ? 'text-neon-cyan neon-text-cyan' : 'text-gradient'
            }`}
          >
            RoPaSc
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className={`text-lg sm:text-xl font-light tracking-[0.3em] uppercase mb-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Rock • Paper • Scissors
        </motion.p>

        {/* Tagline */}
        <motion.p
          className={`text-base sm:text-lg mb-12 max-w-lg mx-auto ${
            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Realtime multiplayer battles. Outsmart your opponent.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {/* Play Online — expands to Create/Join */}
          <div className="relative">
            <motion.button
              className="btn-solid min-w-[220px]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,240,255,0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playButtonClick();
                setShowOnlineMenu((v) => !v);
              }}
              id="play-online-btn"
            >
              🌐 Play Online
            </motion.button>

            {/* Dropdown sub-menu */}
            <AnimatePresence>
              {showOnlineMenu && (
                <motion.div
                  className={`absolute left-1/2 -translate-x-1/2 mt-3 w-56 rounded-xl border overflow-hidden shadow-xl z-20 ${
                    theme === 'dark'
                      ? 'bg-dark-700/95 border-white/10 backdrop-blur-xl'
                      : 'bg-white/95 border-gray-200 backdrop-blur-xl'
                  }`}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <Link
                    href="/create-room"
                    className={`flex items-center gap-3 px-4 py-3.5 text-sm font-semibold transition-colors ${
                      theme === 'dark'
                        ? 'text-white hover:bg-neon-cyan/10 hover:text-neon-cyan'
                        : 'text-gray-900 hover:bg-neon-purple/10 hover:text-neon-purple'
                    }`}
                    id="dropdown-create-room"
                  >
                    <span className="text-lg">⚔️</span>
                    Create Room
                  </Link>
                  <div className={`mx-3 border-t ${theme === 'dark' ? 'border-white/5' : 'border-gray-100'}`} />
                  <Link
                    href="/join-room"
                    className={`flex items-center gap-3 px-4 py-3.5 text-sm font-semibold transition-colors ${
                      theme === 'dark'
                        ? 'text-white hover:bg-neon-cyan/10 hover:text-neon-cyan'
                        : 'text-gray-900 hover:bg-neon-purple/10 hover:text-neon-purple'
                    }`}
                    id="dropdown-join-room"
                  >
                    <span className="text-lg">🚀</span>
                    Join Room
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Play with Computer */}
          <Link href="/play-computer">
            <motion.button
              className="btn-neon-purple min-w-[220px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playButtonClick()}
              id="play-computer-btn"
            >
              🤖 Play with Computer
            </motion.button>
          </Link>
        </motion.div>

        {/* Close dropdown on outside click */}
        {showOnlineMenu && (
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowOnlineMenu(false)}
          />
        )}

        {/* Version badge */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-mono ${
              theme === 'dark'
                ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                : 'bg-neon-purple/10 text-neon-purple border border-neon-purple/20'
            }`}
          >
            v0.1 — Beta
          </span>
        </motion.div>
      </div>
    </section>
  );
}
