"use client";

import React, { useState } from "react";
import { Volume2, Crown, Check, Bookmark } from "lucide-react";

interface WordOfTheDayProps {
  word?: {
    word?: string;
    meaning?: string;
    phonetic?: string;
    category?: string;
    example?: string;
    exampleEnglish?: string;
  } | null;
}

export function WordOfTheDayCard({ word }: WordOfTheDayProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const displayWord = word?.word || "Ẹ káàrọ̀";
  const displayMeaning = word?.meaning || "Good Morning";
  const displayPhonetic = word?.phonetic || "Eh kah-ah-roh";
  const displayCategory = word?.category || "Greeting";

  const handlePlay = () => {
    if (isPlaying) return;
    setIsPlaying(true);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(displayWord);
      utterance.rate = 0.85;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlaying(false), 900);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/10 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.25)] text-white backdrop-blur-xl transition-all duration-200">
      {/* SUBTLE AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER: CLEAN TITLE ROW */}
      <div className="flex items-center justify-between relative z-10 mb-3.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-white/10 border border-white/10 text-amber-300 flex items-center justify-center shrink-0">
            <Crown size={12} className="text-amber-300" />
          </div>
          <span className="text-xs font-bold text-amber-300 tracking-tight">
            Word of the Day
          </span>
        </div>

        <span className="text-[10px] font-semibold text-slate-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
          {displayCategory}
        </span>
      </div>

      {/* VOCABULARY HIGHLIGHT AREA */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="space-y-1 min-w-0 flex-1">
          {/* YORUBA WORD */}
          <h4 className="text-2xl font-black text-white tracking-tight leading-none truncate">
            {displayWord}
          </h4>

          {/* ENGLISH TRANSLATION */}
          <p className="text-sm font-bold text-amber-300 tracking-tight truncate">
            {displayMeaning}
          </p>

          {/* PHONETIC PRONUNCIATION */}
          <div className="pt-0.5">
            <span className="inline-block text-[11px] font-medium text-slate-400 bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded-md font-mono">
              /{displayPhonetic}/
            </span>
          </div>
        </div>

        {/* AUDIO & SAVE ACTION CONTROLS */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSaved(!isSaved)}
            aria-label={isSaved ? "Saved to notebook" : "Save word to notebook"}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150 active:scale-95 border ${
              isSaved
                ? "bg-amber-400/20 border-amber-400/40 text-amber-300 shadow-xs"
                : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            {isSaved ? <Check size={14} className="text-amber-300" /> : <Bookmark size={14} />}
          </button>

          <button
            type="button"
            onClick={handlePlay}
            aria-label="Listen to pronunciation"
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150 active:scale-95 ${
              isPlaying
                ? "bg-amber-400 text-slate-950 shadow-xs font-bold"
                : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
            }`}
          >
            <Volume2
              size={15}
              className={`transition-transform duration-150 ${
                isPlaying ? "animate-pulse scale-105 text-slate-950" : "text-white"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default WordOfTheDayCard;
