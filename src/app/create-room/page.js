'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useSocket } from '@/context/SocketContext';
import Navbar from '@/components/Navbar';
import WaitingRoom from '@/components/WaitingRoom';
import { toast } from '@/components/Toast';
import { playButtonClick } from '@/lib/sounds';

const winScoreOptions = [5, 10, 20, 30];

export default function CreateRoomPage() {
  const { theme } = useTheme();
  const { socket, isConnected } = useSocket();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [winScore, setWinScore] = useState(5);
  const [roomCode, setRoomCode] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (!socket) return;

    const handleRoomUpdate = (room) => {
      if (room.players.length === 2 && room.code === roomCode) {
        toast('Opponent joined! Starting game...', 'success');
        setTimeout(() => {
          router.push(`/game/${room.code}?username=${encodeURIComponent(username)}`);
        }, 500);
      }
    };

    socket.on('room-update', handleRoomUpdate);
    return () => socket.off('room-update', handleRoomUpdate);
  }, [socket, roomCode, router, username]);

  const handleCreate = () => {
    if (!username.trim()) {
      toast('Please enter a username', 'error');
      return;
    }
    if (!isConnected) {
      toast('Not connected to server', 'error');
      return;
    }

    playButtonClick();
    setIsCreating(true);

    socket.emit('create-room', { username: username.trim(), winScore }, (response) => {
      setIsCreating(false);
      if (response.success) {
        setRoomCode(response.room.code);
        toast(`Room created: ${response.room.code}`, 'success');
      } else {
        toast(response.error || 'Failed to create room', 'error');
      }
    });
  };

  const handleCancel = () => {
    setRoomCode(null);
    router.push('/');
  };

  return (
    <main
      className={`min-h-screen ${
        theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'
      } grid-bg`}
    >
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        {roomCode ? (
          <WaitingRoom
            roomCode={roomCode}
            winScore={winScore}
            onCancel={handleCancel}
          />
        ) : (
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
                Create{' '}
                <span className={theme === 'dark' ? 'text-neon-cyan' : 'text-neon-purple'}>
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
                  id="create-username-input"
                />
              </div>

              {/* Win score selection */}
              <div className="mb-8">
                <label
                  className={`block text-sm font-display font-semibold mb-3 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Winning Score
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {winScoreOptions.map((score) => (
                    <motion.button
                      key={score}
                      onClick={() => {
                        playButtonClick();
                        setWinScore(score);
                      }}
                      className={`py-3 rounded-lg font-display font-bold text-sm transition-all duration-300 ${
                        winScore === score
                          ? theme === 'dark'
                            ? 'bg-neon-cyan text-dark-900 shadow-neon-cyan'
                            : 'bg-neon-purple text-white shadow-neon-purple'
                          : theme === 'dark'
                          ? 'bg-dark-600 text-gray-400 hover:text-white hover:border-neon-cyan/30 border border-transparent'
                          : 'bg-gray-100 text-gray-600 hover:text-gray-900 border border-transparent hover:border-neon-purple/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      id={`win-score-${score}`}
                    >
                      {score}
                    </motion.button>
                  ))}
                </div>
                <p
                  className={`text-xs mt-2 text-center ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                  }`}
                >
                  First to {winScore} wins the match
                </p>
              </div>

              {/* Create button */}
              <motion.button
                onClick={handleCreate}
                disabled={isCreating || !isConnected}
                className={`btn-solid w-full ${
                  isCreating || !isConnected ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                whileHover={!isCreating ? { scale: 1.02 } : {}}
                whileTap={!isCreating ? { scale: 0.98 } : {}}
                id="create-room-submit"
              >
                {isCreating ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      ⚡
                    </motion.span>
                    Creating...
                  </span>
                ) : (
                  '⚔️ Create Room'
                )}
              </motion.button>

              {/* Back link */}
              <button
                onClick={() => router.push('/')}
                className={`w-full mt-4 text-sm text-center transition-colors ${
                  theme === 'dark' ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                ← Back to Home
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
