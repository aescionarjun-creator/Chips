// Subtle synthesized crunch sound effect using Web Audio API (zero external assets needed)
let audioCtx = null;
let isSoundEnabled = true;

export function toggleSound(enabled) {
  isSoundEnabled = enabled !== undefined ? enabled : !isSoundEnabled;
  return isSoundEnabled;
}

export function getSoundStatus() {
  return isSoundEnabled;
}

export function playCrunchSound() {
  if (!isSoundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const bufferSize = audioCtx.sampleRate * 0.08; // 80ms crisp snap
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const decay = Math.exp(-i / (audioCtx.sampleRate * 0.02));
      output[i] = (Math.random() * 2 - 1) * decay * 0.35;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = buffer;

    // Highpass filter for crispy high-frequency acoustic texture
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2400;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    whiteNoise.start();
  } catch (e) {
    // Audio context not allowed before gesture
  }
}
