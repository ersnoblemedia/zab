"use client";

// Web Audio API Soundscape & Do-Re-Mi Synth for Òwe
let audioCtx: AudioContext | null = null;
let ambientGainNode: GainNode | null = null;
let ambientInterval: NodeJS.Timeout | null = null;
let currentAmbientType: string | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play Do-Re-Mi pitch notes (Do = Low, Re = Mid, Mi = High)
export function playTonePitch(tone: "low" | "mid" | "high" | "do" | "re" | "mi") {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Frequencies corresponding to Solfege / Yorùbá pitch registers
  let freq = 293.66; // Mid (Re - D4)
  if (tone === "low" || tone === "do") {
    freq = 220.00; // Low (Do - A3)
  } else if (tone === "high" || tone === "mi") {
    freq = 369.99; // High (Mi - F#4)
  }

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.5);
}

// Play Tone Sequence for a word (e.g. ["low", "high", "low"])
export function playToneSequence(tones: ("low" | "mid" | "high")[]) {
  tones.forEach((t, i) => {
    setTimeout(() => {
      playTonePitch(t);
    }, i * 280);
  });
}

// Play Celebratory Reward Chime (+XP)
export function playSuccessChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    gain.gain.setValueAtTime(0, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.6);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.65);
  });
}

// Start Ambient Soundscape Loop (village night, kalimba, drum pulse, rain)
export function startSoundscape(type: "village" | "kalimba" | "drum" | "rain", volume = 0.15) {
  const ctx = getAudioContext();
  if (!ctx) return;

  stopSoundscape();
  currentAmbientType = type;

  ambientGainNode = ctx.createGain();
  ambientGainNode.gain.setValueAtTime(volume, ctx.currentTime);
  ambientGainNode.connect(ctx.destination);

  if (type === "kalimba") {
    // Gentle African Kalimba arpeggios
    const chords = [
      [220, 261.6, 329.6],
      [246.9, 293.7, 369.9],
      [196, 246.9, 293.7],
      [220, 277.2, 329.6],
    ];
    let chordIdx = 0;

    ambientInterval = setInterval(() => {
      if (!ctx || !ambientGainNode) return;
      const now = ctx.currentTime;
      const currentChord = chords[chordIdx % chords.length];
      chordIdx++;

      currentChord.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f * 1.5, now + i * 0.2);

        g.gain.setValueAtTime(0, now + i * 0.2);
        g.gain.linearRampToValueAtTime(0.06, now + i * 0.2 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.2 + 1.2);

        osc.connect(g);
        g.connect(ambientGainNode!);

        osc.start(now + i * 0.2);
        osc.stop(now + i * 0.2 + 1.3);
      });
    }, 2400);
  } else if (type === "drum") {
    // Gentle rhythmic Dùndún talking drum heartbeat
    ambientInterval = setInterval(() => {
      if (!ctx || !ambientGainNode) return;
      const now = ctx.currentTime;

      // Low thump
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.15);

      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(g);
      g.connect(ambientGainNode!);
      osc.start(now);
      osc.stop(now + 0.26);

      // High tap 0.35s later
      setTimeout(() => {
        if (!ctx || !ambientGainNode) return;
        const now2 = ctx.currentTime;
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(190, now2);
        osc2.frequency.exponentialRampToValueAtTime(140, now2 + 0.12);

        g2.gain.setValueAtTime(0.08, now2);
        g2.gain.exponentialRampToValueAtTime(0.001, now2 + 0.18);

        osc2.connect(g2);
        g2.connect(ambientGainNode!);
        osc2.start(now2);
        osc2.stop(now2 + 0.2);
      }, 350);
    }, 1600);
  } else if (type === "village" || type === "rain") {
    // Village night crickets & gentle atmosphere
    ambientInterval = setInterval(() => {
      if (!ctx || !ambientGainNode) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(type === "rain" ? 180 + Math.random() * 80 : 4200 + Math.random() * 600, now);

      g.gain.setValueAtTime(0.005, now);
      g.gain.linearRampToValueAtTime(0.02, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

      osc.connect(g);
      g.connect(ambientGainNode!);
      osc.start(now);
      osc.stop(now + 0.18);
    }, 180);
  }
}

export function stopSoundscape() {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
  if (ambientGainNode && audioCtx) {
    try {
      ambientGainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
    } catch {}
    ambientGainNode = null;
  }
  currentAmbientType = null;
}

export function getCurrentSoundscape() {
  return currentAmbientType;
}
