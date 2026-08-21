"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  RotateCw,
  Zap,
  Volume2,
  CheckCircle2,
  Layers,
  Flame,
  Trophy,
  Sparkles,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  X,
  ShieldCheck,
  Award,
  VolumeX,
  Timer,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";

export interface FlashcardItem {
  id: string;
  yoruba: string;
  english: string;
  phonetic: string;
  tones: string;
  category: string;
  xp: number;
  exampleSentence?: string;
  culturalNote?: string;
}

export const EXTENDED_FLASHCARD_DECK: FlashcardItem[] = [
  {
    id: "fc-1",
    yoruba: "Ẹ ṣeun",
    english: "Thank You",
    phonetic: "Eh sheh-oon",
    tones: "Re Do (Mid - Low)",
    category: "Politeness",
    xp: 15,
    exampleSentence: "Ẹ ṣeun púpọ̀ fún ìranlọ́wọ́ yín.",
    culturalNote: "Showing gratitude with 'Ẹ' acknowledges elder respect.",
  },
  {
    id: "fc-2",
    yoruba: "Ẹ n lẹ́ o",
    english: "Hello / Greetings",
    phonetic: "Eh n leh oh",
    tones: "Re Mi Do (Mid - High - Low)",
    category: "Greetings",
    xp: 15,
    exampleSentence: "Ẹ n lẹ́ o, bàbá mi.",
    culturalNote: "Everyday warm greeting across Yorùbá communities.",
  },
  {
    id: "fc-3",
    yoruba: "Báwo ni?",
    english: "How are things?",
    phonetic: "Bah-woh nee",
    tones: "Mi Do Mi (High - Mid - High)",
    category: "Conversation",
    xp: 20,
    exampleSentence: "Báwo ni nǹkan sí yín?",
    culturalNote: "Casual inquiry among peers and friends.",
  },
  {
    id: "fc-4",
    yoruba: "Orúkọ mi ni...",
    english: "My name is...",
    phonetic: "Oh-roo-kaw mee nee",
    tones: "Re Mi Do Re Mi",
    category: "Introductions",
    xp: 20,
    exampleSentence: "Orúkọ mi ni Tundé.",
    culturalNote: "Essential phrase when entering a family gathering.",
  },
  {
    id: "fc-5",
    yoruba: "O dábọ̀",
    english: "Goodbye / Until we meet",
    phonetic: "Oh dah-baw",
    tones: "Re Mi Do (Mid - High - Low)",
    category: "Farewells",
    xp: 15,
    exampleSentence: "O dábọ̀, a ó ríra ní ọ̀la.",
    culturalNote: "Implies hope to meet again soon.",
  },
  {
    id: "fc-6",
    yoruba: "Ẹ jọ̀ọ́",
    english: "Please (Respectful)",
    phonetic: "Eh jaw-aw",
    tones: "Re Do Do (Mid - Low - Low)",
    category: "Politeness",
    xp: 15,
    exampleSentence: "Ẹ jọ̀ọ́, fún mi ní omi.",
    culturalNote: "Crucial prefix for polite requests.",
  },
  {
    id: "fc-7",
    yoruba: "Èló ni?",
    english: "How much is it?",
    phonetic: "Eh-loh nee",
    tones: "Mi Do Mi (Low - Mid - High)",
    category: "Market Talk",
    xp: 25,
    exampleSentence: "Èló ni iṣẹ́ yìí?",
    culturalNote: "The opening line in lively market negotiations.",
  },
  {
    id: "fc-8",
    yoruba: "Àlàáfíà",
    english: "Peace / Good health",
    phonetic: "Ah-lah-ah-fee-ah",
    tones: "Do Mi Do Mi Re",
    category: "Well-being",
    xp: 25,
    exampleSentence: "Àlàáfíà fún gbogbo ilé.",
    culturalNote: "A deep wish for health and spiritual harmony.",
  },
  {
    id: "fc-9",
    yoruba: "Ẹ ku àárọ̀",
    english: "Good Morning",
    phonetic: "Eh koo ah-ah-roh",
    tones: "Re Mi Do Re Do",
    category: "Greetings",
    xp: 20,
    exampleSentence: "Ẹ ku àárọ̀ o, ṣé aláfíà ni?",
    culturalNote: "Formal morning salutation expressing care.",
  },
  {
    id: "fc-10",
    yoruba: "Ọlọ́run á ṣọ́ yín",
    english: "May God protect you",
    phonetic: "Oh-loh-roon ah shoh yeen",
    tones: "Re Mi Do Mi Mi Re",
    category: "Blessings",
    xp: 30,
    exampleSentence: "Ẹ ku àjàlẹ̀, Ọlọ́run á ṣọ́ yín.",
    culturalNote: "A heartfelt farewell blessing spoken upon departure.",
  },
];

