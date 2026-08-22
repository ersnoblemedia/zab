"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Award,
  Lock,
  CheckCircle2,
  ArrowLeft,
  Flame,
  Music,
  MessageSquare,
  Crown,
  Gem,
  Zap,
  Search,
  Star,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

interface AchievementItem {
  id: string;
  title: string;
  nativeTitle: string;
  category: "Grammar" | "Streak" | "AI Tutor" | "Culture" | "Mastery";
  description: string;
  xpReward: number;
  unlocked: boolean;
  progress: number; // 0 - 100
  tier: "Rare" | "Epic" | "Legendary" | "Master";
  icon: React.ReactNode;
}

const ALL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "a1",
    title: "Tone Mark Virtuoso",
    nativeTitle: "Òrìṣà Àmì-Mọ̀",
    category: "Grammar",
    description: "Mastered 50 Yorùbá Tone Mark pronunciation challenges with 100% tonal accuracy.",
    xpReward: 250,
    unlocked: true,
    progress: 100,
    tier: "Epic",
    icon: <Music size={28} className="text-amber-500" />,
  },
  {
    id: "a2",
    title: "Iron Flame Streak",
    nativeTitle: "Aṣípa Àìkú",
    category: "Streak",
    description: "Maintained a 7-day unbroken daily learning streak without losing a life.",
    xpReward: 200,
    unlocked: true,
    progress: 100,
    tier: "Rare",
    icon: <Flame size={28} className="text-orange-500" />,
  },
  {
    id: "a3",
    title: "Ọ̀rẹ́ AI Conversationalist",
    nativeTitle: "Olùsọ̀rọ̀ AI",
    category: "AI Tutor",
    description: "Completed 10 interactive voice and audio chat sessions with Ọ̀rẹ́ AI Tutor.",
    xpReward: 300,
    unlocked: false,
    progress: 80,
    tier: "Epic",
    icon: <MessageSquare size={28} className="text-sky-500" />,
  },
  {
    id: "a4",
    title: "Ọba Heritage Scholar",
    nativeTitle: "Ọba Òye",
    category: "Culture",
    description: "Unlocked 5 authentic Yorùbá proverbs (Òwe) and cultural history reels.",
    xpReward: 400,
    unlocked: false,
    progress: 40,
    tier: "Legendary",
    icon: <Crown size={28} className="text-purple-500" />,
  },
  {
    id: "a5",
    title: "Immutable Language Master",
    nativeTitle: "Gbaguda Àìkú",
    category: "Mastery",
    description: "Reach Tier 5 Yorùbá Fluency across all 6 core conversational modules.",
    xpReward: 1000,
    unlocked: false,
    progress: 15,
    tier: "Master",
    icon: <Gem size={28} className="text-emerald-500" />,
  },
  {
    id: "a6",
    title: "Speed Drill Champion",
    nativeTitle: "Ìṣé Kíákíá",
    category: "Grammar",
    description: "Complete 5 Spark speed drills in under 60 seconds each with stellar precision.",
    xpReward: 180,
    unlocked: true,
    progress: 100,
    tier: "Rare",
    icon: <Trophy size={28} className="text-amber-500" />,
  },
];

