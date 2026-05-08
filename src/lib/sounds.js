/**
 * RoPaSc — Sound Effects (Web Audio API)
 * Generates synthetic sounds without external audio files.
 */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) {
    // Audio not supported or blocked
  }
}

export function playCountdownTick() {
  playTone(800, 0.15, 'square', 0.15);
}

export function playCountdownGo() {
  playTone(1200, 0.3, 'square', 0.2);
  setTimeout(() => playTone(1600, 0.3, 'square', 0.2), 100);
}

export function playMoveSelect() {
  playTone(600, 0.1, 'sine', 0.2);
  setTimeout(() => playTone(900, 0.1, 'sine', 0.2), 50);
}

export function playRoundWin() {
  playTone(523, 0.15, 'sine', 0.25);
  setTimeout(() => playTone(659, 0.15, 'sine', 0.25), 120);
  setTimeout(() => playTone(784, 0.2, 'sine', 0.25), 240);
}

export function playRoundLose() {
  playTone(400, 0.2, 'sawtooth', 0.15);
  setTimeout(() => playTone(300, 0.3, 'sawtooth', 0.15), 150);
}

export function playRoundDraw() {
  playTone(500, 0.15, 'triangle', 0.2);
  setTimeout(() => playTone(500, 0.15, 'triangle', 0.2), 200);
}

export function playMatchWin() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.25, 'sine', 0.3), i * 150);
  });
}

export function playMatchLose() {
  const notes = [400, 350, 300, 250];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.3, 'sawtooth', 0.12), i * 200);
  });
}

export function playButtonClick() {
  playTone(700, 0.06, 'sine', 0.15);
}

export function playCopySuccess() {
  playTone(1000, 0.08, 'sine', 0.15);
  setTimeout(() => playTone(1400, 0.08, 'sine', 0.15), 60);
}
