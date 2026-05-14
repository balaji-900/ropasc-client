'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useSocket } from '@/context/SocketContext';
import Navbar from '@/components/Navbar';
import { toast } from '@/components/Toast';
import { playButtonClick } from '@/lib/sounds';

export default function JoinRoomPage() {
  const { theme } = useTheme();
  const { socket, isConnected } = useSocket();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = () => {
    if (!username.trim()) {
      toast('Please enter a username', 'error');
      return;
    }
    if (!roomCode.trim()) {
      toast('Please enter a room code', 'error');
      return;
    }
    if (!isConnected) {
      toast('Not connected to server', 'error');
      return;
    }

    playButtonClick();
    setIsJoining(true);

    socket.emit(
      'join-room',
      { username: username.trim(), roomCode: roomCode.trim() },
      (response) => {
        setIsJoining(false);
        if (response.success) {
          toast('Joined room! Starting game...', 'success');
          setTimeout(() => {
            router.push(
              `/game/${response.room.code}?username=${encodeURIComponent(username.trim())}`
            );
          }, 300);
        } else {
          toast(response.error || 'Failed to join room', 'error');
        }
      }
    );
  };

  return (
    <main
      className={`min-h-screen ${
        theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'
      } grid-bg`}
    >
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass-card rounded-2xl p-8">
            {/* Header */}
            <h1
              className={`font-display text-3xl font-bold text-center mb-8 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Join{' '}
              <span className={theme === 'dark' ? 'text-neon-cyan' : 'text-accent-600'}>
                Room
              </span>
            </h1>

            {/* Username input */}
            <div className="mb-6">
              <label
                className={`block text-sm font-display font-semibold mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Your Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                maxLength={20}
                className="input-neon"
                id="join-username-input"
              />
            </div>

            {/* Room code input */}
            <div className="mb-8">
              <label
                className={`block text-sm font-display font-semibold mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Room Code
              </label>
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="Enter 6-character code"
                maxLength={6}
                className="input-neon font-display text-center text-2xl tracking-[0.3em] uppercase"
                id="join-room-code-input"
              />
            </div>

            {/* Join button */}
            <motion.button
              onClick={handleJoin}
              disabled={isJoining || !isConnected}
              className={`btn-solid w-full ${
                isJoining || !isConnected ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              whileHover={!isJoining ? { scale: 1.02 } : {}}
              whileTap={!isJoining ? { scale: 0.98 } : {}}
              id="join-room-submit"
            >
              {isJoining ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    🚀
                  </motion.span>
                  Joining...
                </span>
              ) : (
                '🚀 Join Room'
              )}
            </motion.button>

            {/* Back link */}
            <button
              onClick={() => router.push('/')}
              className={`w-full mt-4 text-sm text-center transition-colors ${
                theme === 'dark'
                  ? 'text-gray-500 hover:text-gray-300'
                  : 'text-gray-400 hover:text-accent-600'
              }`}
            >
              ← Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
