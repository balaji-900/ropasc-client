/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: '#00f0ff',
          purple: '#b829dd',
          pink: '#ff2d75',
          green: '#39ff14',
          yellow: '#f5f534',
        },
        // Light mode primary accent — beautiful sky blue palette
        accent: {
          50: '#eef8ff',
          100: '#d9eeff',
          200: '#bbe2ff',
          300: '#8cd1ff',
          400: '#56b8ff',
          500: '#2e9bff',
          600: '#1a7ff5',
          700: '#1366e1',
          800: '#1652b6',
          900: '#18468f',
        },
        dark: {
          900: '#050510',
          800: '#0a0a1a',
          700: '#12122a',
          600: '#1a1a3e',
          500: '#252550',
        },
        light: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#baddff',
          300: '#8cc7ff',
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 5px #00f0ff, 0 0 20px rgba(0,240,255,0.3), 0 0 40px rgba(0,240,255,0.1)',
        'neon-purple': '0 0 5px #b829dd, 0 0 20px rgba(184,41,221,0.3), 0 0 40px rgba(184,41,221,0.1)',
        'neon-pink': '0 0 5px #ff2d75, 0 0 20px rgba(255,45,117,0.3), 0 0 40px rgba(255,45,117,0.1)',
        'neon-green': '0 0 5px #39ff14, 0 0 20px rgba(57,255,20,0.3), 0 0 40px rgba(57,255,20,0.1)',
        'accent-glow': '0 0 5px #2e9bff, 0 0 20px rgba(46,155,255,0.3), 0 0 40px rgba(46,155,255,0.1)',
        'accent-soft': '0 4px 20px rgba(46,155,255,0.15), 0 0 40px rgba(46,155,255,0.05)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px #00f0ff, 0 0 20px rgba(0,240,255,0.3)' },
          '50%': { boxShadow: '0 0 10px #00f0ff, 0 0 40px rgba(0,240,255,0.5), 0 0 60px rgba(0,240,255,0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        'slide-up': 'slide-up 0.6s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        shimmer: 'shimmer 2s linear infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
