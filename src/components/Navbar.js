'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import ConnectionStatus from './ConnectionStatus';
import AboutPopup from './AboutPopup';
import DeveloperPopup from './DeveloperPopup';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const { theme } = useTheme();
  const [showAbout, setShowAbout] = useState(false);
  const [showDeveloper, setShowDeveloper] = useState(false);

  const handleAbout = () => {
    setShowDeveloper(false);
    setShowAbout((v) => !v);
  };

  const handleDeveloper = () => {
    setShowAbout(false);
    setShowDeveloper((v) => !v);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b ${
          theme === 'dark'
            ? 'bg-dark-900/80 border-white/5'
            : 'bg-white/80 border-gray-200'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.span
                className={`font-display text-2xl font-bold ${
                  theme === 'dark' ? 'text-neon-cyan neon-text-cyan' : 'text-neon-purple'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                RoPaSc
              </motion.span>
            </Link>

            {/* Nav Links */}
            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={handleAbout}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showAbout
                    ? theme === 'dark'
                      ? 'text-neon-cyan bg-neon-cyan/10'
                      : 'text-neon-purple bg-neon-purple/10'
                    : theme === 'dark'
                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                id="about-nav-btn"
              >
                About
              </button>
              <button
                onClick={handleDeveloper}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showDeveloper
                    ? theme === 'dark'
                      ? 'text-neon-pink bg-neon-pink/10'
                      : 'text-neon-purple bg-neon-purple/10'
                    : theme === 'dark'
                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                id="developer-nav-btn"
              >
                Developer
              </button>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Mobile menu buttons */}
              <div className="flex sm:hidden items-center gap-1">
                <button
                  onClick={handleAbout}
                  className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                    showAbout
                      ? theme === 'dark' ? 'text-neon-cyan' : 'text-neon-purple'
                      : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  About
                </button>
                <button
                  onClick={handleDeveloper}
                  className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                    showDeveloper
                      ? theme === 'dark' ? 'text-neon-pink' : 'text-neon-purple'
                      : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Dev
                </button>
              </div>
              <ConnectionStatus />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Popups */}
      <AboutPopup isOpen={showAbout} onClose={() => setShowAbout(false)} />
      <DeveloperPopup isOpen={showDeveloper} onClose={() => setShowDeveloper(false)} />
    </>
  );
}
