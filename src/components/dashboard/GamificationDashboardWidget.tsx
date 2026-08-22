"use client";

import React, { useState } from "react";
import {
  Flame,
  Zap,
  Trophy,
  Shield,
  CheckCircle2,
  Circle,
  ArrowRight,
  Gift,
  ChevronDown,
  ChevronUp,
  X,
  Crown,
  BookOpen,
  Gem,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useMilestoneToast } from "@/context/MilestoneToastContext";

interface Quest {
  id: string;
  title: string;
  rewardXP: number;
  completed: boolean;
  actionUrl: string;
  category: string;
}

export default function GamificationDashboardWidget() {
  const { triggerQuestToast, triggerLevelUpToast, triggerStreakToast, triggerRelicToast } = useMilestoneToast();
  const [isExpanded, setIsExpanded] = useState(false);
  const [xp, setXp] = useState(1450);
  const [streak, setStreak] = useState(7);
  const maxXp = 2000;
  const progressPercent = Math.min(100, Math.round((xp / maxXp) * 100));

  const [quests, setQuests] = useState<Quest[]>([
    {
      id: "q1",
      title: "Complete 2 Daily Yorùbá Sparks",
      rewardXP: 50,
      completed: true,
      actionUrl: "/journey/say-hello",
      category: "Sparks",
    },
    {
      id: "q2",
      title: "Practice Tonal Greetings with Ọ̀rẹ́ AI",
      rewardXP: 40,
      completed: false,
      actionUrl: "/ai/ore",
      category: "Tutor",
    },
    {
      id: "q3",
      title: "Review 5 Yorùbá Culture Flashcards",
      rewardXP: 30,
      completed: false,
      actionUrl: "/marketplace",
      category: "Deck",
    },
  ]);

  const toggleQuest = (id: string, rewardXP: number, questTitle: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === id) {
          const nextState = !q.completed;
          setXp((currentXp) => (nextState ? currentXp + rewardXP : currentXp - rewardXP));
          if (nextState) {
            triggerQuestToast(questTitle, rewardXP);
          }
          return { ...q, completed: nextState };
        }
        return q;
      })
    );
  };

  const daysOfWeek = [
    { label: "M", active: true },
    { label: "T", active: true },
    { label: "W", active: true },
    { label: "T", active: true },
    { label: "F", active: true },
    { label: "S", active: true },
    { label: "S", active: true, today: true },
  ];

  const relics = [
    { name: "Ọba Crown", iconComponent: Crown, desc: "Monarch of Tone Marks", unlocked: true },
    { name: "Ògún Shield", iconComponent: Shield, desc: "Iron Will Learner", unlocked: true },
    { name: "Ifá Scroll", iconComponent: BookOpen, desc: "Heritage Lore Master", unlocked: true },
    { name: "Àìkú Gem", iconComponent: Gem, desc: "Immutable 7-Day Flame", unlocked: true },
  ];

  const completedQuestsCount = quests.filter((q) => q.completed).length;

  return (
    <div className="w-full relative transition-all duration-300">
      {/* ================= COMPACT FLYOUT TRIGGER BAR (iOS CONTROL CENTER / WIDGET STYLE) ================= */}
      <div className="w-full rounded-2xl bg-gradient-to-r from-[#0C1A3A]/90 via-[#10244F]/90 to-[#18346B]/90 p-3 sm:p-3.5 border border-white/15 shadow-lg backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
        {/* LEFT COMPACT STATS */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-[#0A162B] p-0.5 flex items-center justify-center shadow-sm">
              <div className="w-full h-full bg-[#0A162B] rounded-[10px] flex items-center justify-center font-bold text-xs text-amber-300">
                L4
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">Àbúrò Olómi</span>
                <span className="text-[9px] font-bold uppercase text-[#0A162B] bg-amber-400 px-1.5 py-0.2 rounded shadow-xs">
                  {xp} XP
                </span>
              </div>
              <p className="text-[10px] text-slate-300 font-medium">
                {progressPercent}% to Level 5 • {completedQuestsCount}/3 Quests Done
              </p>
            </div>
          </div>

          {/* STREAK TAG */}
          <div className="flex items-center gap-1.5 bg-white/10 border border-white/15 px-2.5 py-1 rounded-xl text-xs font-bold text-amber-300 shadow-xs">
            <Flame size={13} className="text-amber-400 fill-amber-400" />
            <span>7-Day Streak</span>
          </div>
        </div>

        {/* RIGHT FLYOUT BUTTON TOGGLE */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs active:scale-95 transition-all border border-white/15 flex items-center justify-center gap-1.5"
          >
            <Zap size={13} className="text-amber-400 fill-amber-400" />
            <span>{isExpanded ? "Hide Quests Hub" : "Quests & Level Hub"}</span>
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* ================= FLYOUT EXPANDED PANEL / DRAWER ================= */}
      {isExpanded && (
        <div className="mt-3 w-full relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0C1A3A]/95 via-[#10244F]/95 to-[#162D5A]/95 p-5 md:p-6 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl text-white space-y-5 animate-in slide-in-from-top-3 duration-200">
          {/* CLOSE CORNER BUTTON */}
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-all z-20"
            title="Close Flyout"
          >
            <X size={15} />
          </button>

          {/* BACKGROUND GLOW */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* TOP HEADER & STREAK BANNER */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10 border-b border-white/10 pb-4 pr-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-400 p-0.5 flex items-center justify-center shadow-md shrink-0">
                <div className="w-full h-full bg-[#0A162B] rounded-[10px] flex flex-col items-center justify-center text-center p-1">
                  <span className="text-[9px] font-bold text-sky-400 uppercase">LVL</span>
                  <span className="text-base font-extrabold text-amber-300 leading-none">04</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base md:text-lg font-bold tracking-tight text-white">
                    Àbúrò Olómi <span className="text-sky-300 font-normal">(Scholar)</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    Tier II
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium mt-0.5">
                  {xp} / {maxXp} XP to reach Level 5 <span className="text-amber-300 font-bold">(Ọ̀rẹ́ Alágbára)</span>
                </p>
              </div>
            </div>

            {/* STREAK & LEVEL BUTTONS */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => triggerLevelUpToast(5, "Ọ̀rẹ́ Alágbára")}
                className="px-3 py-1.5 rounded-lg bg-amber-400 text-[#0A162B] text-xs font-bold hover:bg-yellow-300 active:scale-95 transition-all shadow-sm flex items-center gap-1.5"
                title="Test Level Up Milestone Toast"
              >
                <Crown size={13} className="fill-current" />
                <span>Level Up</span>
              </button>

              <button
                onClick={() => triggerStreakToast(8)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 border border-white/15 text-xs font-bold active:scale-95 transition-all flex items-center gap-1.5"
                title="Test Streak Milestone Toast"
              >
                <Flame size={13} className="fill-amber-400 text-amber-400" />
                <span>Streak</span>
              </button>

              <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 backdrop-blur-xl px-3 py-1.5 rounded-xl">
                <Flame size={16} className="fill-amber-400 text-amber-400" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">{streak} Day Streak</span>
                    <span className="text-[9px] font-bold text-[#0A162B] bg-amber-400 px-1 py-0.2 rounded">
                      1.5x XP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PROGRESS BAR & WEEKLY STREAK TRACKER */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10">
            {/* XP PROGRESS BAR COLUMN */}
            <div className="md:col-span-7 bg-white/5 backdrop-blur-md rounded-xl p-3.5 border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Zap size={13} className="text-amber-400 fill-amber-400" />
                  Next Level Unlock
                </span>
                <span className="font-bold text-amber-300">{progressPercent}% Completed</span>
              </div>

              {/* PROGRESS TRACK */}
              <div className="w-full h-3 bg-black/40 rounded-full p-0.5 border border-white/10 relative overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 shadow-sm transition-all duration-500 relative"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-300 font-medium">
                <span>Level 4 (1,450 XP)</span>
                <span className="text-amber-300 font-bold">+550 XP needed for Level 5</span>
              </div>
            </div>

            {/* WEEKLY STREAK CALENDAR SHIELD */}
            <div className="md:col-span-5 bg-white/5 backdrop-blur-md rounded-xl p-3.5 border border-white/10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Shield size={13} className="text-amber-400" />
                  Weekly Streak Shield
                </span>
                <span className="text-[9px] font-bold text-[#0A162B] bg-amber-400 px-2 py-0.5 rounded-full">
                  Active
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {daysOfWeek.map((day, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col items-center justify-center p-1 rounded-lg border transition-all ${
                      day.active
                        ? "bg-amber-400/20 border-amber-400/40 text-amber-200 font-bold"
                        : "bg-black/20 border-white/5 text-slate-400"
                    } ${day.today ? "ring-1 ring-amber-400" : ""}`}
                  >
                    <span className="text-[9px] uppercase font-bold text-slate-300">{day.label}</span>
                    <CheckCircle2 size={11} className="mt-0.5 text-amber-400 fill-amber-400/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DAILY QUESTS & CULTURAL RELICS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative z-10">
            {/* DAILY QUESTS COLUMN (7 COLS) */}
            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Trophy size={13} />
                  Daily Yorùbá Quests
                </h4>
                <span className="text-[10px] font-medium text-slate-400">Resets in 9h 14m</span>
              </div>

              <div className="space-y-1.5">
                {quests.map((quest) => (
                  <div
                    key={quest.id}
                    onClick={() => toggleQuest(quest.id, quest.rewardXP, quest.title)}
                    className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                      quest.completed
                        ? "bg-amber-400/10 border-amber-400/30 opacity-85"
                        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                          quest.completed
                            ? "bg-amber-400 text-[#0A162B] shadow-xs font-bold"
                            : "border border-white/30 hover:border-amber-400"
                        }`}
                      >
                        {quest.completed ? <CheckCircle2 size={14} /> : <Circle size={12} className="text-slate-400" />}
                      </button>

                      <div>
                        <p
                          className={`text-xs font-semibold leading-tight ${
                            quest.completed ? "line-through text-slate-400" : "text-white"
                          }`}
                        >
                          {quest.title}
                        </p>
                        <span className="text-[10px] font-medium text-amber-300">
                          +{quest.rewardXP} XP • {quest.category}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={quest.actionUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-bold border border-white/15 flex items-center gap-1 transition-all active:scale-95"
                    >
                      <span>Go</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* CULTURAL RELICS CHEST (5 COLS) */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-xl p-3.5 border border-white/10 flex flex-col justify-between space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Gift size={13} className="text-amber-400" />
                  <span>Sacred Relics Chest</span>
                </h4>
                <span className="text-[10px] font-bold text-sky-300">4/4 Unlocked</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {relics.map((relic, idx) => {
                  const RelicIcon = relic.iconComponent;
                  return (
                    <div
                      key={idx}
                      onClick={() => triggerRelicToast(relic.name)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 transition-all flex items-center gap-2 cursor-pointer active:scale-95 shadow-xs"
                    >
                      <div className="w-7 h-7 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-amber-300 shrink-0">
                        <RelicIcon size={14} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">{relic.name}</p>
                        <p className="text-[9px] text-slate-400 truncate font-medium">{relic.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 flex items-center justify-between text-[10px]">
                <span className="text-slate-400 font-medium">Next Relic at Level 5</span>
                <Link href="/marketplace" className="text-amber-300 font-bold hover:underline flex items-center gap-1">
                  <span>View Vault</span>
                  <Gem size={10} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

