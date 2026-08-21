"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Award,
  Zap,
  Crown,
  Headphones,
  Volume2,
  CheckCircle2,
  Trophy,
  Star,
  Music,
  Radio,
  BookOpen,
} from "lucide-react";

interface OweGamifiedVisualBarProps {
  isPlayingAudio?: boolean;
}

export default function OweGamifiedVisualBar({ isPlayingAudio = false }: OweGamifiedVisualBarProps) {
  const [streakDays, setStreakDays] = useState(5);
  const [currentXp, setCurrentXp] = useState(380);
  const maxXp = 500;
  const level = 3;
  const levelTitle = "Tonal Story Explorer";

  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  const badges = [
    {
      id: "folktale",
      title: "Tortoise Lore",
      desc: "Listened to 5+ traditional moral folktales",
      icon: BookOpen,
      color: "bg-amber-400 text-amber-950 border-amber-300",
      unlocked: true,
    },
    {
      id: "tonal",
      title: "Talking Drum Ear",
      desc: "Mastered Do-Re-Mi tonal contrasts in audio gym",
      icon: Headphones,
      color: "bg-indigo-400 text-indigo-950 border-indigo-300",
      unlocked: true,
    },
    {
      id: "proverb",
      title: "Proverb Sage",
      desc: "Unlocked 10 deep philosophical metaphors",
      icon: Crown,
      color: "bg-rose-400 text-rose-950 border-rose-300",
      unlocked: true,
    },
    {
      id: "mastery",
      title: "Cadence Master",
      desc: "Complete 10 story call-and-response choruses",
      icon: Trophy,
      color: "bg-emerald-400 text-emerald-950 border-emerald-300",
      unlocked: false,
    },
  ];

  return (
    <div className="rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-amber-200/90 p-4 sm:p-5 shadow-lg space-y-4">
      {/* TOP ROW: LEVEL PROGRESS, STREAK, AND REAL-TIME AUDIO EQUALIZER */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* LEFT: SAGE MASCOT & LEVEL SUMMARY (5 cols) */}
        <div className="md:col-span-5 flex items-center gap-3.5">
          {/* MASCOT AVATAR WITH ANIMATED HALO */}
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400 border-2 border-amber-300 flex flex-col items-center justify-center text-slate-950 shadow-md">
              <Headphones size={24} className="text-slate-950" />
              <span className="text-[9px] font-black uppercase tracking-tighter text-amber-950">
                Lv. {level}
              </span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </div>
          </div>

          {/* LEVEL BAR & TITLE */}
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  {levelTitle}
                </span>
                <span className="text-[10px] font-black text-amber-950 bg-amber-200 px-2 py-0.5 rounded-full shrink-0 border border-amber-300">
                  Level {level}
                </span>
              </div>
              <span className="text-xs font-black text-amber-900 shrink-0">
                {currentXp}/{maxXp} XP
              </span>
            </div>

            {/* PROGRESS TRACK */}
            <div className="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden p-0.5 border border-amber-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(currentXp / maxXp) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 rounded-full shadow-sm"
              />
            </div>
            <p className="text-[10px] font-semibold text-slate-500">
              +{maxXp - currentXp} XP to reach Level {level + 1} (Oral Lore Elder)
            </p>
          </div>
        </div>

        {/* CENTER: LISTENING STREAK & LIVE AUDIO WAVEFORM (4 cols) */}
        <div className="md:col-span-4 bg-gradient-to-r from-amber-50 to-orange-50/60 rounded-2xl p-3 border border-amber-200/80 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black shadow-md border border-orange-400 shrink-0 animate-bounce [animation-duration:2.5s]">
              <Flame size={20} className="fill-white" />
            </div>
            <div>
              <div className="text-xs font-black text-slate-900 flex items-center gap-1">
                <span>{streakDays}-Day Ear Streak!</span>
              </div>
              <p className="text-[10px] font-bold text-orange-800">
                +25 XP Daily Multiplier Active
              </p>
            </div>
          </div>

          {/* ANIMATED SOUNDWAVE VISUALIZER SPECTRUM */}
          <div className="flex items-end gap-1 h-7 px-1 bg-white/80 rounded-lg border border-amber-200/70 shrink-0">
            {[45, 75, 95, 60, 85, 100, 50, 90, 65].map((height, idx) => (
              <motion.span
                key={idx}
                animate={{
                  height: [`${height * 0.25}%`, `${height}%`, `${height * 0.25}%`],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.9,
                  delay: idx * 0.08,
                  ease: "easeInOut",
                }}
                className={`w-1 rounded-full ${
                  idx % 2 === 0 ? "bg-amber-500" : "bg-orange-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: INTERACTIVE AUDITORY QUEST BADGES (3 cols) */}
        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-1.5 sm:gap-2">
          {badges.map((badge) => {
            const Icon = badge.icon;
            const isSelected = selectedBadge === badge.id;

            return (
              <button
                key={badge.id}
                onClick={() => setSelectedBadge(isSelected ? null : badge.id)}
                title={`${badge.title}: ${badge.desc}`}
                className={`relative p-2 rounded-xl transition-all border-2 shadow-xs group active:scale-95 ${
                  badge.unlocked
                    ? `${badge.color} hover:scale-105 shadow-sm`
                    : "bg-slate-100 border-slate-200 text-slate-400 opacity-60"
                }`}
              >
                <Icon size={16} />
                {badge.unlocked && (
                  <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* SELECTED BADGE POPUP DRAWER */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            {badges
              .filter((b) => b.id === selectedBadge)
              .map((badge) => (
                <div
                  key={badge.id}
                  className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs flex items-center justify-between gap-3 text-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border ${badge.color}`}>
                      <badge.icon size={16} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-950 flex items-center gap-1.5">
                        <span>{badge.title}</span>
                        {badge.unlocked ? (
                          <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                            Unlocked
                          </span>
                        ) : (
                          <span className="text-[10px] font-black text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full">
                            Locked Quest
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium">{badge.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedBadge(null)}
                    className="text-xs font-black text-amber-900 hover:text-amber-950 px-2.5 py-1 rounded-lg bg-white border border-amber-200 shadow-xs"
                  >
                    Close
                  </button>
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
