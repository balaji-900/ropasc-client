'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const features = [
  { icon: '⚡', title: 'Realtime', desc: 'Instant move synchronization via WebSocket' },
  { icon: '🎯', title: 'Custom Scores', desc: 'Set your winning target — first to 5, 10, 20, or 30' },
  { icon: '🔒', title: 'Private Rooms', desc: 'Play with friends using unique room codes' },
  { icon: '📱', title: 'Responsive', desc: 'Play seamlessly on any device' },
];

export default function AboutSection() {
  const { theme } = useTheme();

  return (
    <section
      className={`py-24 px-4 ${theme === 'dark' ? 'bg-dark-800' : 'bg-light-100'}`}
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className={`font-display text-4xl sm:text-5xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            About{' '}
            <span className={theme === 'dark' ? 'text-neon-cyan' : 'text-neon-purple'}>
              RoPaSc
            </span>
          </h2>
          <p
            className={`text-lg max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            A realtime multiplayer Rock Paper Scissors game designed for fast online gameplay
            with customizable winning score settings.
          </p>
          <div className="mt-4">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-mono ${
                theme === 'dark'
                  ? 'bg-neon-purple/10 text-neon-purple border border-neon-purple/20'
                  : 'bg-neon-purple/10 text-neon-purple border border-neon-purple/20'
              }`}
            >
              Version 0.1
            </span>
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`glass-card rounded-xl p-6 text-center group hover:scale-105 transition-transform duration-300 ${
                theme === 'dark' ? 'hover:border-neon-cyan/30' : 'hover:border-neon-purple/30'
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3
                className={`font-display font-bold text-lg mb-2 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
              >
                {feature.title}
              </h3>
              <p
                className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
