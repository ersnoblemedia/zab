"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Zap,
  Clock,
  Play,
  CheckCircle2,
  Trophy,
  Star,
  Volume2,
  ArrowRight,
  Shuffle,
  Target,
  Crown,
  Share2,
  HelpCircle,
  X,
  Check,
  Award,
} from "lucide-react";
import { useMilestoneToast } from "@/context/MilestoneToastContext";

export interface SparkItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  sparksCount: number;
  imageUrl: string;
  isComingSoon?: boolean;
  category?: string;
  xpReward?: number;
  yorubaPhrase?: string;
  phonetic?: string;
}

interface DailyLearningChallengeCardProps {
  sparks?: SparkItem[];
}

const DEFAULT_CHALLENGE_SPARKS: SparkItem[] = [
  {
    id: "say-hello",
    title: "Everyday Greetings",
    yorubaPhrase: "Ẹ n lẹ́ o, Ẹ kú àárọ̀!",
    phonetic: "Eh n leh oh, Eh koo ah-ah-roh",
    description: "Master respectful morning and afternoon honorific greetings across diverse social contexts.",
    duration: "8 min",
    sparksCount: 3,
    xpReward: 40,
    category: "Greetings",
    imageUrl:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "show-you-care",
    title: "Hospitality & Care",
    yorubaPhrase: "Ẹ kú àbọ̀, Ṣé àlàáfíà ni?",
    phonetic: "Eh koo ah-boh, Sheh ah-lah-fee-ah nee?",
    description: "Express genuine warmth, hospitality (Àlejò), and heartfelt concern in authentic Yorùbá.",
    duration: "10 min",
    sparksCount: 6,
    xpReward: 60,
    category: "Culture",
    imageUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "market-bargaining",
    title: "Market Talk & Ọjà Mastery",
    yorubaPhrase: "Èló ni? Dín owó kù fún mi!",
    phonetic: "Eh-loh nee? Deen oh-woh koo foon mee",
    description: "Learn vibrant bargaining phrases, price negotiation, and merchant etiquette in Yorùbá markets.",
    duration: "12 min",
    sparksCount: 5,
    xpReward: 50,
    category: "Daily Life",
    imageUrl:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "introductions",
    title: "Honorific Introductions",
    yorubaPhrase: "Orúkọ mi ni Àkànní, inú mi dùn láti mọ̀ yín.",
    phonetic: "Oh-roo-koh mee nee Ah-kahn-nee, ee-noo mee doon lah-tee moh yeen",
    description: "Introduce your lineage, origin, and aspirations with impeccable tonal precision.",
    duration: "10 min",
    sparksCount: 4,
    xpReward: 45,
    category: "Conversation",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "proverb-wisdom",
    title: "Òwe Heritage Wisdom",
    yorubaPhrase: "Ilé la ti ń kọ́ ẹ̀ṣọ́ ròde.",
    phonetic: "Ee-leh lah tee n koh eh-shoh roh-deh",
    description: "Decode timeless Yorùbá proverbs exploring character (Ìwà), honor, and communal philosophy.",
    duration: "15 min",
    sparksCount: 5,
    xpReward: 70,
    category: "Philosophy",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
];

// Quick in-card check questions tailored to sparks
const QUICK_DRILLS: Record<
  string,
  {
    question: string;
    options: { text: string; correct: boolean; explanation: string }[];
  }
> = {
  "say-hello": {
    question: "Which greeting appropriately addresses an elder in the morning?",
    options: [
      { text: "Ẹ kú àárọ̀ o", correct: true, explanation: "Correct! The 'Ẹ' honorific pronoun shows high respect to elders." },
      { text: "Káàsán", correct: false, explanation: "Káàsán is used in the afternoon." },
      { text: "Ó dàbọ̀", correct: false, explanation: "Ó dàbọ̀ means goodbye/farewell." },
    ],
  },
  "show-you-care": {
    question: "What is the customary reply when a host welcomes you with 'Ẹ kú àbọ̀'?",
    options: [
      { text: "Ẹ kúnlẹ̀", correct: false, explanation: "Ẹ kúnlẹ̀ is an instruction to kneel." },
      { text: "Ẹ kúulé o / Ẹ ṣeun", correct: true, explanation: "Spot on! 'Ẹ kúulé' acknowledges those residing in the home." },
      { text: "Èló ni", correct: false, explanation: "Èló ni means 'How much is it?'." },
    ],
  },
  "market-bargaining": {
    question: "How do you politely ask a merchant to reduce the price?",
    options: [
      { text: "Dín owó kù fún mi ẹ jọ̀wọ́", correct: true, explanation: "Exact! 'Dín owó kù' means lower the price, 'ẹ jọ̀wọ́' adds 'please'." },
      { text: "N kò fẹ́ mọ́", correct: false, explanation: "N kò fẹ́ mọ́ means 'I don't want it anymore'." },
      { text: "Ẹ pẹ́ lẹ́nu", correct: false, explanation: "Not a bargaining expression." },
    ],
  },
  "introductions": {
    question: "Complete the sentence: '_____ mi ni Babátúndé' (My name is Babatunde):",
    options: [
      { text: "Orúkọ", correct: true, explanation: "Excellent! 'Orúkọ' is the Yorùbá word for 'Name'." },
      { text: "Ìlú", correct: false, explanation: "Ìlú means town or country." },
      { text: "Ọ̀rẹ́", correct: false, explanation: "Ọ̀rẹ́ means friend." },
    ],
  },
  "proverb-wisdom": {
    question: "What is the core moral lesson of 'Ilé la ti ń kọ́ ẹ̀ṣọ́ ròde'?",
    options: [
      { text: "Good character & values begin first at home", correct: true, explanation: "True wisdom! Charity and dignity start in the home before showing outwardly." },
      { text: "Only go out when wealthy", correct: false, explanation: "Not the proverb's deeper cultural philosophical meaning." },
      { text: "Houses must be built tall", correct: false, explanation: "Literal misunderstanding of moral character building." },
    ],
  },
};

export default function DailyLearningChallengeCard({
  sparks = DEFAULT_CHALLENGE_SPARKS,
}: DailyLearningChallengeCardProps) {
  const { triggerQuestToast } = useMilestoneToast();

  const activeSparksList = useMemo(() => {
    return sparks && sparks.length > 0 ? sparks : DEFAULT_CHALLENGE_SPARKS;
  }, [sparks]);

  const [selectedSparkIndex, setSelectedSparkIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isQuickDrillOpen, setIsQuickDrillOpen] = useState(false);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [streakDays, setStreakDays] = useState(3);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  // Deterministically select today's spark based on calendar date
  useEffect(() => {
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - startOfYear.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    const calculatedIndex = dayOfYear % activeSparksList.length;
    setSelectedSparkIndex(calculatedIndex);

    // Check completion in localStorage
    const dateKey = `yoruba_daily_challenge_${today.toISOString().slice(0, 10)}`;
    const saved = localStorage.getItem(dateKey);
    if (saved === "completed") {
      setIsCompleted(true);
    }

    const streakKey = "yoruba_challenge_streak";
    const savedStreak = localStorage.getItem(streakKey);
    if (savedStreak) {
      setStreakDays(parseInt(savedStreak, 10));
    }
  }, [activeSparksList]);

  // Countdown timer to midnight
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const diffMs = midnight.getTime() - now.getTime();

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeRemaining(`${hours}h ${mins}m ${secs}s`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentSpark = activeSparksList[selectedSparkIndex] || activeSparksList[0];
  const baseXP = currentSpark.xpReward || 40;
  const challengeBonusXP = 50; // Daily challenge completion bonus
  const totalRewardXP = baseXP + challengeBonusXP;

  const currentDrill =
    QUICK_DRILLS[currentSpark.id] || {
      question: `Translate or complete the meaning for Yorùbá concept: "${currentSpark.title}"`,
      options: [
        { text: currentSpark.yorubaPhrase || "Ọ̀rọ̀ rere", correct: true, explanation: "Spot on! Exemplary Yorùbá understanding." },
        { text: "Kò tọ́", correct: false, explanation: "Incorrect option." },
        { text: "Kò yé mi", correct: false, explanation: "Means 'I don't understand'." },
      ],
    };

  // Audio tone pronunciation player
  const handlePlayAudio = () => {
    if (isPlayingAudio) return;
    setIsPlayingAudio(true);

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        // Melodic Yorùbá tone pitch sequence (Re-Mi-Do)
        const playTone = (freq: number, start: number, dur: number) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0, start);
          gain.gain.linearRampToValueAtTime(0.25, start + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + dur);
        };

        playTone(196.0, now, 0.25); // G3
        playTone(246.94, now + 0.25, 0.3); // B3
        playTone(293.66, now + 0.55, 0.4); // D4
      }

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const text = currentSpark.yorubaPhrase || currentSpark.title;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.85;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => setIsPlayingAudio(false), 1200);
      }
    } catch {
      setIsPlayingAudio(false);
    }
  };

  // Sound fanfare on victory
  const playVictoryFanfare = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.3, now + idx * 0.12 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.5);
      });
    } catch {
      // Audio context ignored in unsupported browsers
    }
  };

  // Complete Challenge & Claim XP
  const handleClaimChallenge = () => {
    setIsCompleted(true);
    setShowConfetti(true);
    playVictoryFanfare();

    const todayStr = new Date().toISOString().slice(0, 10);
    localStorage.setItem(`yoruba_daily_challenge_${todayStr}`, "completed");

    const newStreak = streakDays + 1;
    setStreakDays(newStreak);
    localStorage.setItem("yoruba_challenge_streak", newStreak.toString());

    triggerQuestToast(`Daily Challenge: ${currentSpark.title}`, totalRewardXP);
    setIsQuickDrillOpen(false);

    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  const handleShuffleChallenge = () => {
    const nextIndex = (selectedSparkIndex + 1) % activeSparksList.length;
    setSelectedSparkIndex(nextIndex);
    setSelectedAnswerIdx(null);
    setIsAnswerSubmitted(false);
  };

  return (
    <div
      id="daily-learning-challenge-card"
      className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/15 p-6 md:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.2)] text-white backdrop-blur-2xl transition-all duration-300 group"
    >
      {/* AMBIENT CELESTIAL GLOW MESH */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-400/15 via-sky-400/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[28px]" />

      {/* CONFETTI BURST OVERLAY ON 100% UNLOCK / CLAIM */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden flex items-center justify-center">
          {[...Array(24)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1.2, 0.8],
                x: (Math.cos((i * 15 * Math.PI) / 180) * (60 + (i % 6) * 35)),
                y: (Math.sin((i * 15 * Math.PI) / 180) * (60 + (i % 6) * 35)) - 40,
                opacity: [1, 1, 0],
                rotate: i * 45,
              }}
              transition={{
                duration: 2.2,
                ease: "easeOut",
              }}
              className="absolute w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor:
                  i % 4 === 0
                    ? "#FACC15"
                    : i % 4 === 1
                    ? "#38BDF8"
                    : i % 4 === 2
                    ? "#34D399"
                    : "#F472B6",
              }}
            />
          ))}
        </div>
      )}

      {/* ================= CARD HEADER ================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FACC15] via-amber-300 to-yellow-200 text-[#0A162B] flex items-center justify-center font-black shadow-[0_0_20px_rgba(250,204,21,0.45)] shrink-0">
            <Target size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                <Flame size={12} className="text-amber-400 fill-amber-400 animate-pulse" />
                ÌPENIJA OJÚMỌ́
              </span>
              <span className="text-[11px] font-bold text-slate-300 hidden sm:inline">
                Daily Learning Challenge
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-black text-white tracking-tight leading-tight mt-1">
              {isCompleted ? "Challenge Conquered Today!" : "Today's Featured Yorùbá Spark"}
            </h2>
          </div>
        </div>

        {/* TIMER & STREAK BADGE */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-extrabold text-slate-200 flex items-center gap-1.5 shadow-sm backdrop-blur-md">
            <Clock size={12} className="text-amber-300" />
            <span className="font-mono text-amber-300">{timeRemaining}</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-[11px] font-extrabold text-amber-300 flex items-center gap-1.5 shadow-xs backdrop-blur-md">
            <Flame size={13} className="text-amber-400 fill-amber-400" />
            <span>{streakDays} Day Streak</span>
          </div>
        </div>
      </div>

      {/* ================= MAIN CHALLENGE SPOTLIGHT CONTENT ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center relative z-10">
        {/* SPARK IMAGE POSTER */}
        <div className="md:col-span-4 relative h-44 md:h-48 rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-slate-950 group/img">
          <Image
            src={currentSpark.imageUrl}
            alt={currentSpark.title}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover group-hover/img:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/95 via-[#0B1528]/40 to-transparent" />

          {/* DURATION & CATEGORY PILLS */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase text-amber-300">
              {currentSpark.category || "Yorùbá"}
            </span>
          </div>

          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/90 text-[11px] font-bold text-slate-200 border border-white/15">
              <Clock size={11} className="text-amber-300" />
              <span>{currentSpark.duration}</span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FACC15] text-[#0A162B] text-xs font-black shadow-md">
              <Zap size={12} className="fill-current" />
              <span>+{totalRewardXP} XP</span>
            </div>
          </div>
        </div>

        {/* SPARK MISSION DETAILS */}
        <div className="md:col-span-8 space-y-3.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
                {currentSpark.title}
              </h3>
              <button
                type="button"
                onClick={handleShuffleChallenge}
                title="Shuffle to another active spark challenge"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-300 hover:text-white border border-white/15 transition-all text-xs flex items-center gap-1 shadow-xs"
              >
                <Shuffle size={13} />
                <span className="hidden sm:inline text-[10px] font-bold">Reroll</span>
              </button>
            </div>

            {/* YORUBA PHRASE SPOTLIGHT */}
            {currentSpark.yorubaPhrase && (
              <div className="flex items-center gap-2 pt-0.5">
                <p className="text-sm md:text-base font-extrabold text-amber-300 drop-shadow-sm">
                  {currentSpark.yorubaPhrase}
                </p>
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  aria-label="Listen to pronunciation"
                  className={`p-1.5 rounded-lg border transition-all active:scale-90 ${
                    isPlayingAudio
                      ? "bg-[#FACC15] text-[#0A162B] border-amber-300 shadow-md"
                      : "bg-white/10 hover:bg-white/15 text-slate-200 border-white/15 hover:text-amber-300"
                  }`}
                >
                  <Volume2 size={13} className={isPlayingAudio ? "animate-pulse" : ""} />
                </button>
              </div>
            )}

            {currentSpark.phonetic && (
              <p className="text-xs font-mono text-slate-300">
                /{currentSpark.phonetic}/
              </p>
            )}
          </div>

          <p className="text-xs md:text-sm font-medium text-slate-300 leading-relaxed">
            {currentSpark.description}
          </p>

          {/* XP BREAKDOWN PILL BAR */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="px-3 py-1 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Star size={12} className="text-amber-300 fill-amber-300" />
              <span>Base: +{baseXP} XP</span>
            </div>
            <div className="px-3 py-1 rounded-xl bg-amber-400/15 border border-amber-400/30 text-[11px] font-black text-amber-300 flex items-center gap-1.5 shadow-xs">
              <Crown size={12} className="text-amber-300" />
              <span>Challenge Bonus: +{challengeBonusXP} XP</span>
            </div>
            {isCompleted && (
              <div className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-black text-emerald-300 flex items-center gap-1.5 shadow-xs">
                <CheckCircle2 size={12} />
                <span>Claimed for Today</span>
              </div>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!isCompleted ? (
              <>
                <Link
                  href={`/journey/${currentSpark.id}`}
                  className="flex-1 min-w-[160px] py-3 px-5 rounded-2xl bg-[#FACC15] hover:bg-amber-300 text-[#0A162B] text-xs md:text-sm font-black flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 shadow-[0_4px_20px_rgba(250,204,21,0.35)]"
                >
                  <Play size={15} className="fill-current" />
                  <span>Start Full Journey ({currentSpark.duration})</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsQuickDrillOpen(true)}
                  className="py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 backdrop-blur-md shadow-xs"
                >
                  <HelpCircle size={15} className="text-amber-300" />
                  <span>Rapid Micro-Quiz (+{totalRewardXP} XP)</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3 w-full">
                <Link
                  href={`/journey/${currentSpark.id}`}
                  className="flex-1 py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Play size={14} className="fill-current" />
                  <span>Replay Spark for Review</span>
                </Link>

                <button
                  type="button"
                  onClick={handleShuffleChallenge}
                  className="py-3 px-4 rounded-2xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-amber-300 text-xs md:text-sm font-black flex items-center gap-2 transition-all active:scale-95 shadow-xs"
                >
                  <Shuffle size={14} />
                  <span>Practice Another Spark</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= MODAL: RAPID MICRO-DRILL FOR DIRECT IN-CARD XP UNLOCK ================= */}
      <AnimatePresence>
        {isQuickDrillOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-gradient-to-br from-[#0B1528] via-[#0F1E3D] to-[#162D5A] border border-white/20 rounded-3xl p-6 md:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.6)] text-white space-y-5"
            >
              {/* MODAL HEADER */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FACC15] text-[#0A162B] flex items-center justify-center font-black shadow-md">
                    <Zap size={16} className="fill-current" />
                  </div>
                  <div>
                    <h4 className="text-base font-black text-white leading-tight">
                      Daily Challenge Micro-Drill
                    </h4>
                    <p className="text-xs text-amber-300 font-medium">
                      Spark: {currentSpark.title}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsQuickDrillOpen(false);
                    setSelectedAnswerIdx(null);
                    setIsAnswerSubmitted(false);
                  }}
                  className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:text-white border border-white/15"
                >
                  <X size={16} />
                </button>
              </div>

              {/* QUESTION BODY */}
              <div className="space-y-4">
                <p className="text-sm md:text-base font-bold text-white leading-relaxed">
                  {currentDrill.question}
                </p>

                {/* OPTIONS */}
                <div className="space-y-2.5">
                  {currentDrill.options.map((option, idx) => {
                    const isSelected = selectedAnswerIdx === idx;
                    let optionStyle =
                      "bg-white/5 border-white/15 hover:border-amber-400/60 hover:bg-white/10 text-slate-200";

                    if (isAnswerSubmitted) {
                      if (option.correct) {
                        optionStyle =
                          "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]";
                      } else if (isSelected && !option.correct) {
                        optionStyle = "bg-rose-500/20 border-rose-500 text-rose-300";
                      } else {
                        optionStyle = "bg-white/5 border-white/10 opacity-50";
                      }
                    } else if (isSelected) {
                      optionStyle = "bg-amber-400/20 border-amber-400 text-amber-300 font-bold shadow-xs";
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (!isAnswerSubmitted) {
                            setSelectedAnswerIdx(idx);
                          }
                        }}
                        className={`w-full p-3.5 rounded-2xl border text-left text-xs md:text-sm transition-all flex items-start gap-3 ${optionStyle}`}
                      >
                        <span className="w-5 h-5 rounded-full border border-white/25 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-amber-300">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <div className="flex-1">
                          <p>{option.text}</p>
                          {isAnswerSubmitted && option.explanation && (
                            <p className="text-[11px] mt-1 text-slate-300 font-medium leading-normal">
                              {option.explanation}
                            </p>
                          )}
                        </div>
                        {isAnswerSubmitted && option.correct && (
                          <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MODAL FOOTER */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-white/15">
                {!isAnswerSubmitted ? (
                  <button
                    type="button"
                    disabled={selectedAnswerIdx === null}
                    onClick={() => {
                      if (selectedAnswerIdx !== null) {
                        setIsAnswerSubmitted(true);
                      }
                    }}
                    className={`py-2.5 px-6 rounded-xl text-xs font-black transition-all ${
                      selectedAnswerIdx !== null
                        ? "bg-[#FACC15] text-[#0A162B] hover:bg-amber-300 cursor-pointer shadow-md"
                        : "bg-white/10 text-slate-500 border border-white/10 cursor-not-allowed"
                    }`}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClaimChallenge}
                    className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
                  >
                    <Trophy size={14} />
                    <span>Claim +{totalRewardXP} XP & Finish</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
