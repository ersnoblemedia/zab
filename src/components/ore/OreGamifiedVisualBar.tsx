"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Award,
  Zap,
  Crown,
  MessageSquare,
  Bot,
  Target,
  Trophy,
  Star,
  CheckCircle2,
  Smile,
  Heart,
  Lightbulb,
} from "lucide-react";

interface OreGamifiedVisualBarProps {
  onSelectPrompt?: (prompt: string) => void;
}

export default function OreGamifiedVisualBar({ onSelectPrompt }: OreGamifiedVisualBarProps) {
  const [level, setLevel] = useState(2);
  const [xp, setXp] = useState(160);
  const maxXp = 300;
  const [streakDays, setStreakDays] = useState(6);
  const [showQuests, setShowQuests] = useState(false);

  const quests = [
    { id: "greet", title: "Greet in Yoruba", reward: "+30 XP", done: true, prompt: "Ẹ n lẹ́ o! Báwo ni gbogbo nǹkan?" },
    { id: "food", title: "Talk about Nigerian food", reward: "+40 XP", done: false, prompt: "Kí ni oúnjẹ Yorùbá tó dùn jù lọ?" },
    { id: "honorific", title: "Use respectful token 'Ẹ'", reward: "+50 XP", done: true, prompt: "Ẹ jọ̀wọ́, ẹ kọ́ mi ní ọ̀rọ̀ ọ̀wọ̀." },
  ];

  return (
    <div className="rounded-3xl bg-white/95 backdrop-blur-xl border-2 border-amber-200/90 p-4 sm:p-5 shadow-lg space-y-4">
      {/* TOP ROW: Ọ̀RẸ́ MASCOT, LEVEL PROGRESS, AND DAILY STREAK */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* LEFT: Ọ̀RẸ́ MASCOT & LEVEL SUMMARY (5 cols) */}
        <div className="md:col-span-5 flex items-center gap-3.5">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 border-2 border-amber-300 flex flex-col items-center justify-center text-slate-950 shadow-md">
              <Bot size={26} className="text-slate-950" />
              <span className="text-[9px] font-black uppercase tracking-tighter text-amber-950">
                Lv. {level}
              </span>
            </div>
            {/* ONLINE GLOW */}
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </div>
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  Fluent Yoruba Conversationalist
                </span>
                <span className="text-[10px] font-black text-amber-950 bg-amber-200 px-2 py-0.5 rounded-full shrink-0 border border-amber-300">
                  Level {level}
                </span>
              </div>
              <span className="text-xs font-black text-amber-900 shrink-0">
                {xp}/{maxXp} XP
              </span>
            </div>

            {/* PROGRESS TRACK */}
            <div className="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden p-0.5 border border-amber-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(xp / maxXp) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 rounded-full shadow-sm"
              />
            </div>
            <p className="text-[10px] font-semibold text-slate-500">
              +{maxXp - xp} XP to unlock Level {level + 1} (Master Storyteller)
            </p>
          </div>
        </div>

        {/* CENTER: CONVERSATION STREAK & LIVE REACTION (4 cols) */}
        <div className="md:col-span-4 bg-gradient-to-r from-amber-50 to-orange-50/60 rounded-2xl p-3 border border-amber-200/80 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black shadow-md border border-orange-400 shrink-0 animate-bounce [animation-duration:3s]">
              <Flame size={20} className="fill-white" />
            </div>
            <div>
              <div className="text-xs font-black text-slate-900 flex items-center gap-1">
                <span>{streakDays}-Day Chat Streak!</span>
              </div>
              <p className="text-[10px] font-bold text-orange-800">
                Daily Yorùbá dialogue boost active
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowQuests(!showQuests)}
            className="px-2.5 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-extrabold text-[11px] hover:bg-amber-100 transition-all shadow-xs shrink-0 flex items-center gap-1"
          >
            <Target size={13} className="text-amber-600" />
            <span>{showQuests ? "Hide Quests" : "Quests"}</span>
          </button>
        </div>

        {/* RIGHT: QUICK CONVERSATION STARTERS (3 cols) */}
        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-1.5 sm:gap-2">
          {quests.map((q) => (
            <button
              key={q.id}
              onClick={() => onSelectPrompt?.(q.prompt)}
              title={`Ask: "${q.prompt}"`}
              className={`p-2 rounded-xl transition-all border-2 text-[10px] font-black flex items-center gap-1 shadow-xs active:scale-95 ${
                q.done
                  ? "bg-emerald-100 text-emerald-950 border-emerald-300"
                  : "bg-amber-100 text-amber-950 border-amber-300 hover:bg-amber-200"
              }`}
            >
              {q.done ? <CheckCircle2 size={12} className="text-emerald-700" /> : <Lightbulb size={12} className="text-amber-700" />}
              <span className="truncate max-w-[70px]">{q.title.split(" ")[0]}</span>
            </button>
          ))}
        </div>

      </div>

      {/* EXPANDABLE QUESTS PANEL */}
      <AnimatePresence>
        {showQuests && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-2 border-t border-amber-200"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {quests.map((quest) => (
                <div
                  key={quest.id}
                  className={`p-3 rounded-2xl border-2 flex items-center justify-between gap-2 text-xs transition-all ${
                    quest.done
                      ? "bg-emerald-50/90 border-emerald-300 text-emerald-950"
                      : "bg-amber-50/90 border-amber-300 text-slate-900"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      {quest.done ? (
                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      ) : (
                        <Target size={14} className="text-amber-600 shrink-0" />
                      )}
                      <span className="font-black truncate">{quest.title}</span>
                    </div>
                    <p className="text-[10px] font-bold text-amber-800">{quest.reward}</p>
                  </div>
                  <button
                    onClick={() => onSelectPrompt?.(quest.prompt)}
                    className="px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-amber-950 font-black text-[10px] hover:bg-amber-100 transition-all shrink-0 shadow-xs"
                  >
                    Try
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
