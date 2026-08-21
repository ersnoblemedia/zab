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
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/15 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.15)] text-white backdrop-blur-2xl transition-all duration-300">
      {/* AMBIENT SPECULAR ACCENT */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[24px]" />

      {/* HEADER: CLEAN iOS PILL BAR */}
      <div className="flex items-center justify-between relative z-10 mb-3.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-400/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
            <Crown size={13} className="text-amber-400" />
          </div>
          <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
            Word of the Day
          </span>
        </div>

        <span className="text-[10px] font-semibold text-slate-300 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full backdrop-blur-sm shadow-xs">
          {displayCategory}
        </span>
      </div>

      {/* VOCABULARY HIGHLIGHT AREA */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="space-y-1 min-w-0 flex-1">
          {/* YORUBA WORD */}
          <h4 className="text-2xl font-extrabold text-white tracking-tight leading-none truncate">
            {displayWord}
          </h4>

          {/* ENGLISH TRANSLATION */}
          <p className="text-sm font-bold text-amber-300 tracking-tight truncate">
            {displayMeaning}
          </p>

          {/* PHONETIC PRONUNCIATION */}
          <div className="pt-0.5">
            <span className="inline-block text-[11px] font-medium text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md font-mono">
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
            className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-90 border ${
              isSaved
                ? "bg-amber-400/20 border-amber-400/40 text-amber-300 shadow-sm"
                : "bg-white/5 hover:bg-white/15 border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            {isSaved ? <Check size={16} className="text-amber-300 stroke-[2.5]" /> : <Bookmark size={16} />}
          </button>

          <button
            type="button"
            onClick={handlePlay}
            aria-label="Listen to pronunciation"
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md ${
              isPlaying
                ? "bg-amber-400 text-[#0A162B] scale-105 shadow-[0_0_18px_rgba(250,204,21,0.5)] font-bold"
                : "bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30"
            }`}
          >
            <Volume2
              size={19}
              strokeWidth={2.3}
              className={`transition-transform duration-200 ${
                isPlaying ? "animate-pulse scale-110 text-[#0A162B]" : "text-white"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default WordOfTheDayCard;