export default function FullAchievementsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Unlocked", "Grammar", "Streak", "AI Tutor", "Culture", "Mastery"];

  const filteredAchievements = ALL_ACHIEVEMENTS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All"
        ? true
        : selectedCategory === "Unlocked"
        ? item.unlocked
        : item.category === selectedCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.nativeTitle.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const unlockedCount = ALL_ACHIEVEMENTS.filter((i) => i.unlocked).length;
  const totalXP = ALL_ACHIEVEMENTS.filter((i) => i.unlocked).reduce(
    (acc, cur) => acc + cur.xpReward,
    0
  );
  const completionPercentage = Math.round((unlockedCount / ALL_ACHIEVEMENTS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pt-24 sm:pt-28 pb-24 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* TOP NAVIGATION & HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="w-12 h-12 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 transition-all active:scale-95"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700 mb-1.5 shadow-xs">
                <Crown size={14} className="text-amber-500" />
                <span>Hall of Honors & Gamified Badges</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Your Achievements Realm
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Collect badges, unlock Yorùbá cultural titles, and earn XP rewards.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 shadow-inner">
                <Trophy size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Unlocked</p>
                <p className="text-sm font-black text-slate-900">
                  {unlockedCount} / {ALL_ACHIEVEMENTS.length}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100 shadow-inner">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Total XP</p>
                <p className="text-sm font-black text-slate-900">+{totalXP} XP</p>
              </div>
            </div>
          </div>
        </div>

        {/* GAMIFIED PROGRESS BANNER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#132247] to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-white/10">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                <span>Level 4 Language Scholar</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                {completionPercentage}% Realm Mastery Completed
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
                Keep practicing tone marks and conversing with Ọ̀rẹ́ AI Tutor to unlock legendary cultural artifacts and maximize your XP score!
              </p>
            </div>
            <div className="w-full md:w-72 space-y-2 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15">
              <div className="flex justify-between text-xs font-bold text-slate-200">
                <span>Overall Progress</span>
                <span className="text-amber-400">{completionPercentage}%</span>
              </div>
              <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-200 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(250,204,21,0.6)]"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* FILTER TABS & SEARCH */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                    isActive
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="w-full md:w-80 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search badges & honors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-slate-400 shadow-xs transition-colors"
            />
          </div>
        </div>

        {/* ACHIEVEMENTS GRID WITH GAMIFIED CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className={`relative rounded-3xl p-6 border flex flex-col justify-between transition-all shadow-sm hover:shadow-xl ${
                item.unlocked
                  ? "bg-white border-slate-200 shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                  : "bg-slate-100/80 border-slate-200 opacity-90"
              }`}
            >
              {/* TOP TIER & STATUS BADGE */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="relative">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-inner ${
                      item.unlocked
                        ? "bg-gradient-to-br from-amber-50 to-white border-amber-200/80 shadow-[0_4px_12px_rgba(250,204,21,0.15)]"
                        : "bg-slate-200/80 border-slate-300 text-slate-400"
                    }`}
                  >
                    {item.unlocked ? (
                      <div className="relative">
                        <div className="absolute inset-0 bg-amber-400/20 rounded-xl blur-sm" />
                        <div className="relative z-10">{item.icon}</div>
                      </div>
                    ) : (
                      <Lock size={22} className="text-slate-400" />
                    )}
                  </div>
                  {item.unlocked && (
                    <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1 shadow-sm">
                      <ShieldCheck size={12} />
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                    item.tier === "Legendary" ? "bg-purple-50 text-purple-700 border-purple-200" :
                    item.tier === "Master" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                    item.tier === "Epic" ? "bg-amber-50 text-amber-700 border-amber-200" :
                    "bg-blue-50 text-blue-700 border-blue-200"
                  }`}>
                    {item.tier}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      item.unlocked
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-200 text-slate-600 border border-slate-300"
                    }`}
                  >
                    {item.unlocked ? "Unlocked" : `${item.progress}%`}
                  </span>
                  
                  <span className="text-xs font-black text-amber-600 flex items-center gap-1">
                    <Zap size={12} />
                    +{item.xpReward} XP
                  </span>
                </div>
              </div>

              {/* TITLE & NATIVE SUBTITLE */}
              <div className="space-y-1.5 mb-6">
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  {item.category}
                </div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-black text-amber-700 bg-amber-50/80 px-2.5 py-1 rounded-lg border border-amber-200/60 inline-block">
                  {item.nativeTitle}
                </p>
                <p className="text-xs text-slate-600 pt-1 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              {/* FOOTER PROGRESS OR CHECK */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                {item.unlocked ? (
                  <div className="flex items-center gap-1.5 text-emerald-600 font-extrabold">
                    <CheckCircle2 size={16} />
                    <span>Badge Earned & Verified</span>
                  </div>
                ) : (
                  <div className="w-full space-y-1.5">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                      <span>Milestone Progress</span>
                      <span className="font-bold text-slate-700">{item.progress}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
