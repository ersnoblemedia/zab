"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  HelpCircle,
  ChevronRight,
  Flame,
  Music,
  Headphones,
  Lightbulb,
} from "lucide-react";
import { OweEarGymChallenge } from "@/types/owe";
import { OWE_EAR_GYM_CHALLENGES } from "@/data/oweStories";
import { playSuccessChime } from "@/lib/oweAudio";

export default function OweEarGym() {
  const [challenges] = useState<OweEarGymChallenge[]>(OWE_EAR_GYM_CHALLENGES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);
  const [showHint, setShowHint] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const currentChallenge = challenges[currentIndex];

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const handlePlayAudio = () => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    setIsPlayingAudio(true);

    const utterance = new SpeechSynthesisUtterance(currentChallenge.toneMarked || currentChallenge.yorubaAudioText);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    synthRef.current.speak(utterance);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    const isCorrect = currentChallenge.options[selectedOption].isCorrect;
    if (isCorrect) {
      playSuccessChime();
      setScore((prev) => prev + 25);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % challenges.length);
  };

  return (
    <div className="space-y-6">
      {/* HEADER WITH GAMIFIED STATS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b-2 border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-amber-200 px-3 py-1 rounded-full border border-amber-400">
              Interactive Ear Gym
            </span>
            <span className="text-xs text-slate-500 font-bold">Tone & Rhythm Workout</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
            Train Your Ear to Distinguish Yorùbá Tones
          </h2>
        </div>

        {/* STREAK & XP BADGES */}
        <div className="flex items-center gap-2">
          <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 border-2 border-amber-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md">
            <Zap size={16} className="fill-slate-950 text-slate-950" />
            <span>{score} XP</span>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-orange-400 to-rose-400 border-2 border-orange-500 text-white text-xs font-black flex items-center gap-1.5 shadow-md">
            <Flame size={16} className="fill-white text-white" />
            <span>{streak} Streak</span>
          </div>
        </div>
      </div>

      {/* CHALLENGE CARD */}
      <div className="rounded-3xl bg-white border-2 border-amber-200/90 p-6 sm:p-8 shadow-xl space-y-6 max-w-3xl mx-auto">
        {/* TOP STATUS */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-amber-950 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-400 shadow-xs">
            Challenge {currentIndex + 1} of {challenges.length} &bull; {currentChallenge.title}
          </span>

          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-amber-900 hover:text-amber-950 bg-amber-100/70 hover:bg-amber-200 px-3 py-1 rounded-xl transition-colors flex items-center gap-1 font-bold border border-amber-300"
          >
            <HelpCircle size={14} />
            <span>{showHint ? "Hide Hint" : "Need Hint?"}</span>
          </button>
        </div>

        {/* HINT POPUP */}
        {showHint && (
          <div className="p-4 rounded-2xl bg-sky-100 border-2 border-sky-300 text-sky-950 text-xs font-semibold shadow-xs flex items-start gap-2">
            <Lightbulb size={16} className="text-sky-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-black">Listening Hint: </span>
              <span>{currentChallenge.hint}</span>
            </div>
          </div>
        )}

        {/* BIG AUDIO LISTENING BOX */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 border-2 border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-sm">
          <div className="space-y-1">
            <div className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center justify-center sm:justify-start gap-1.5">
              <Headphones size={16} className="text-amber-700" />
              <span>Listen Closely to the Native Pronunciation</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-amber-950 tracking-tight">
              {currentChallenge.toneMarked}
            </h3>
          </div>

          <button
            onClick={handlePlayAudio}
            className={`px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shrink-0 shadow-md border-2 ${
              isPlayingAudio
                ? "bg-amber-400 text-slate-950 animate-bounce border-amber-500 scale-105"
                : "bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 border-amber-400"
            }`}
          >
            <Volume2 size={18} />
            <span>{isPlayingAudio ? "Listening..." : "Play Audio Clip"}</span>
          </button>
        </div>

        {/* QUESTION */}
        <p className="text-lg font-black text-slate-950 leading-snug">
          {currentChallenge.question}
        </p>

        {/* OPTIONS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentChallenge.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = opt.isCorrect;

            let btnStyle = "bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-xs";
            if (isSubmitted) {
              if (isCorrect) {
                btnStyle = "bg-emerald-200 border-emerald-400 text-emerald-950 font-black ring-2 ring-emerald-300 shadow-md";
              } else if (isSelected && !isCorrect) {
                btnStyle = "bg-rose-200 border-rose-400 text-rose-950 font-black ring-2 ring-rose-300 shadow-md";
              }
            } else if (isSelected) {
              btnStyle = "bg-amber-200 border-amber-400 text-amber-950 font-black ring-2 ring-amber-300 shadow-md";
            }

            return (
              <button
                key={idx}
                onClick={() => {
                  if (!isSubmitted) setSelectedOption(idx);
                }}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-3 ${btnStyle}`}
              >
                <div className="space-y-1">
                  <div className="text-sm sm:text-base font-black">{opt.label}</div>
                  {opt.subtext && <div className="text-xs text-slate-600 font-medium">{opt.subtext}</div>}
                </div>
                {isSubmitted && isCorrect && <CheckCircle2 size={20} className="text-emerald-700 shrink-0 mt-0.5" />}
                {isSubmitted && isSelected && !isCorrect && <XCircle size={20} className="text-rose-700 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {/* SUBMIT / EXPLANATION / NEXT */}
        <div className="pt-2">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md border-2 border-amber-400"
            >
              Verify My Ear &bull; Check Answer
            </button>
          ) : (
            <div className="space-y-4">
              <div className={`p-5 rounded-2xl text-xs sm:text-sm font-semibold border-2 ${
                currentChallenge.options[selectedOption!].isCorrect
                  ? "bg-emerald-100 border-emerald-400 text-emerald-950 shadow-sm"
                  : "bg-rose-100 border-rose-400 text-rose-950 shadow-sm"
              }`}>
                <div className="font-black text-sm sm:text-base mb-1 flex items-center gap-1.5">
                  {currentChallenge.options[selectedOption!].isCorrect && <CheckCircle2 size={18} className="text-emerald-700" />}
                  <span>{currentChallenge.options[selectedOption!].isCorrect ? "Excellent Ear! (+25 XP)" : "Almost! Listen closely to the tone pitch:"}</span>
                </div>
                <p className="text-slate-800">{currentChallenge.explanation}</p>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md border-2 border-emerald-400"
              >
                <span>Next Ear Gym Challenge</span>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
