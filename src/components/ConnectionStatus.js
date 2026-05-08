'use client';

import { useSocket } from '@/context/SocketContext';
import { motion } from 'framer-motion';

export default function ConnectionStatus() {
  const { isConnected } = useSocket();

  return (
    <motion.div
      className="flex items-center gap-2 text-xs font-mono"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      id="connection-status"
    >
      <motion.div
        className={`w-2.5 h-2.5 rounded-full ${
          isConnected ? 'bg-neon-green shadow-neon-green' : 'bg-red-500'
        }`}
        animate={isConnected ? { scale: [1, 1.3, 1] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
      />
      <span className={isConnected ? 'text-neon-green' : 'text-red-400'}>
        {isConnected ? 'Connected' : 'Disconnected'}
      </span>
    </motion.div>
  );
}
