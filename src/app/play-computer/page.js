'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import MoveSelector from '@/components/MoveSelector';
import { toast } from '@/components/Toast';
import {
  playCountdownTick,
  playCountdownGo,
  playRoundWin,
  playRoundLose,
  playRoundDraw,
  playMatchWin,
  playMatchLose,
  playButtonClick,
} from '@/lib/sounds';

const moveEmojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
const winScoreOptions = [5, 10, 20, 30];

function determineWinner(move1, move2) {
  if (move1 === move2) return 'draw';
  const wins = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
  return wins[move1] === move2 ? 'player' : 'computer';
}

function getComputerMove() {
  const moves = ['rock', 'paper', 'scissors'];
  return moves[Math.floor(Math.random() * moves.length)];
}

// Countdown overlay component (inline, no socket dependency)
function Countdown({ onComplete }) {
  const { theme } = useTheme();
  const [count, setCount] = useState(3);
  const [showGo, setShowGo] = useState(false);

  useEffect(() => {
    if (count > 0) {
      playCountdownTick();
      const timer = setTimeout(() => setCount((c) => c - 1), 800);
      return () => clearTimeout(timer);
    }
    if (count === 0 && !showGo) {
      playCountdownGo();
      setShowGo(true);
      setTimeout(onComplete, 500);
    }
  }, [count, showGo, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        {count > 0 ? (
          <motion.div
            key={count}
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`font-display text-[120px] sm:text-[180px] font-black ${
              theme === 'dark' ? 'text-neon-cyan neon-text-cyan' : 'text-accent-500 light-text-glow'
            }`}
          >
            {count}
          </motion.div>
        ) : (
          <motion.div
            key="go"
            initial={{ scale: 3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-display text-[80px] sm:text-[120px] font-black text-neon-green"
          >
            GO!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Confetti for win
function Confetti() {
  const colors = ['#00f0ff', '#b829dd', '#ff2d75', '#39ff14', '#f5f534'];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 2 + Math.random() * 2,
    size: 4 + Math.random() * 6,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{ backgroundColor: p.color, width: p.size, height: p.size, left: `${p.left}%`, top: -10 }}
          animate={{ y: [0, typeof window !== 'undefined' ? window.innerHeight : 800], x: [0, (Math.random() - 0.5) * 150], rotate: [0, 720], opacity: [1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export default function PlayComputerPage() {
  const { theme } = useTheme();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [winScore, setWinScore] = useState(5);
  const [gameStarted, setGameStarted] = useState(false);

  // Game state
  const [phase, setPhase] = useState('setup'); // setup | countdown | choosing | revealing | result | matchEnd
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [round, setRound] = useState(1);
  const [selectedMove, setSelectedMove] = useState(null);
  const [computerMove, setComputerMove] = useState(null);
  const [roundResult, setRoundResult] = useState(null); // 'player' | 'computer' | 'draw'
  const [matchWinner, setMatchWinner] = useState(null); // 'player' | 'computer'
  const [timeLeft, setTimeLeft] = useState(15);
  const timerRef = useRef(null);

  // Timer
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

  // Auto-forfeit
  useEffect(() => {
    if (timeLeft === 0 && phase === 'choosing' && !selectedMove) {
      toast("Time's up! Random move played.", 'warning');
      const moves = ['rock', 'paper', 'scissors'];
      handleMoveSelect(moves[Math.floor(Math.random() * moves.length)]);
    }
  }, [timeLeft, phase, selectedMove]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleStartGame = () => {
    if (!username.trim()) {
      toast('Please enter a username', 'error');
      return;
    }
    playButtonClick();
    setGameStarted(true);
    setPhase('countdown');
  };

  const handleCountdownComplete = useCallback(() => {
    setPhase('choosing');
    startTimer();
  }, [startTimer]);

  const handleMoveSelect = (move) => {
    if (phase !== 'choosing' || selectedMove) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const cpuMove = getComputerMove();
    setSelectedMove(move);
    setComputerMove(cpuMove);
    setPhase('revealing');

    // Reveal after 1s
    setTimeout(() => {
      const result = determineWinner(move, cpuMove);
      setRoundResult(result);
      setPhase('result');

      let newPlayerScore = playerScore;
      let newComputerScore = computerScore;

      if (result === 'player') {
        newPlayerScore = playerScore + 1;
        setPlayerScore(newPlayerScore);
        playRoundWin();
      } else if (result === 'computer') {
        newComputerScore = computerScore + 1;
        setComputerScore(newComputerScore);
        playRoundLose();
      } else {
        playRoundDraw();
      }

      // Check match end
      if (newPlayerScore >= winScore) {
        setTimeout(() => {
          setMatchWinner('player');
          setPhase('matchEnd');
          playMatchWin();
        }, 1500);
      } else if (newComputerScore >= winScore) {
        setTimeout(() => {
          setMatchWinner('computer');
          setPhase('matchEnd');
          playMatchLose();
        }, 1500);
      } else {
        // Next round
        setTimeout(() => {
          setSelectedMove(null);
          setComputerMove(null);
          setRoundResult(null);
          setRound((r) => r + 1);
          setPhase('countdown');
        }, 2500);
      }
    }, 1200);
  };

  const handlePlayAgain = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setRound(1);
    setSelectedMove(null);
    setComputerMove(null);
    setRoundResult(null);
    setMatchWinner(null);
    setPhase('countdown');
  };

  const isRevealed = phase === 'result' || (phase === 'revealing' && computerMove);

  return (
    <main className={`min-h-screen ${theme === 'dark' ? 'bg-dark-900' : 'bg-light-50'} grid-bg`}>
      <Navbar />

      <div className="pt-20 pb-12 px-4">
        {/* Setup Screen */}
        {phase === 'setup' && (
          <motion.div
            className="max-w-md mx-auto mt-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="glass-card rounded-2xl p-8">
              <div className="text-center mb-6">
                <span className="text-5xl mb-3 block">🤖</span>
                <h1 className={`font-display text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Play vs{' '}
                  <span className={theme === 'dark' ? 'text-neon-purple' : 'text-accent-600'}>Computer</span>
                </h1>
              </div>

              <div className="mb-6">
                <label className={`block text-sm font-display font-semibold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Your Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={20}
                  className="input-neon"
                  id="computer-username-input"
                />
              </div>

              <div className="mb-8">
                <label className={`block text-sm font-display font-semibold mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Winning Score
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {winScoreOptions.map((score) => (
                    <motion.button
                      key={score}
                      onClick={() => { playButtonClick(); setWinScore(score); }}
                      className={`py-3 rounded-lg font-display font-bold text-sm transition-all duration-300 ${
                        winScore === score
                          ? theme === 'dark'
                            ? 'bg-neon-purple text-white shadow-neon-purple'
                            : 'bg-accent-500 text-white shadow-accent-glow'
                          : theme === 'dark'
                          ? 'bg-dark-600 text-gray-400 hover:text-white border border-transparent'
                          : 'bg-accent-50 text-gray-600 border border-transparent hover:border-accent-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {score}
                    </motion.button>
                  ))}
                </div>
                <p className={`text-xs mt-2 text-center ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                  First to {winScore} wins
                </p>
              </div>

              <motion.button
                onClick={handleStartGame}
                className="btn-solid w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="start-computer-game"
              >
                🎮 Start Game
              </motion.button>

              <button
                onClick={() => router.push('/')}
                className={`w-full mt-4 text-sm text-center transition-colors ${theme === 'dark' ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-accent-600'}`}
              >
                ← Back to Home
              </button>
            </div>
          </motion.div>
        )}

        {/* Game UI */}
        {gameStarted && phase !== 'setup' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Round info */}
            <div className="text-center">
              <p className={`text-xs font-mono ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>
                vs Computer • Round {round}
              </p>
            </div>

            {/* Scoreboard */}
            <div className="glass-card rounded-xl p-4 sm:p-6 w-full max-w-lg mx-auto">
              <div className="flex items-center justify-between gap-4">
                {/* Player */}
                <div className="flex-1 text-center">
                  <p className={`text-sm font-semibold mb-1 ${theme === 'dark' ? 'text-neon-cyan' : 'text-accent-600'}`}>
                    {username || 'You'}
                  </p>
                  <motion.p
                    className={`font-display text-3xl sm:text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                    key={playerScore}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                  >
                    {playerScore}
                  </motion.p>
                  <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-dark-600' : 'bg-accent-100'}`}>
                    <motion.div
                      className={`h-full rounded-full ${theme === 'dark' ? 'bg-gradient-to-r from-neon-cyan to-neon-purple' : 'bg-gradient-to-r from-accent-400 to-accent-600'}`}
                      animate={{ width: `${(playerScore / winScore) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* VS */}
                <div className={`font-display text-xl font-black ${theme === 'dark' ? 'text-gray-600' : 'text-gray-300'}`}>
                  VS
                </div>

                {/* Computer */}
                <div className="flex-1 text-center">
                  <p className={`text-sm font-semibold mb-1 ${theme === 'dark' ? 'text-neon-pink' : 'text-neon-pink'}`}>
                    🤖 Computer
                  </p>
                  <motion.p
                    className={`font-display text-3xl sm:text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                    key={computerScore}
                    initial={{ scale: 1.5 }}
                    animate={{ scale: 1 }}
                  >
                    {computerScore}
                  </motion.p>
                  <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-dark-600' : 'bg-pink-100'}`}>
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-neon-pink to-neon-purple"
                      animate={{ width: `${(computerScore / winScore) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>
              <p className={`text-center text-xs mt-3 font-mono ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                First to {winScore}
              </p>
            </div>

            {/* Timer bar */}
            {phase === 'choosing' && (
              <div className="max-w-lg mx-auto">
                <div className={`h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-dark-600' : 'bg-accent-100'}`}>
                  <motion.div
                    className={`h-full rounded-full ${timeLeft > 5 ? 'bg-gradient-to-r from-neon-cyan to-neon-green' : 'bg-gradient-to-r from-neon-pink to-red-500'}`}
                    animate={{ width: `${(timeLeft / 15) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <p className={`text-center text-sm font-mono mt-1 ${timeLeft > 5 ? (theme === 'dark' ? 'text-gray-400' : 'text-gray-500') : 'text-red-400'}`}>
                  {timeLeft}s remaining
                </p>
              </div>
            )}

            {/* Battle area */}
            <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
              {/* Player move */}
              <div className="flex-1 text-center">
                <p className={`text-sm font-semibold mb-3 ${theme === 'dark' ? 'text-neon-cyan' : 'text-accent-600'}`}>
                  {username || 'You'}
                </p>
                <motion.div
                  className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-2xl flex items-center justify-center text-5xl sm:text-6xl ${
                    theme === 'dark' ? 'bg-dark-600 border border-neon-cyan/20' : 'bg-accent-50 border border-accent-200'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {selectedMove ? (
                      <motion.span key="move" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300 }}>
                        {moveEmojis[selectedMove]}
                      </motion.span>
                    ) : (
                      <motion.span key="q" className="text-3xl" animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        ❓
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* VS + result */}
              <div className="flex flex-col items-center">
                <motion.div
                  className={`font-display text-2xl sm:text-3xl font-black ${theme === 'dark' ? 'text-gray-600' : 'text-gray-300'}`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  VS
                </motion.div>
                {phase === 'result' && roundResult && (
                  <motion.div
                    className={`mt-2 px-3 py-1 rounded-full text-xs font-display font-bold ${
                      roundResult === 'draw' ? 'bg-neon-yellow/20 text-neon-yellow'
                        : roundResult === 'player' ? 'bg-neon-green/20 text-neon-green'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {roundResult === 'draw' ? 'DRAW' : roundResult === 'player' ? 'WIN!' : 'LOSE'}
                  </motion.div>
                )}
              </div>

              {/* Computer move */}
              <div className="flex-1 text-center">
                <p className={`text-sm font-semibold mb-3 text-neon-pink`}>🤖 Computer</p>
                <motion.div
                  className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-2xl flex items-center justify-center text-5xl sm:text-6xl ${
                    theme === 'dark' ? 'bg-dark-600 border border-neon-pink/20' : 'bg-pink-50 border border-pink-200'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isRevealed && computerMove ? (
                      <motion.span key="reveal" initial={{ scale: 0, rotate: 180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300 }}>
                        {moveEmojis[computerMove]}
                      </motion.span>
                    ) : selectedMove ? (
                      <motion.span key="thinking" className="text-3xl" animate={{ rotate: [0, 20, -20, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}>
                        🤔
                      </motion.span>
                    ) : (
                      <motion.span key="q" className="text-3xl" animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                        ❓
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>

            {/* Move selector */}
            {(phase === 'choosing' || phase === 'result') && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <MoveSelector
                  onSelect={handleMoveSelect}
                  disabled={phase !== 'choosing' || !!selectedMove}
                  selectedMove={selectedMove}
                />
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Countdown */}
      {phase === 'countdown' && <Countdown onComplete={handleCountdownComplete} />}

      {/* Match End Popup */}
      <AnimatePresence>
        {phase === 'matchEnd' && matchWinner && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {matchWinner === 'player' && <Confetti />}

            <motion.div
              className="glass-card rounded-3xl p-8 sm:p-12 text-center max-w-md w-full relative overflow-hidden"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 ${
                matchWinner === 'player' ? 'bg-gradient-to-r from-neon-green via-neon-cyan to-neon-green' : 'bg-gradient-to-r from-red-500 via-neon-pink to-red-500'
              }`} />

              <motion.div className="text-7xl mb-4" animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                {matchWinner === 'player' ? '🏆' : '😔'}
              </motion.div>

              <h2 className={`font-display text-3xl sm:text-4xl font-black mb-2 ${matchWinner === 'player' ? 'text-neon-green' : 'text-red-400'}`}>
                {matchWinner === 'player' ? 'VICTORY!' : 'DEFEAT'}
              </h2>

              <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {matchWinner === 'player' ? 'You defeated the computer!' : 'The computer wins this time.'}
              </p>

              <div className={`flex items-center justify-center gap-8 mb-8 py-4 px-6 rounded-xl ${theme === 'dark' ? 'bg-dark-600' : 'bg-accent-50'}`}>
                <div className="text-center">
                  <p className={`text-xs font-semibold mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{username}</p>
                  <p className={`font-display text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{playerScore}</p>
                </div>
                <span className={`font-display font-bold ${theme === 'dark' ? 'text-gray-600' : 'text-gray-300'}`}>—</span>
                <div className="text-center">
                  <p className={`text-xs font-semibold mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>🤖 Computer</p>
                  <p className={`font-display text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{computerScore}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.button onClick={handlePlayAgain} className="btn-solid w-full sm:w-auto" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  🔄 Play Again
                </motion.button>
                <motion.button onClick={() => router.push('/')} className="btn-neon-pink w-full sm:w-auto" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  🏠 Home
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
