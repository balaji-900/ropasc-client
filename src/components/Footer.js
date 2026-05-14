'use client';

import { useTheme } from '@/context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`py-8 px-4 border-t ${
        theme === 'dark'
          ? 'bg-dark-900 border-white/5 text-gray-500'
          : 'bg-light-50 border-accent-100 text-gray-400'
      }`}
      id="footer"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()}{' '}
          <span className={`font-display font-bold ${theme === 'dark' ? 'text-neon-cyan' : 'text-accent-600'}`}>
            RoPaSc
          </span>
          . Built by Balaji S.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <a
            href="https://github.com/balaji-900"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${theme === 'dark' ? 'hover:text-neon-cyan' : 'hover:text-accent-600'}`}
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href="https://www.linkedin.com/in/balaji2005"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${theme === 'dark' ? 'hover:text-neon-cyan' : 'hover:text-accent-600'}`}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