// WEB AUDIO ARCADE SOUND SYNTHESIZER
function playArcadeAudio(
  type: "flip" | "correct" | "mastered" | "hard" | "combo",
  comboLevel = 1,
  soundEnabled = true
) {
  if (!soundEnabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === "flip") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.07);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.07);
    } else if (type === "correct") {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + idx * 0.05 + 0.18
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + idx * 0.05 + 0.18);
      });
    } else if (type === "mastered") {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + idx * 0.05 + 0.3
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + idx * 0.05 + 0.3);
      });
    } else if (type === "combo") {
      const baseFreq = 420 + Math.min(comboLevel, 10) * 75;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        baseFreq * 1.4,
        ctx.currentTime + 0.1
      );
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === "hard") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(95, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    }
  } catch (e) {
    console.warn("Arcade audio playback issue:", e);
  }
}

export function FlashCardsCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // GAMIFICATION STATE
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [scoreXp, setScoreXp] = useState(150);
  const [comboToast, setComboToast] = useState<string | null>(null);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);

  // GAME MODES & ARENA
  const [gameMode, setGameMode] = useState<"practice" | "blitz">("practice");
  const [isArenaOpen, setIsArenaOpen] = useState(false);
  const [blitzTimer, setBlitzTimer] = useState(30);
  const [isBlitzActive, setIsBlitzActive] = useState(false);
  const [blitzScore, setBlitzScore] = useState(0);
  const [isBlitzFinished, setIsBlitzFinished] = useState(false);

  const currentCard = EXTENDED_FLASHCARD_DECK[currentIndex];
  const isCardMastered = !!mastered[currentCard.id];
  const masteredCount = Object.keys(mastered).filter((k) => mastered[k]).length;

  // BLITZ COUNTDOWN TIMER
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBlitzActive && blitzTimer > 0) {
      timer = setInterval(() => {
        setBlitzTimer((prev) => prev - 1);
      }, 1000);
    } else if (isBlitzActive && blitzTimer === 0) {
      setIsBlitzActive(false);
      setIsBlitzFinished(true);
      playArcadeAudio("mastered", 1, soundEnabled);
    }
    return () => clearInterval(timer);
  }, [isBlitzActive, blitzTimer, soundEnabled]);

  // TRIGGER PARTICLES FIREWORKS
  const triggerParticles = useCallback(() => {
    const colors = ["#FACC15", "#38BDF8", "#34D399", "#F472B6", "#A78BFA"];
    const newParticles = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 160,
      y: (Math.random() - 0.5) * 160,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 800);
  }, []);

  // FLIP CARD WITH SOUND
  const handleFlipCard = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    playArcadeAudio("flip", 1, soundEnabled);
    setFlipped((prev) => !prev);
  };

  const handleNextCard = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setFlipped(false);
      setCurrentIndex((prev) => (prev + 1) % EXTENDED_FLASHCARD_DECK.length);
    },
    []
  );

  const handlePrevCard = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFlipped(false);
    setCurrentIndex(
      (prev) => (prev - 1 + EXTENDED_FLASHCARD_DECK.length) % EXTENDED_FLASHCARD_DECK.length
    );
  };

  // GRADE CARD WITH GAMIFICATION FEEDBACK
  const handleGradeCard = (
    grade: "again" | "good" | "mastered",
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();

    if (grade === "again") {
      playArcadeAudio("hard", 1, soundEnabled);
      setStreak(0);
      setComboToast("Streak Reset!");
      setTimeout(() => setComboToast(null), 1200);
      handleNextCard();
      return;
    }

    if (grade === "good") {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) setBestStreak(nextStreak);

      const earnedXp = Math.floor(currentCard.xp * (1 + nextStreak * 0.1));
      setScoreXp((prev) => prev + earnedXp);

      if (isBlitzActive) setBlitzScore((prev) => prev + 1);

      playArcadeAudio("combo", nextStreak, soundEnabled);

      if (nextStreak % 3 === 0) {
        setComboToast(`🔥 ${nextStreak}x STREAK COMBO! +${earnedXp} XP`);
        setTimeout(() => setComboToast(null), 1500);
      }

      handleNextCard();
      return;
    }

    if (grade === "mastered") {
      const nextStreak = streak + 2;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) setBestStreak(nextStreak);

      const earnedXp = currentCard.xp + 25;
      setScoreXp((prev) => prev + earnedXp);
      setMastered((prev) => ({ ...prev, [currentCard.id]: true }));

      if (isBlitzActive) setBlitzScore((prev) => prev + 2);

      triggerParticles();
      playArcadeAudio("mastered", nextStreak, soundEnabled);

      setComboToast(`👑 MASTERED! +${earnedXp} XP`);
      setTimeout(() => setComboToast(null), 1500);

      handleNextCard();
    }
  };

  // YORUBA TTS SPEECH UTTERANCE
  const handlePlayAudio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (isPlayingAudio) return;
    setIsPlayingAudio(true);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentCard.yoruba);
      utterance.rate = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const yrVoice = voices.find(
        (v) =>
          v.lang.includes("yo") ||
          v.lang.includes("ng") ||
          v.name.toLowerCase().includes("africa")
      );
      if (yrVoice) utterance.voice = yrVoice;

      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlayingAudio(false), 900);
    }
  };

  // START BLITZ MODE RUN
  const startBlitzRun = () => {
    setGameMode("blitz");
    setBlitzTimer(30);
    setBlitzScore(0);
    setIsBlitzFinished(false);
    setIsBlitzActive(true);
    setStreak(0);
    setCurrentIndex(0);
    setFlipped(false);
    playArcadeAudio("correct", 1, soundEnabled);
  };

  // KEYBOARD SHORTCUTS IN ARENA MODE
  useEffect(() => {
    if (!isArenaOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((prev) => !prev);
        playArcadeAudio("flip", 1, soundEnabled);
      } else if (e.code === "Digit1") {
        handleGradeCard("again");
      } else if (e.code === "Digit2") {
        handleGradeCard("good");
      } else if (e.code === "Digit3") {
        handleGradeCard("mastered");
      } else if (e.key.toLowerCase() === "a") {
        handlePlayAudio();
      } else if (e.code === "ArrowRight") {
        handleNextCard();
      } else if (e.code === "ArrowLeft") {
        handlePrevCard();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isArenaOpen, handleNextCard, soundEnabled]);

  return (
    <>
      {/* =========================================================================
          PRIMARY SIDEBAR FLASHCARD CARD (GAMIFIED WIDGET)
         ========================================================================= */}
      <div className="relative overflow-hidden rounded-[28px] bg-slate-950/90 sm:bg-slate-900/90 border border-slate-800/90 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)] text-white space-y-4 backdrop-blur-2xl transition-all duration-300 group/widget">
        
        {/* AMBIENT ARCADE GLOW BLOBS */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[28px]" />

        {/* HEADER: TITLE, STREAK & FULLSCREEN TRIGGER */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 text-slate-950 flex items-center justify-center font-black shadow-[0_0_15px_rgba(250,204,21,0.4)]">
              <Layers size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black tracking-tight text-white leading-tight">
                  Vocab Arena
                </h3>
                {streak >= 3 && (
                  <span className="text-[10px] font-black uppercase tracking-wider bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                    <Flame size={10} className="fill-current" />
                    {streak}x
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-semibold">
                {masteredCount}/{EXTENDED_FLASHCARD_DECK.length} Mastered • {currentCard.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSoundEnabled((prev) => !prev)}
              title={soundEnabled ? "Mute Arcade SFX" : "Enable Arcade SFX"}
              className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-300 border border-slate-700/80 transition-all text-xs"
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
            <button
              onClick={() => setIsArenaOpen(true)}
              title="Expand Fullscreen Arcade Arena"
              className="p-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 font-black shadow-sm transition-all active:scale-95 flex items-center gap-1 text-xs"
            >
              <Maximize2 size={13} />
              <span className="hidden sm:inline">Arena</span>
            </button>
          </div>
        </div>

        {/* MODE SWITCHER PILLS */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-950/80 border border-slate-800/90 relative z-10">
          <button
            onClick={() => {
              setGameMode("practice");
              setIsBlitzActive(false);
            }}
            className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
              gameMode === "practice"
                ? "bg-amber-400 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Sparkles size={12} />
            <span>Practice</span>
          </button>
          <button
            onClick={startBlitzRun}
            className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
              gameMode === "blitz"
                ? "bg-gradient-to-r from-orange-500 to-amber-400 text-slate-950 shadow-md font-black"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Timer size={12} />
            <span>Blitz 30s</span>
          </button>
        </div>

        {/* COMBO STREAK TOAST NOTIFICATION */}
        <AnimatePresence>
          {comboToast && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="relative z-20 py-1.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 text-slate-950 text-xs font-black text-center shadow-[0_0_20px_rgba(250,204,21,0.5)]"
            >
              {comboToast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D GAMIFIED INTERACTIVE FLIP CARD */}
        <div
          onClick={handleFlipCard}
          className="relative z-10 cursor-pointer select-none group/card perspective-1000"
        >
          {/* PARTICLES BURST EFFECT */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              animate={{ opacity: 0, scale: 0.2, x: p.x, y: p.y }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full z-30 pointer-events-none"
              style={{ backgroundColor: p.color }}
            />
          ))}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentCard.id}-${flipped}`}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`p-5 rounded-2xl border transition-all duration-300 shadow-xl min-h-[160px] flex flex-col justify-between relative overflow-hidden ${
                isCardMastered
                  ? "bg-slate-900/90 border-emerald-500/40 ring-1 ring-emerald-500/20"
                  : "bg-[#0E1726] hover:bg-[#132035] border-slate-700/80 hover:border-amber-400/50"
              }`}
            >
              {/* METALLIC CARD REFLECTION SHEEN */}
              <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/10 via-white/5 to-transparent pointer-events-none" />

              {/* TOP CARD METRICS ROW */}
              <div className="flex items-center justify-between relative z-10">
                <span className="text-[10px] font-black text-amber-300 bg-amber-400/20 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                  {currentCard.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlayAudio}
                    title="Audio Pronunciation"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                      isPlayingAudio
                        ? "bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                        : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
                    }`}
                  >
                    <Volume2 size={13} className={isPlayingAudio ? "animate-pulse" : ""} />
                  </button>
                  <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                    +{currentCard.xp} XP
                  </span>
                </div>
              </div>

              {/* CARD CENTER WORD / TRANSLATION */}
              {!flipped ? (
                <div className="text-center py-2 space-y-1 relative z-10">
                  <h4 className="text-2xl font-black text-white tracking-tight drop-shadow-md">
                    {currentCard.yoruba}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-300 font-mono">
                    /{currentCard.phonetic}/
                  </p>
                  <p className="text-[10px] font-extrabold text-amber-400 pt-1 flex items-center justify-center gap-1">
                    <RotateCw size={10} className="animate-spin-slow" />
                    <span>Tap or Press Space to Flip</span>
                  </p>
                </div>
              ) : (
                <div className="text-center py-2 space-y-1 relative z-10">
                  <h4 className="text-xl font-black text-amber-300 tracking-tight">
                    {currentCard.english}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-200">
                    Tone: <span className="text-amber-200 font-extrabold">{currentCard.tones}</span>
                  </p>
                  {currentCard.exampleSentence && (
                    <p className="text-[10px] font-medium text-slate-300 italic line-clamp-1 pt-0.5">
                      "{currentCard.exampleSentence}"
                    </p>
                  )}
                </div>
              )}

              {/* CARD BOTTOM GRADING BAR */}
              <div className="flex items-center justify-between pt-2.5 border-t border-slate-800 relative z-10 text-xs">
                <button
                  type="button"
                  onClick={(e) => handleGradeCard("mastered", e)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-extrabold transition-all active:scale-95 ${
                    isCardMastered
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700"
                  }`}
                >
                  <CheckCircle2
                    size={13}
                    className={isCardMastered ? "text-emerald-400 fill-emerald-400/20" : "text-slate-400"}
                  />
                  <span>{isCardMastered ? "Mastered" : "Mark Master"}</span>
                </button>

                <div className="flex items-center gap-1">
                  <PremiumScrollControls
                    onScrollLeft={handlePrevCard}
                    onScrollRight={handleNextCard}
                    canScrollLeft={true}
                    canScrollRight={true}
                    variant="gold"
                    size="sm"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ARCADE STATS FOOTER */}
        <div className="grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-center relative z-10">
          <div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">XP Score</span>
            <span className="text-xs font-black text-amber-400">{scoreXp} XP</span>
          </div>
          <div className="border-l border-slate-800">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Best Streak</span>
            <span className="text-xs font-black text-orange-400">{bestStreak}🔥</span>
          </div>
          <div className="border-l border-slate-800">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Mastery</span>
            <span className="text-xs font-black text-emerald-400">
              {Math.round((masteredCount / EXTENDED_FLASHCARD_DECK.length) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          FULLSCREEN ARCADE ARENA MODAL
         ========================================================================= */}
      <AnimatePresence>
        {isArenaOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-3xl flex flex-col justify-between p-4 sm:p-8 overflow-y-auto"
          >
            {/* ARENA BACKGROUND GLOW EFFECTS */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/20 via-indigo-500/15 to-purple-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* ARENA TOP HUD HEADER */}
            <div className="relative z-10 max-w-4xl mx-auto w-full flex items-center justify-between py-2 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-200 text-slate-950 flex items-center justify-center font-black shadow-[0_0_20px_rgba(250,204,21,0.5)]">
                  <Trophy size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white flex items-center gap-2">
                    <span>Yorùbá Vocab Arcade Arena</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300">
                      {gameMode === "blitz" ? "⚡ Blitz Challenge" : "🎯 Practice Mode"}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    Card {currentIndex + 1} of {EXTENDED_FLASHCARD_DECK.length} • Use Keyboard: [Space] Flip, [1] Hard, [2] Good, [3] Master
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {gameMode === "blitz" && (
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-orange-500/40 text-orange-400 font-black text-sm shadow-md">
                    <Timer size={16} className="animate-pulse" />
                    <span>{blitzTimer}s</span>
                  </div>
                )}

                <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 font-black text-sm">
                  {scoreXp} XP
                </div>

                <button
                  onClick={() => setIsArenaOpen(false)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-all active:scale-95"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* ARENA CENTER CARD FOCUS AREA */}
            <div className="relative z-10 max-w-2xl mx-auto w-full my-auto py-8">
              {isBlitzFinished ? (
                /* BLITZ FINISHED CELEBRATION SUMMARY */
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-slate-900/90 border border-amber-400/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl backdrop-blur-2xl"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.6)]">
                    <Award size={40} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-white">Blitz Round Complete!</h3>
                    <p className="text-sm font-semibold text-slate-300">
                      You scored <span className="text-amber-400 font-black">{blitzScore} points</span> in 30 seconds!
                    </p>
                  </div>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={startBlitzRun}
                      className="py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-sm shadow-lg flex items-center gap-2 transition-all active:scale-95"
                    >
                      <RefreshCw size={16} />
                      <span>Play Again</span>
                    </button>
                    <button
                      onClick={() => setIsBlitzFinished(false)}
                      className="py-3 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-all active:scale-95"
                    >
                      Return to Deck
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* MAIN LARGE ARENA 3D FLIP CARD */
                <div
                  onClick={handleFlipCard}
                  className="cursor-pointer select-none group/arenaCard perspective-1000"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`arena-${currentCard.id}-${flipped}`}
                      initial={{ rotateY: 90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: -90, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={`p-8 sm:p-10 rounded-3xl border shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-3xl transition-all duration-300 min-h-[320px] flex flex-col justify-between relative overflow-hidden ${
                        isCardMastered
                          ? "bg-slate-900/95 border-emerald-500/50 ring-2 ring-emerald-500/30"
                          : "bg-slate-900/90 hover:bg-slate-900 border-slate-700/90 hover:border-amber-400/60"
                      }`}
                    >
                      {/* SPECULAR TOP LIGHTING */}
                      <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none" />

                      {/* CARD TOP META */}
                      <div className="flex items-center justify-between relative z-10">
                        <span className="px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
                          {currentCard.category}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={handlePlayAudio}
                            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 transition-all active:scale-95"
                            title="Play Audio Pronunciation (Key: A)"
                          >
                            <Volume2 size={18} className={isPlayingAudio ? "animate-pulse" : ""} />
                          </button>
                          <span className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-black">
                            +{currentCard.xp} XP
                          </span>
                        </div>
                      </div>

                      {/* CARD CENTER PROMINENT CONTENT */}
                      {!flipped ? (
                        <div className="text-center py-6 space-y-3 relative z-10">
                          <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-lg">
                            {currentCard.yoruba}
                          </h3>
                          <p className="text-base font-bold text-amber-300 font-mono">
                            /{currentCard.phonetic}/
                          </p>
                          <p className="text-xs font-extrabold text-slate-400 pt-2 flex items-center justify-center gap-1.5">
                            <RotateCw size={14} className="animate-spin-slow text-amber-400" />
                            <span>Click or Press SPACE to Reveal Meaning</span>
                          </p>
                        </div>
                      ) : (
                        <div className="text-center py-6 space-y-3 relative z-10">
                          <h3 className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">
                            {currentCard.english}
                          </h3>
                          <p className="text-sm font-semibold text-slate-200">
                            Tone Notation: <span className="text-amber-200 font-black">{currentCard.tones}</span>
                          </p>
                          {currentCard.culturalNote && (
                            <p className="text-xs font-medium text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800 max-w-md mx-auto">
                              💡 {currentCard.culturalNote}
                            </p>
                          )}
                        </div>
                      )}

                      {/* CARD BOTTOM ARENA ACTION BAR */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/90 relative z-10">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => handleGradeCard("again", e)}
                            className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-black transition-all active:scale-95 flex items-center gap-1.5"
                          >
                            <span>1. Again</span>
                          </button>
                          <button
                            onClick={(e) => handleGradeCard("good", e)}
                            className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-black transition-all active:scale-95 flex items-center gap-1.5"
                          >
                            <span>2. Good (+{currentCard.xp} XP)</span>
                          </button>
                          <button
                            onClick={(e) => handleGradeCard("mastered", e)}
                            className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-black transition-all active:scale-95 flex items-center gap-1.5"
                          >
                            <Sparkles size={12} />
                            <span>3. Master (+30 XP)</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2 ml-auto">
                          <button
                            onClick={handlePrevCard}
                            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-bold transition-all"
                          >
                            Prev
                          </button>
                          <button
                            onClick={handleNextCard}
                            className="p-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-all"
                          >
                            Next Card
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ARENA FOOTER KEYBOARD HINTS */}
            <div className="relative z-10 max-w-4xl mx-auto w-full pt-4 border-t border-slate-800 text-center text-xs font-medium text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>Yorùbá Tone Marks & Audio Pronunciation Verified</span>
              </span>

              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-300">
                <span>[Space] Flip</span>
                <span>[1] Again</span>
                <span>[2] Good</span>
                <span>[3] Master</span>
                <span>[A] Audio</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FlashCardsCard;

