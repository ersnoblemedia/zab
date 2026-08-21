"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Award,
  Zap,
  Crown,
  Volume2,
  Bot,
  Target,
  Trophy,
  Star,
  Activity,
  Layers,
  ChevronRight,
} from "lucide-react";

interface ParaGamifiedVisualBarProps {
  score?: number;
  activePhraseYoruba?: string;
  isEvaluating?: boolean;
}

export default function ParaGamifiedVisualBar({
  score = 92,
  activePhraseYoruba = "Ẹ n lẹ́ o",
  isEvaluating = false,
}: ParaGamifiedVisualBarProps) {
  const [comboMultiplier, setComboMultiplier] = useState(3);
  const [dailyXp, setDailyXp] = useState(240);
  const maxDailyXp = 350;
  const accuracyStreak = 7;

  // Visual tones ladder notes
  const toneLadder = [
    { tone: "High (Ó / Mí)", note: "Do-Re-Mi: Mí", color: "bg-rose-400 text-rose-950 border-rose-300", contour: "↗ Rising Pitch" },
    { tone: "Mid (O / Re)", note: "Do-Re-Mi: Re", color: "bg-amber-400 text-amber-950 border-amber-300", contour: "→ Flat Pitch" },
    { tone: "Low (Ò / Dò)", note: "Do-Re-Mi: Dò", color: "bg-sky-400 text-sky-950 border-sky-300", contour: "↘ Falling Pitch" },
  ];

  return (
    <div className="rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-amber-200/90 p-4 sm:p-5 shadow-lg space-y-4">
      {/* TOP ROW: PÀRÀ MASCOT COACH, ACCURACY METER & COMBO STREAK */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* LEFT: PÀRÀ MASCOT COACH & LEVEL (5 cols) */}
        <div className="md:col-span-5 flex items-center gap-3.5">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 border-2 border-amber-300 flex flex-col items-center justify-center text-slate-950 shadow-md">
              <Bot size={26} className="text-slate-950" />
              <span className="text-[9px] font-black uppercase tracking-tighter text-amber-950">
                Pàrà AI
              </span>
            </div>
            {/* PULSING LIVE BADGE */}
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </div>
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  Master Pronunciation Coach
                </span>
                <span className="text-[10px] font-black text-amber-950 bg-amber-200 px-2 py-0.5 rounded-full shrink-0 border border-amber-300">
                  Tier 2
                </span>
              </div>
              <span className="text-xs font-black text-amber-900 shrink-0">
                {dailyXp}/{maxDailyXp} XP
              </span>
            </div>

            {/* XP PROGRESS BAR */}
            <div className="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden p-0.5 border border-amber-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(dailyXp / maxDailyXp) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 rounded-full shadow-sm"
              />
            </div>
            <p className="text-[10px] font-semibold text-slate-500">
              {accuracyStreak} Perfect pitch recordings in a row!
            </p>
          </div>
        </div>

        {/* CENTER: COMBO MULTIPLIER & ACCURACY STREAK (4 cols) */}
        <div className="md:col-span-4 bg-gradient-to-r from-amber-50 to-orange-50/60 rounded-2xl p-3 border border-amber-200/80 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center font-black shadow-md border border-orange-400 shrink-0 animate-pulse">
              <Flame size={20} className="fill-white" />
            </div>
            <div>
              <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <span>{comboMultiplier}x Pitch Combo!</span>
                <span className="text-[10px] bg-orange-100 text-orange-950 font-black px-1.5 py-0.5 rounded border border-orange-300 inline-flex items-center gap-1">
                  <Flame size={10} className="fill-orange-600 text-orange-600" />
                  <span>Active</span>
                </span>
              </div>
              <p className="text-[10px] font-bold text-amber-800">
                Earns +15 XP bonus per practice attempt
              </p>
            </div>
          </div>

          {/* VISUAL PITCH EQUALIZER BARS */}
          <div className="flex items-end gap-1 h-7 px-1.5 bg-white/90 rounded-lg border border-amber-200 shrink-0">
            {[60, 90, 45, 100, 75, 85, 50].map((h, idx) => (
              <motion.span
                key={idx}
                animate={{
                  height: isEvaluating
                    ? [`${h * 0.3}%`, `${h}%`, `${h * 0.3}%`]
                    : [`${h * 0.6}%`, `${h * 0.9}%`, `${h * 0.6}%`],
                }}
                transition={{
                  repeat: Infinity,
                  duration: isEvaluating ? 0.4 : 1.2,
                  delay: idx * 0.08,
                }}
                className={`w-1 rounded-full ${
                  idx % 3 === 0 ? "bg-rose-500" : idx % 3 === 1 ? "bg-amber-500" : "bg-sky-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: DO-RE-MI TONAL LADDER SHORTCUT BADGES (3 cols) */}
        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-1.5 sm:gap-2">
          {toneLadder.map((tone, idx) => (
            <div
              key={idx}
              className={`px-2.5 py-1.5 rounded-xl border-2 font-black text-[10px] flex flex-col items-center justify-center shadow-xs transition-transform hover:scale-105 ${tone.color}`}
              title={`${tone.tone} - ${tone.contour}`}
            >
              <span>{tone.tone.split(" ")[0]}</span>
              <span className="text-[8px] opacity-80">{tone.contour.split(" ")[0]}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
