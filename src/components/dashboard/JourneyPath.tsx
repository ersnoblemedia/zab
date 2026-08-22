"use client";

import React, { useState } from "react";
import {
  Check,
  Lock,
  Play,
  Volume2,
  Zap,
  RotateCcw,
  X,
  Award,
  ChevronRight,
  BookOpen,
  HelpCircle,
  Flame,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface JourneyPathStep {
  id: string;
  title: string;
  status: "completed" | "active" | "locked" | "COMPLETED" | "CURRENT" | "LOCKED";
  duration?: string;
  xp?: number;
  sparksCount?: number;
  description?: string;
  yorubaPhrase?: string;
  phonetic?: string;
  translation?: string;
  toneMelody?: "doremi" | "mido" | "remifa";
}

interface JourneyPathProps {
  steps?: JourneyPathStep[];
  sparks?: any;
  onStepComplete?: (stepId: string) => void;
}

const DEFAULT_STEP_DETAILS: Record<
  string,
  {
    yorubaPhrase: string;
    phonetic: string;
    translation: string;
    culturalNote: string;
    tonePattern: string;
    options: string[];
    correctOption: number;
  }
> = {
  "say-hello": {
    yorubaPhrase: "Ẹ kú àárọ̀ o!",
    phonetic: "Eh-koo-ah-rah-oh",
    translation: "Good morning! (Respectful / Plural)",
    culturalNote:
      "Adding 'Ẹ' at the beginning signifies deep respect for elders, strangers, or a group of people.",
    tonePattern: "Dò - Re - Mí - Dò",
    options: ["Good morning (Respectful)", "Good evening", "How much is this?", "Thank you very much"],
    correctOption: 0,
  },
  "show-you-care": {
    yorubaPhrase: "Ẹ ẹ̀ṣẹ́ o, báwo ni?",
    phonetic: "Eh-eh-sheh-oh, bah-woh-nee?",
    translation: "Thank you, how are things?",
    culturalNote:
      "'Báwo ni' is the most ubiquitous conversational greeting across modern and traditional Yorùbá communities.",
    tonePattern: "Re - Mí - Dò - Re",
    options: ["Where are you going?", "Thank you, how are things?", "Please sit down", "Good night"],
    correctOption: 1,
  },
  introductions: {
    yorubaPhrase: "Orúkọ mi ni Bola.",
    phonetic: "Oh-roo-kaw mee nee Boh-lah",
    translation: "My name is Bola.",
    culturalNote:
      "In Yorùbá culture, names carry heavy ancestral meaning and are chosen based on the circumstances of birth.",
    tonePattern: "Re - Mí - Dò - Mí",
    options: ["I am from Lagos", "My name is Bola", "I am happy to meet you", "Welcome to my home"],
    correctOption: 1,
  },
  "numbers-1-10": {
    yorubaPhrase: "Ọ̀kan, Èjì, Ẹ̀ta, Ẹ̀rin, Àrún",
    phonetic: "Aw-kan, Eh-jee, Eh-tah, Eh-reen, Ah-roon",
    translation: "One, Two, Three, Four, Five",
    culturalNote:
      "The Yorùbá vigesimal numbering system utilizes both additive and subtractive mathematical formulas.",
    tonePattern: "Dò - Dò - Dò - Dò - Mí",
    options: ["Counting 1 through 5", "Days of the week", "Colors of the rainbow", "Family members"],
    correctOption: 0,
  },
};

export default function JourneyPath({ steps, sparks, onStepComplete }: JourneyPathProps) {
  const rawItems = steps || sparks || [];
  
  const [localSteps, setLocalSteps] = useState<JourneyPathStep[]>(() => {
    if (rawItems.length > 0) {
      return rawItems.map((item: any, idx: number) => {
        const rawStatus = (item.status || (idx === 0 ? "completed" : idx === 1 ? "active" : "locked")).toLowerCase();
        return {
          id: item.id || `step-${idx + 1}`,
          title: item.title || `Step ${idx + 1}`,
          status: rawStatus === "current" ? "active" : rawStatus,
          duration: item.duration || "10 min",
          xp: item.xp || (idx === 0 ? 50 : idx === 1 ? 100 : 150),
          sparksCount: item.sparksCount || 3,
        };
      });
    }
    return [
      { id: "say-hello", title: "Say Hello (Ẹ kú àárọ̀)", status: "completed", duration: "10 min", xp: 50 },
      { id: "show-you-care", title: "Show You Care (Ẹ ẹ̀ṣẹ́)", status: "active", duration: "10 min", xp: 100 },
      { id: "introductions", title: "Introductions (Orúkọ mi ni...)", status: "locked", duration: "10 min", xp: 150 },
      { id: "numbers-1-10", title: "Numbers 1-10 (Ọ̀kan, Èjì...)", status: "locked", duration: "15 min", xp: 200 },
    ];
  });

  const [activePracticeStep, setActivePracticeStep] = useState<JourneyPathStep | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [awardedXpToast, setAwardedXpToast] = useState<number | null>(null);

  // Play Web Audio Tone for pronunciation simulation
  const playToneDemo = (stepId: string) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      setIsPlayingAudio(true);

      const playTone = (freq: number, startTime: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.2, startTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = ctx.currentTime;
      playTone(164.81, now, 0.25); // Mid (Re)
      playTone(220.0, now + 0.25, 0.3); // High (Mí)
      playTone(130.81, now + 0.55, 0.35); // Low (Dò)

      setTimeout(() => setIsPlayingAudio(false), 1000);
    } catch {
      setIsPlayingAudio(false);
    }
  };

  const handleOpenStep = (step: JourneyPathStep) => {
    if (step.status === "locked") return;
    setActivePracticeStep(step);
    setSelectedQuizAnswer(null);
    setQuizSubmitted(false);
  };

  const handleCompletePractice = (stepId: string) => {
    setLocalSteps((prev) =>
      prev.map((s, idx) => {
        if (s.id === stepId) {
          return { ...s, status: "completed" };
        }
        // Unlock next step
        const currentIndex = prev.findIndex((item) => item.id === stepId);
        if (idx === currentIndex + 1 && s.status === "locked") {
          return { ...s, status: "active" };
        }
        return s;
      })
    );

    const earnedXp = activePracticeStep?.xp || 100;
    setAwardedXpToast(earnedXp);

    if (onStepComplete) {
      onStepComplete(stepId);
    }

    setTimeout(() => {
      setAwardedXpToast(null);
      setActivePracticeStep(null);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* SECTION TITLE & STATS BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Journey Steps & Milestones</span>
            <span className="text-xs font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full">
              {localSteps.filter((s) => s.status === "completed").length} / {localSteps.length} Complete
            </span>
          </h3>
          <p className="text-xs text-slate-400 pt-0.5">
            Progress sequentially through tonal drills, vocabulary quizzes, and speech synthesis.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-bold text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <Zap size={13} className="text-amber-400 fill-amber-400" />
            <span>
              +{localSteps.reduce((acc, curr) => acc + (curr.xp || 50), 0)} Total XP
            </span>
          </span>
        </div>
      </div>

      {/* STEP LIST */}
      <div className="space-y-3.5">
        {localSteps.map((step, idx) => {
          const isCompleted = step.status === "completed";
          const isActive = step.status === "active";
          const isLocked = step.status === "locked";

          return (
            <div
              key={step.id || idx}
              onClick={() => !isLocked && handleOpenStep(step)}
              className={`group relative overflow-hidden rounded-2xl border p-4 sm:p-5 transition-all duration-200 flex items-center justify-between gap-4 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/20 via-[#1A2E56] to-[#122144] border-amber-400/60 shadow-[0_8px_25px_rgba(250,204,21,0.15)] ring-1 ring-amber-400/30 cursor-pointer"
                  : isCompleted
                  ? "bg-gradient-to-r from-emerald-500/15 via-[#132347] to-[#0F1B38] border-emerald-400/30 text-white cursor-pointer hover:border-emerald-400/50"
                  : "bg-white/[0.03] border-white/10 text-slate-400 cursor-not-allowed opacity-80"
              }`}
            >
              {/* LEFT ICON & STEP INFO */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-black shadow-xs transition-transform duration-200 ${
                    isCompleted
                      ? "bg-emerald-400 text-slate-950 font-bold"
                      : isActive
                      ? "bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(250,204,21,0.4)] group-hover:scale-105"
                      : "bg-white/10 text-slate-400 border border-white/10"
                  }`}
                >
                  {isCompleted ? (
                    <Check size={20} strokeWidth={2.8} />
                  ) : isActive ? (
                    <Play size={18} className="fill-current ml-0.5" />
                  ) : (
                    <Lock size={16} />
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Step {idx + 1}
                    </span>
                    {isActive && (
                      <span className="px-2 py-0.2 rounded-full bg-amber-400/20 border border-amber-400/30 text-[9px] font-black text-amber-300 animate-pulse">
                        Current Objective
                      </span>
                    )}
                    {isCompleted && (
                      <span className="px-2 py-0.2 rounded-full bg-emerald-400/20 border border-emerald-400/30 text-[9px] font-bold text-emerald-300">
                        Mastered
                      </span>
                    )}
                  </div>

                  <h4 className="font-extrabold text-sm sm:text-base text-white truncate group-hover:text-amber-200 transition-colors">
                    {step.title}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span>{step.duration || "10 min"}</span>
                    <span>•</span>
                    <span className="text-amber-300 font-semibold">+{step.xp || 50} XP</span>
                  </div>
                </div>
              </div>

              {/* RIGHT ACTION BUTTON */}
              <div className="shrink-0">
                {isActive && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenStep(step);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                  >
                    <span>Launch Step</span>
                    <ChevronRight size={14} />
                  </button>
                )}

                {isCompleted && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenStep(step);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white font-bold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw size={12} className="text-emerald-400" />
                    <span>Practice Again</span>
                  </button>
                )}

                {isLocked && (
                  <span className="text-[11px] font-medium text-slate-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg">
                    Locked
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          STEP INTERACTIVE PRACTICE MODAL (Tonal synth + Quiz + XP)
         ========================================================================= */}
      <AnimatePresence>
        {activePracticeStep && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg bg-[#0F1E3D] border border-white/20 rounded-[28px] p-6 text-white shadow-2xl space-y-5 overflow-hidden"
            >
              {/* TOP HEADER */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white leading-tight">
                      {activePracticeStep.title}
                    </h3>
                    <p className="text-xs text-slate-400">Interactive Tonal & Vocabulary Module</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePracticeStep(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* VOCABULARY & AUDIO CARD */}
              {(() => {
                const details =
                  DEFAULT_STEP_DETAILS[activePracticeStep.id] ||
                  DEFAULT_STEP_DETAILS["say-hello"];

                return (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Target Yorùbá Phrase
                        </span>
                        <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                          {details.tonePattern}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h4 className="text-2xl font-black text-white">{details.yorubaPhrase}</h4>
                          <p className="text-xs text-amber-200/90 font-mono">/{details.phonetic}/</p>
                          <p className="text-xs text-slate-300 font-medium pt-1">
                            "{details.translation}"
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => playToneDemo(activePracticeStep.id)}
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-90 shadow-md ${
                            isPlayingAudio
                              ? "bg-amber-400 text-slate-950 scale-105"
                              : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
                          }`}
                          aria-label="Play tone audio"
                        >
                          <Volume2 size={20} className={isPlayingAudio ? "animate-pulse" : ""} />
                        </button>
                      </div>

                      <p className="text-[11px] text-slate-400 bg-black/20 p-2.5 rounded-xl border border-white/5 leading-relaxed">
                        <strong className="text-slate-300">Cultural Insight:</strong>{" "}
                        {details.culturalNote}
                      </p>
                    </div>

                    {/* MINI QUIZ CHECK */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <HelpCircle size={14} className="text-amber-400" />
                        <span>Quick Comprehension Check: What is the meaning?</span>
                      </p>

                      <div className="grid grid-cols-1 gap-2">
                        {details.options.map((opt, oIdx) => {
                          const isSelected = selectedQuizAnswer === oIdx;
                          const isCorrect = oIdx === details.correctOption;

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setSelectedQuizAnswer(oIdx);
                                setQuizSubmitted(true);
                              }}
                              className={`w-full p-3 rounded-xl text-left text-xs font-bold transition-all border flex items-center justify-between ${
                                quizSubmitted
                                  ? isCorrect
                                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                                    : isSelected
                                    ? "bg-rose-500/20 border-rose-400 text-rose-200"
                                    : "bg-white/5 border-white/10 text-slate-400 opacity-60"
                                  : isSelected
                                  ? "bg-amber-400/20 border-amber-400 text-amber-200"
                                  : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-300"
                              }`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && isCorrect && (
                                <Check size={16} className="text-emerald-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* COMPLETE BUTTON */}
                    <div className="pt-2 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActivePracticeStep(null)}
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 font-bold text-xs transition-colors"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCompletePractice(activePracticeStep.id)}
                        className="flex-1 py-3 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        <Zap size={14} className="fill-slate-950" />
                        <span>Complete Step (+{activePracticeStep.xp || 50} XP)</span>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* XP TOAST CELEBRATION */}
      <AnimatePresence>
        {awardedXpToast !== null && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-10 right-10 z-[200] bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 px-6 py-3.5 rounded-2xl shadow-2xl font-black text-sm flex items-center gap-2.5 border border-yellow-200"
          >
            <Award size={18} className="text-slate-950" />
            <span>Mastery Unlocked! +{awardedXpToast} XP Awarded</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

