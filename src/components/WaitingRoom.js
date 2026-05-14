'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { playCopySuccess } from '@/lib/sounds';
import { toast } from '@/components/Toast';

export default function WaitingRoom({ roomCode, winScore, onCancel }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      playCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = roomCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      playCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareRoom = async () => {
    const joinUrl = `${window.location.origin}/join-room`;
    const shareText = `🎮 Join my RoPaSc game!\nRoom Code: ${roomCode}\nFirst to ${winScore} wins!`;
    const shareData = {
      title: 'Join my RoPaSc game!',
      text: shareText,
      url: joinUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } else {
        await navigator.clipboard.writeText(`${shareText}\n${joinUrl}`);
        setShared(true);
        toast('Invite link copied!', 'success');
        setTimeout(() => setShared(false), 2000);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        await navigator.clipboard.writeText(`${shareText}\n${joinUrl}`);
        setShared(true);
        toast('Invite link copied!', 'success');
        setTimeout(() => setShared(false), 2000);
      }
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      id="waiting-room"
    >
      <div className={`glass-card rounded-2xl p-8 sm:p-12 text-center max-w-md w-full`}>
        {/* Animated waiting indicator */}
        <div className="mb-8">
          <motion.div
            className="flex items-center justify-center gap-3 mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-4xl">⏳</span>
          </motion.div>
          <h2
            className={`font-display text-2xl font-bold mb-2 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
          >
            Waiting for Opponent
          </h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Share the room code with your friend
          </p>
        </div>

        {/* Room code display */}
        <div className="mb-6">
          <p
            className={`text-xs uppercase tracking-widest mb-2 font-display ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
            }`}
          >
            Room Code
          </p>
          <motion.div
            className={`font-display text-4xl sm:text-5xl font-black tracking-[0.4em] py-4 px-6 rounded-xl ${
              theme === 'dark'
                ? 'bg-dark-600 text-neon-cyan border border-neon-cyan/20'
                : 'bg-accent-50 text-accent-600 border border-accent-200'
            }`}
            animate={{ boxShadow: theme === 'dark'
              ? ['0 0 0px rgba(0,240,255,0)', '0 0 20px rgba(0,240,255,0.2)', '0 0 0px rgba(0,240,255,0)']
              : ['0 0 0px rgba(46,155,255,0)', '0 0 20px rgba(46,155,255,0.15)', '0 0 0px rgba(46,155,255,0)']
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            {roomCode}
          </motion.div>
        </div>

        {/* Copy button */}
        <motion.button
          onClick={handleCopy}
          className={`w-full py-3 rounded-lg font-display font-semibold text-sm uppercase tracking-widest transition-all duration-300 mb-3 ${
            copied
              ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
              : theme === 'dark'
              ? 'bg-dark-600 text-white border border-white/10 hover:border-neon-cyan/30'
              : 'bg-accent-50 text-accent-700 border border-accent-200 hover:border-accent-400'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          id="copy-room-code-btn"
        >
          {copied ? '✓ Copied!' : '📋 Copy Room Code'}
        </motion.button>

        {/* Share button */}
        <motion.button
          onClick={handleShareRoom}
          className={`w-full py-3 rounded-lg font-display font-semibold text-sm uppercase tracking-widest transition-all duration-300 mb-4 flex items-center justify-center gap-2 ${
            shared
              ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
              : theme === 'dark'
              ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 hover:bg-neon-cyan/20 hover:border-neon-cyan/40'
              : 'bg-accent-500 text-white border border-accent-500 hover:bg-accent-600'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          id="share-room-code-btn"
        >
          {shared ? (
            '✓ Shared!'
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share Invite
            </>
          )}
        </motion.button>

        {/* Win score badge */}
        <div className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          First to{' '}
          <span className={`font-bold ${theme === 'dark' ? 'text-neon-purple' : 'text-accent-600'}`}>
            {winScore}
          </span>{' '}
          wins
        </div>

        {/* Loading dots */}
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${
                theme === 'dark' ? 'bg-neon-cyan' : 'bg-accent-500'
              }`}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
            />
          ))}
        </div>

        {/* Cancel */}
        <button
          onClick={onCancel}
          className={`text-sm transition-colors ${
            theme === 'dark' ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
          }`}
          id="cancel-waiting-btn"
        >
          Cancel
        </button>
      </div>
    </motion.div>
  );
}
