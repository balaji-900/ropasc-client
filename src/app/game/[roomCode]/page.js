'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useSocket } from '@/context/SocketContext';
import Navbar from '@/components/Navbar';
import GameArena from '@/components/GameArena';
import MoveSelector from '@/components/MoveSelector';
import CountdownTimer from '@/components/CountdownTimer';
import Scoreboard from '@/components/Scoreboard';
import WinnerPopup from '@/components/WinnerPopup';
import { toast } from '@/components/Toast';
import { playRoundWin, playRoundLose, playRoundDraw } from '@/lib/sounds';

export default function GamePage({ params }) {
  const { theme } = useTheme();
  const { socket, isConnected } = useSocket();
  const router = useRouter();
  const searchParams = useSearchParams();
  const username = searchParams.get('username') || 'Player';

  const { roomCode } = params;

  // Game state
  const [room, setRoom] = useState(null);
  const [phase, setPhase] = useState('waiting'); // waiting | countdown | choosing | revealing | result | matchEnd
  const [selectedMove, setSelectedMove] = useState(null);
  const [opponentMoved, setOpponentMoved] = useState(false);
  const [roundResult, setRoundResult] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const timerRef = useRef(null);
  const autoAdvanceRef = useRef(null);
  const revealTimeoutRef = useRef(null);

  // Start round timer
  const startTimer = useCallback(() => {
    setTimeLeft(15);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  // Auto-forfeit when timer runs out
  useEffect(() => {
    if (timeLeft === 0 && phase === 'choosing' && !selectedMove && socket) {
      toast('Time\'s up! Move forfeited.', 'warning');
      // Send a random move
      const moves = ['rock', 'paper', 'scissors'];
      const randomMove = moves[Math.floor(Math.random() * moves.length)];
      setSelectedMove(randomMove);
      socket.emit('make-move', { roomCode, move: randomMove });
    }
  }, [timeLeft, phase, selectedMove, socket, roomCode]);

  // Fetch room state on mount (handles page navigation where room-update was missed)
  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit('get-room', { roomCode }, (response) => {
      if (response.success) {
        console.log('[game] Got room data:', response.room);
        setRoom(response.room);
        if (response.room.players.length === 2 && response.room.status !== 'matchEnd') {
          setPhase('countdown');
        }
      } else {
        console.error('[game] Failed to get room:', response.error);
        toast(response.error || 'Room not found', 'error');
      }
    });
  }, [socket, isConnected, roomCode]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    const handleRoomUpdate = (roomData) => {
      setRoom(roomData);
      if (roomData.status === 'ready' && roomData.players.length === 2) {
        setPhase('countdown');
      }
    };

    const handleGameStarted = (roomData) => {
      setRoom(roomData);
      setPhase('countdown');
    };

    const handleOpponentMoved = () => {
      setOpponentMoved(true);
    };

    const handleRoundResult = (result) => {
      if (timerRef.current) clearInterval(timerRef.current);
      setRoundResult(result);
      setPhase('revealing');

      // Play sound based on result (cancel any previous reveal timeout)
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = setTimeout(() => {
        // Don't overwrite matchEnd phase
        setPhase((currentPhase) => {
          if (currentPhase === 'matchEnd') return currentPhase;
          if (result.result === 'draw') {
            playRoundDraw();
          } else if (result.winnerId === socket.id) {
            playRoundWin();
          } else {
            playRoundLose();
          }
          return 'result';
        });
      }, 1000);

      // Auto-advance to next round after delay (only if match hasn't ended)
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = setTimeout(() => {
        setPhase((currentPhase) => {
          if (currentPhase === 'matchEnd') return currentPhase; // Don't advance if match ended
          setRoom((prev) => (prev ? { ...prev, scores: result.scores } : prev));
          setSelectedMove(null);
          setOpponentMoved(false);
          setRoundResult(null);
          return 'countdown';
        });
      }, 3000);
    };

    const handleMatchEnd = (result) => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current); // Cancel auto-advance
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current); // Cancel reveal timeout
      setMatchResult(result);
      setPhase('matchEnd');
    };

    const handlePlayAgainAccepted = () => {
      setMatchResult(null);
      setSelectedMove(null);
      setOpponentMoved(false);
      setRoundResult(null);
      setPhase('countdown');
    };

    const handleOpponentDisconnected = (data) => {
      toast(data.message || 'Opponent disconnected', 'error');
      if (timerRef.current) clearInterval(timerRef.current);
      setPhase('waiting');
      if (data.room) setRoom(data.room);
    };

    const handleRoomError = (data) => {
      toast(data.message || 'Room error', 'error');
    };

    socket.on('room-update', handleRoomUpdate);
    socket.on('game-started', handleGameStarted);
    socket.on('opponent-moved', handleOpponentMoved);
    socket.on('round-result', handleRoundResult);
    socket.on('match-end', handleMatchEnd);
    socket.on('play-again-accepted', handlePlayAgainAccepted);
    socket.on('opponent-disconnected', handleOpponentDisconnected);
    socket.on('room-error', handleRoomError);

    return () => {
      socket.off('room-update', handleRoomUpdate);
      socket.off('game-started', handleGameStarted);
      socket.off('opponent-moved', handleOpponentMoved);
      socket.off('round-result', handleRoundResult);
      socket.off('match-end', handleMatchEnd);
      socket.off('play-again-accepted', handlePlayAgainAccepted);
      socket.off('opponent-disconnected', handleOpponentDisconnected);
      socket.off('room-error', handleRoomError);
    };
  }, [socket, roomCode]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      if (revealTimeoutRef.current) clearTimeout(revealTimeoutRef.current);
    };
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setPhase('choosing');
    startTimer();
  }, [startTimer]);

  const handleMoveSelect = (move) => {
    if (phase !== 'choosing' || selectedMove) return;
    setSelectedMove(move);
    socket.emit('make-move', { roomCode, move });
  };

  const handlePlayAgain = () => {
    socket.emit('play-again', { roomCode });
  };

  const handleLeave = () => {
    router.push('/');
  };

  // Determine if waiting for second player
  const isWaitingForPlayer = !room || room.players?.length < 2;

  return (
    <main
      className={`min-h-screen ${
        theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'
      } grid-bg`}
    >
      <Navbar />

      <div className="pt-20 pb-12 px-4">
        {isWaitingForPlayer ? (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="text-5xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ⏳
            </motion.div>
            <h2
              className={`font-display text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Waiting for opponent...
            </h2>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Room: <span className="font-display font-bold">{roomCode}</span>
            </p>
          </motion.div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Room info */}
            <div className="text-center">
              <p className={`text-xs font-mono ${
                theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
              }`}>
                Room: {roomCode} • Round {room?.roundNum || 1}
              </p>
            </div>

            {/* Scoreboard */}
            <Scoreboard
              players={room?.players}
              scores={room?.scores || {}}
              winScore={room?.winScore || 5}
              currentPlayerId={socket?.id}
            />

            {/* Game Arena */}
            <GameArena
              players={room?.players}
              currentPlayerId={socket?.id}
              roundResult={roundResult}
              opponentMoved={opponentMoved}
              selectedMove={selectedMove}
              timeLeft={timeLeft}
              phase={phase}
            />

            {/* Move Selector */}
            {(phase === 'choosing' || phase === 'result') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <MoveSelector
                  onSelect={handleMoveSelect}
                  disabled={phase !== 'choosing' || !!selectedMove}
                  selectedMove={selectedMove}
                />
                {selectedMove && phase === 'choosing' && (
                  <motion.p
                    className={`text-center text-sm mt-4 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {opponentMoved
                      ? 'Both players ready! Revealing...'
                      : 'Waiting for opponent...'}
                  </motion.p>
                )}
              </motion.div>
            )}

            {/* Phase messages */}
            {phase === 'waiting' && !isWaitingForPlayer && (
              <p className={`text-center font-display ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Waiting for game to start...
              </p>
            )}
          </div>
        )}
      </div>

      {/* Countdown Overlay */}
      <CountdownTimer
        isActive={phase === 'countdown'}
        onComplete={handleCountdownComplete}
      />

      {/* Winner Popup */}
      {phase === 'matchEnd' && matchResult && (
        <WinnerPopup
          winnerName={matchResult.winnerName}
          isWinner={matchResult.winnerId === socket?.id}
          scores={matchResult.scores}
          players={room?.players}
          onPlayAgain={handlePlayAgain}
          onLeave={handleLeave}
        />
      )}
    </main>
  );
}
