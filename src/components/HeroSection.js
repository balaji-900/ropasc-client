'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playButtonClick } from '@/lib/sounds';
import { toast } from '@/components/Toast';

const floatingIcons = [
  { emoji: '🪨', delay: 0, x: -120, y: -80 },
  { emoji: '📄', delay: 0.5, x: 120, y: -60 },
  { emoji: '✂️', delay: 1, x: 0, y: 100 },
];

export default function HeroSection() {
  const { theme } = useTheme();
  const [showOnlineMenu, setShowOnlineMenu] = useState(false);

  const handleShareGame = async () => {
    playButtonClick();
    const shareData = {
      title: 'RoPaSc — Rock Paper Scissors',
      text: '🎮 Challenge me to a Rock Paper Scissors battle on RoPaSc!',
      url: window.location.origin,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        toast('Link copied to clipboard!', 'success');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        toast('Link copied to clipboard!', 'success');
      }
    }
  };

  return (
    <section
      className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-16 ${
        theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'
      } grid-bg`}
      id="hero"
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse ${
          theme === 'dark' ? 'bg-neon-cyan/10' : 'bg-accent-400/10'
        }`} />
        <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse ${
          theme === 'dark' ? 'bg-neon-purple/10' : 'bg-accent-300/15'
        }`} style={{ animationDelay: '1s' }} />
        <div className={`absolute top-1/2 left-1/2 w-64 h-64 rounded-full blur-[80px] animate-pulse ${
          theme === 'dark' ? 'bg-neon-pink/5' : 'bg-accent-200/20'
        }`} style={{ animationDelay: '2s' }} />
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
            theme === 'dark' ? 'text-gray-400' : 'text-accent-700/60'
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
              whileHover={{ scale: 1.05, boxShadow: theme === 'dark' ? '0 0 30px rgba(0,240,255,0.4)' : '0 8px 30px rgba(46,155,255,0.35)' }}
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
                      : 'bg-white/95 border-accent-200 backdrop-blur-xl shadow-accent-soft'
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
                        : 'text-gray-900 hover:bg-accent-50 hover:text-accent-600'
                    }`}
                    id="dropdown-create-room"
                  >
                    <span className="text-lg">⚔️</span>
                    Create Room
                  </Link>
                  <div className={`mx-3 border-t ${theme === 'dark' ? 'border-white/5' : 'border-accent-100'}`} />
                  <Link
                    href="/join-room"
                    className={`flex items-center gap-3 px-4 py-3.5 text-sm font-semibold transition-colors ${
                      theme === 'dark'
                        ? 'text-white hover:bg-neon-cyan/10 hover:text-neon-cyan'
                        : 'text-gray-900 hover:bg-accent-50 hover:text-accent-600'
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

        {/* Share Game Button */}
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.button
            onClick={handleShareGame}
            className={`flex items-center gap-2 mx-auto px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              theme === 'dark'
                ? 'text-gray-400 border border-white/10 hover:text-neon-cyan hover:border-neon-cyan/30 hover:bg-neon-cyan/5'
                : 'text-gray-500 border border-accent-200 hover:text-accent-600 hover:border-accent-400 hover:bg-accent-50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="share-game-btn"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share with Friends
          </motion.button>
        </motion.div>

        {/* Close dropdown on outside click */}
        {showOnlineMenu && (
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowOnlineMenu(false)}
          />
        )}


      </div>
    </section>
  );
}
