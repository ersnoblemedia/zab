"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Play,
  Award,
  Volume2,
  Sun,
  Moon,
  Sparkles,
  Crown,
  Flame,
  Zap,
  X,
  Star,
  Trophy,
  Headphones,
  CheckCircle2,
  Clock,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardBottomSheet from "../interaction/DashboardBottomSheet";

interface ContinueLearningCardProps {
  journey?: {
    id: string;
    title: string;
    duration: string;
    stepsCount: number;
    imageUrl?: string;
  };
}

type DetailTab = "audio" | "culture" | "vocab" | "rewards";

export default function ContinueLearningCard({ journey }: ContinueLearningCardProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<DetailTab>("audio");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [hasClaimedWarmup, setHasClaimedWarmup] = useState(false);
  const [showXpCelebration, setShowXpCelebration] = useState(false);

  // Time of day greeting
  const [timeGreeting, setTimeGreeting] = useState("Ẹ kú alẹ́ o!");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setTimeGreeting("Ẹ kú àárọ̀ o!");
    } else if (hour >= 12 && hour < 17) {
      setTimeGreeting("Ẹ kú ìsọ̀sán o!");
    } else if (hour >= 17 && hour < 21) {
      setTimeGreeting("Ẹ kú ìrọ̀lẹ́ o!");
    } else {
      setTimeGreeting("Ẹ kú alẹ́ o!");
    }

    const claimedDate = localStorage.getItem("zabbot_daily_warmup_claimed");
    const today = new Date().toDateString();
    if (claimedDate === today) {
      setHasClaimedWarmup(true);
    }
  }, []);

  // Web Audio tone synthesizer for Dò-Re-Mí pitch previews
  const playToneSound = (pitch: "low" | "mid" | "high" | "phrase") => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (pitch === "low") {
        playFreq(ctx, 130.81, 0.35, "sine");
      } else if (pitch === "mid") {
        playFreq(ctx, 164.81, 0.35, "sine");
      } else if (pitch === "high") {
        playFreq(ctx, 220.0, 0.35, "sine");
      } else {
        setIsPlayingAudio(true);
        playFreq(ctx, 164.81, 0.22, "triangle", 0);
        playFreq(ctx, 220.0, 0.25, "sine", 0.2);
        playFreq(ctx, 220.0, 0.25, "sine", 0.44);
        playFreq(ctx, 130.81, 0.4, "sine", 0.7);
        setTimeout(() => setIsPlayingAudio(false), 1200);
      }
    } catch {
      setIsPlayingAudio(false);
    }
  };

  const playFreq = (
    ctx: AudioContext,
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    delay = 0
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + delay + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  };

  const claimDailyWarmup = () => {
    if (hasClaimedWarmup) return;
    setHasClaimedWarmup(true);
    setShowXpCelebration(true);
    localStorage.setItem("zabbot_daily_warmup_claimed", new Date().toDateString());

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        playFreq(ctx, 220, 0.12, "triangle", 0);
        playFreq(ctx, 277.18, 0.12, "triangle", 0.1);
        playFreq(ctx, 329.63, 0.3, "triangle", 0.2);
      }
    } catch {}

    setTimeout(() => {
      setShowXpCelebration(false);
    }, 2200);
  };

  const journeyTitle = journey?.title || "Yorùbá Foundations: Essential Greetings";
  const journeyId = journey?.id || "1";
  const stepsCount = journey?.stepsCount || 10;
  const currentStep = 7;
  const completedSteps = Math.min(currentStep - 1, stepsCount);
  const progressPercent = Math.round((completedSteps / stepsCount) * 100);
  const displayImage = journey?.imageUrl || "/lessons/greetings-1.png";

  return (
    <>
      {/* =========================================================================
          EYE-FRIENDLY, HIGH-FOCUS LEARNING HERO CARD (CALM TWILIGHT PALETTE)
         ========================================================================= */}
      <section
        id="dashboard-hero-section"
        className="relative group rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-[#0C1832]/95 via-[#102245]/95 to-[#162C58]/95 backdrop-blur-2xl border border-white/15 ring-1 ring-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden text-white transition-all duration-300"
      >
        {/* SOFT, EYE-FRIENDLY AMBIENT LIGHTING (LOW-GLARE ATMOSPHERIC ACCENTS) */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-amber-400/15 via-amber-300/10 to-transparent blur-3xl pointer-events-none z-0" />
        <div className="absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-gradient-to-tr from-sky-400/15 via-indigo-500/10 to-transparent blur-3xl pointer-events-none z-0" />

        {/* SPECULAR TOP HIGHLIGHT & INNER GLOW */}
        <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[32px]" />

        {/* XP TOAST CELEBRATION */}
        <AnimatePresence>
          {showXpCelebration && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="absolute top-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-xs shadow-xl border border-amber-300"
            >
              <Zap size={16} className="fill-current" />
              <span>+25 XP Daily Warm-up Claimed!</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-6 lg:gap-8">
          
          {/* =========================================================================
              LEFT: CLEAN LEARNING POSTER WITH PROGRESS & AUDIO
             ========================================================================= */}
          <div className="relative shrink-0 w-full md:w-60 lg:w-64 h-52 md:h-auto min-h-[210px] rounded-[22px] overflow-hidden border border-white/15 shadow-lg group/img bg-slate-900 flex flex-col justify-between p-4">
            <img
              src={displayImage}
              alt={journeyTitle}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover/img:scale-105"
            />
            {/* Soft Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/40 pointer-events-none" />

            {/* TOP BAR: STEP BADGE & AUDIO */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-xl border border-white/20 text-xs font-black text-amber-300 shadow-sm">
                Step {currentStep}
              </span>

              <button
                type="button"
                onClick={() => playToneSound("phrase")}
                title="Listen to audio pronunciation"
                className={`p-2 rounded-full backdrop-blur-md border transition-all active:scale-95 shadow-sm ${
                  isPlayingAudio
                    ? "bg-amber-400 text-slate-950 border-amber-300"
                    : "bg-slate-900/80 hover:bg-slate-900 text-slate-200 border-white/20 hover:text-amber-300"
                }`}
              >
                <Volume2 size={14} className={isPlayingAudio ? "animate-bounce" : ""} />
              </button>
            </div>

            {/* BOTTOM PROGRESS */}
            <div className="relative z-10 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-white">
                <span className="font-semibold text-slate-300">Progress</span>
                <span className="font-black text-amber-300">{progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-xs p-0.5 border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full shadow-xs transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* =========================================================================
              RIGHT: UNCLUTTERED CARD DETAILS (HIGH-CONTRAST & EYE-FRIENDLY)
             ========================================================================= */}
          <div className="flex-1 flex flex-col justify-between space-y-4 py-0.5 min-w-0">
            
            {/* TOP BAR: GREETING, STREAK & WARM-UP */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300 backdrop-blur-md">
                    <Sun size={13} className="text-amber-400 fill-amber-400" />
                    <span>{timeGreeting}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-xs font-bold text-amber-300 backdrop-blur-md">
                    <Flame size={13} className="text-amber-400 fill-amber-400" />
                    <span>7d Streak</span>
                  </span>
                </div>

                {!hasClaimedWarmup && (
                  <button
                    type="button"
                    onClick={claimDailyWarmup}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400 hover:bg-amber-300 border border-amber-300 text-slate-950 text-xs font-black shadow-md transition-all active:scale-95"
                  >
                    <Zap size={12} className="fill-current" />
                    <span>Claim +25 XP</span>
                  </button>
                )}
              </div>

              {/* CARD TITLE & SUBTITLE */}
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight leading-tight">
                  {journeyTitle}
                </h1>
                <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1.5 leading-relaxed">
                  Master everyday Yorùbá greetings, honorific tokens (
                  <span className="text-amber-300 font-extrabold bg-amber-400/15 px-1.5 py-0.5 rounded border border-amber-400/30">Ẹ</span> vs{" "}
                  <span className="text-sky-300 font-bold bg-sky-400/15 px-1.5 py-0.5 rounded border border-sky-400/30">O</span>
                  ), and musical tone contours.
                </p>
              </div>
            </div>

            {/* STATS ROW (CLEAN, BALANCED & SOFT CONTRAST) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Step</span>
                <span className="text-xs sm:text-sm font-extrabold text-white">Step {currentStep} of {stepsCount}</span>
              </div>
              <div className="space-y-0.5 border-l border-white/10 pl-3 sm:pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Topic Focus</span>
                <span className="text-xs sm:text-sm font-extrabold text-white truncate block">Salutations</span>
              </div>
              <div className="space-y-0.5 border-l border-white/10 pl-3 sm:pl-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Completion</span>
                <span className="text-xs sm:text-sm font-extrabold text-amber-300">{progressPercent}%</span>
              </div>
            </div>

            {/* ACTION ROW: FOCUSED PRIMARY BUTTON + SECONDARY ACTION */}
            <div className="flex items-center gap-3 pt-1">
              <Link
                href={`/journey/${journeyId}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-xs sm:text-sm shadow-[0_4px_20px_rgba(251,191,36,0.3)] transition-all active:scale-95 group/btn"
              >
                <Play size={14} className="fill-slate-950" />
                <span>Continue Step {currentStep}</span>
                <ArrowRight size={15} className="group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={() => setIsDetailsModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs shadow-sm transition-all active:scale-95 border border-white/15"
              >
                <SlidersHorizontal size={14} className="text-amber-400" />
                <span>Inspect Toolkits</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          HIGH-END iOS TOOLKIT INSPECTION MODAL (FINANCE STYLE MODAL)
         ========================================================================= */}
      <AnimatePresence>
        {isDetailsModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl text-slate-900 space-y-6"
            >
              {/* MODAL HEADER */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <SlidersHorizontal size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black tracking-tight text-slate-900">
                      Module Toolkits & Insights
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {journeyTitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* TOOLKIT SELECTOR TABS */}
              <div className="grid grid-cols-4 gap-2 p-1 bg-slate-100 rounded-2xl text-xs font-extrabold">
                <button
                  type="button"
                  onClick={() => setActiveDetailTab("audio")}
                  className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeDetailTab === "audio"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Headphones size={14} className={activeDetailTab === "audio" ? "text-amber-400" : ""} />
                  <span className="hidden sm:inline">Tones</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveDetailTab("culture")}
                  className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeDetailTab === "culture"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BookOpen size={14} className={activeDetailTab === "culture" ? "text-amber-400" : ""} />
                  <span className="hidden sm:inline">Lore</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveDetailTab("vocab")}
                  className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeDetailTab === "vocab"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Star size={14} className={activeDetailTab === "vocab" ? "text-amber-400" : ""} />
                  <span className="hidden sm:inline">Phrases</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveDetailTab("rewards")}
                  className={`py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeDetailTab === "rewards"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Trophy size={14} className={activeDetailTab === "rewards" ? "text-amber-400" : ""} />
                  <span className="hidden sm:inline">Relic</span>
                </button>
              </div>

              {/* TAB CONTENT DISPLAY */}
              <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
                {activeDetailTab === "audio" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
                      <span>Interactive Pitch Synthesizer:</span>
                      <span className="text-amber-300 font-bold">Target: "Ẹ kú àárọ̀"</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => playToneSound("low")}
                        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-center transition-all active:scale-95"
                      >
                        <span className="font-extrabold text-sky-300 block text-xs">Dò (\ Low)</span>
                        <span className="text-[10px] text-slate-400 font-medium">131 Hz</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playToneSound("mid")}
                        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-center transition-all active:scale-95"
                      >
                        <span className="font-extrabold text-amber-300 block text-xs">Re (— Mid)</span>
                        <span className="text-[10px] text-slate-400 font-medium">165 Hz</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playToneSound("high")}
                        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-center transition-all active:scale-95"
                      >
                        <span className="font-extrabold text-rose-300 block text-xs">Mí (/ High)</span>
                        <span className="text-[10px] text-slate-400 font-medium">220 Hz</span>
                      </button>
                    </div>
                  </div>
                )}

                {activeDetailTab === "culture" && (
                  <div className="space-y-2 text-xs text-slate-200 leading-relaxed">
                    <span className="font-extrabold text-amber-300 text-sm block">Yorùbá Honorific Rule (Ẹ̀bọ̀ Ọ̀wọ̀):</span>
                    <p>
                      Always prefix greetings with <strong className="text-amber-300">"Ẹ"</strong> when addressing elders, parents, or mentors (<em className="text-white font-medium">"Ẹ kú àárọ̀ o, Màámi!"</em>). For peers and younger individuals, simply use <em className="text-white font-medium">"Kú àárọ̀ o!"</em>.
                    </p>
                  </div>
                )}

                {activeDetailTab === "vocab" && (
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-amber-300 block">Core Salutation Vocabulary:</span>
                    <div className="grid grid-cols-2 gap-2 text-xs text-center">
                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                        <span className="font-extrabold text-white block">Ẹ kú àárọ̀</span>
                        <span className="text-[10px] text-slate-400 font-medium">Good Morning</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                        <span className="font-extrabold text-white block">Ẹ kú ìsọ̀sán</span>
                        <span className="text-[10px] text-slate-400 font-medium">Good Afternoon</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                        <span className="font-extrabold text-white block">Ẹ kú ìrọ̀lẹ́</span>
                        <span className="text-[10px] text-slate-400 font-medium">Good Evening</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                        <span className="font-extrabold text-white block">O d'àárọ̀</span>
                        <span className="text-[10px] text-slate-400 font-medium">Goodnight</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeDetailTab === "rewards" && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-amber-300 font-bold shrink-0">
                      <Crown size={20} />
                    </div>
                    <div>
                      <p className="font-black text-white text-sm">Adé Ọlọ́lá (Honor Crown)</p>
                      <p className="text-xs text-slate-400">Unlocks automatically upon finishing Step {currentStep} with 90%+ accuracy.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* MODAL FOOTER */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  Close
                </button>

                <Link
                  href={`/journey/${journeyId}`}
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#FACC15] hover:bg-amber-400 text-[#0A162B] font-black text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <Play size={14} className="fill-[#0A162B]" />
                  <span>Start Step {currentStep}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* iOS CURRICULUM BOTTOM SHEET */}
      <DashboardBottomSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        title={journeyTitle}
        subtitle="Foundational Yorùbá Mastery Track"
      >
        <div className="space-y-4 text-sm text-slate-200">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-300 font-semibold">
              <span>Track Mastery</span>
              <span className="text-amber-400 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-400">
              Completed {completedSteps} of {stepsCount} steps in this track.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Curriculum Modules:
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span className="line-through">1. Yorùbá Alphabet & Tone Marks (Dò-Re-Mí)</span>
              </li>
              <li className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span className="line-through">2. Consonant Phonology (Gb, Kp, Ṣ, Ọ, Ẹ)</span>
              </li>
              <li className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-200 font-semibold">
                <BookOpen size={16} className="text-amber-400 shrink-0" />
                <span>3. Everyday Salutations & Respect (Active • Step {currentStep})</span>
              </li>
              <li className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400">
                <Clock size={16} className="text-slate-500 shrink-0" />
                <span>4. Family Titles & Kinship Terms</span>
              </li>
              <li className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400">
                <Clock size={16} className="text-slate-500 shrink-0" />
                <span>5. Numbers & Market Math</span>
              </li>
            </ul>
          </div>

          <div className="pt-2">
            <Link
              href={`/journey/${journeyId}`}
              onClick={() => setIsSheetOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FACC15] text-[#0B1528] font-bold text-xs uppercase tracking-wider hover:bg-yellow-300 transition-colors shadow-md"
            >
              <Play size={14} className="fill-[#0B1528]" />
              <span>Launch Step {currentStep}</span>
            </Link>
          </div>
        </div>
      </DashboardBottomSheet>
    </>
  );
}



