/**
 * Mochi Post — Shared Utilities
 * - Gentle Web Audio chime synthesizer (starts strictly MUTED)
 * - Friendly client-side postcard confirmation on /contact
 */
(() => {
  'use strict';

  // --- Gentle Web Audio Chime Controller (Starts Muted) ---------------------
  let audioCtx = null;
  let isMuted = true;

  function ensureContext() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, peakGain = 0.05, type = 'sine') {
    if (isMuted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const startTime = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  window.MochiAudio = {
    isMuted: () => isMuted,
    toggle: () => {
      isMuted = !isMuted;
      if (!isMuted) {
        ensureContext();
        // Gentle confirmation chime on unmute
        playTone(523.25, 0, 0.25, 0.035, 'sine'); // C5
        playTone(659.25, 0.08, 0.3, 0.035, 'sine'); // E5
      }
      return isMuted;
    },
    playRibbonChime: () => {
      playTone(587.33, 0, 0.28, 0.045, 'triangle'); // D5
      playTone(783.99, 0.09, 0.35, 0.045, 'sine'); // G5
      playTone(1046.5, 0.18, 0.45, 0.04, 'sine'); // C6
    },
    playEarTap: () => {
      playTone(698.46, 0, 0.14, 0.03, 'sine'); // F5
    },
    playGoldenSecret: () => {
      playTone(523.25, 0, 0.25, 0.045, 'sine'); // C5
      playTone(659.25, 0.08, 0.25, 0.045, 'sine'); // E5
      playTone(783.99, 0.16, 0.3, 0.045, 'sine'); // G5
      playTone(1046.5, 0.25, 0.55, 0.05, 'triangle'); // C6
    }
  };

  // --- Contact Page Postcard Form Handler (Zero Dead Clicks) ----------------
  const postcardForm = document.getElementById('postcard-form');
  const postcardStatus = document.getElementById('postcard-status');
  if (postcardForm && postcardStatus) {
    postcardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('sender-name');
      const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Friend';
      postcardStatus.textContent = `Stamped and tucked safely into Mochi's daytime satchel, ${senderName}!`;
      postcardStatus.hidden = false;
      postcardForm.reset();
    });
  }
})();
