"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Zap,
  BarChart3,
  Flame,
  Trophy,
  Activity,
  Layers,
  Crown,
  Volume2,
  Bookmark,
  ArrowRight,
  Maximize2,
  Target,
  Clock,
  CheckCircle2,
  Award,
  ChevronRight,
  SlidersHorizontal,
  LayoutGrid,
} from "lucide-react";
import ContinueLearningCard from "./ui/ContinueLearningCard";
import QuickActionRail from "./ui/QuickActionRail";
import type { SparkItem } from "./DailyLearningChallengeCard";
import DailySparksSection from "./DailySparksSection";
import LearningJourneysSection, { JourneyItem } from "./LearningJourneysSection";
import InteractiveFeaturesGrid from "./InteractiveFeaturesGrid";
import GamificationDashboardWidget from "./GamificationDashboardWidget";
import DashboardSummaryStatsAndFooter from "./DashboardSummaryStatsAndFooter";
import WordOfTheDayCard from "./right/WordOfTheDayCard";
import DailyActivityGraph from "./right/DailyActivityGraph";
import AchievementsBadgeWidget from "./right/AchievementsBadgeWidget";
import FlashCardsCard from "./right/FlashCardsCard";
import LeaderboardCard from "./right/LeaderboardCard";
import DashboardBottomSheet from "./interaction/DashboardBottomSheet";

interface IosDashboardHubProps {
  sparks?: SparkItem[];
  journeys?: JourneyItem[];
  word?: {
    word?: string;
    meaning?: string;
    phonetic?: string;
    category?: string;
  } | null;
}

type TabType = "today" | "journeys" | "sparks_ai" | "analytics" | "all";

export default function IosDashboardHub({
  sparks,
  journeys,
  word,
}: IosDashboardHubProps) {
  const [activeTab, setActiveTab] = useState<TabType>("today");

  // Trigger-reveal sheets state
  const [isActivitySheetOpen, setIsActivitySheetOpen] = useState(false);
  const [isLeaderboardSheetOpen, setIsLeaderboardSheetOpen] = useState(false);
  const [isBadgesSheetOpen, setIsBadgesSheetOpen] = useState(false);
  const [isFlashcardsSheetOpen, setIsFlashcardsSheetOpen] = useState(false);
  const [isGamificationSheetOpen, setIsGamificationSheetOpen] = useState(false);

  const tabs: {
    id: TabType;
    label: string;
    shortLabel: string;
    icon: React.ElementType;
  }[] = [
    { id: "today", label: "Today's Flow", shortLabel: "Today", icon: Flame },
    { id: "journeys", label: "Journeys & Tracks", shortLabel: "Journeys", icon: Compass },
    { id: "sparks_ai", label: "Sparks & AI Studio", shortLabel: "AI Studio", icon: Zap },
    { id: "analytics", label: "Stats & Arena", shortLabel: "Stats", icon: BarChart3 },
    { id: "all", label: "All Hubs", shortLabel: "All Hubs", icon: LayoutGrid },
  ];

  return (
    <div className="space-y-6">
      {/* =========================================================================
          PRIMARY LEARNING HERO (ALWAYS PINNED FOR IMMEDIATE FOCUS)
         ========================================================================= */}
      <ContinueLearningCard journey={journeys?.[0]} />

      {/* QUICK PRACTICE SHORTCUTS RAIL */}
      <QuickActionRail firstSparkId={sparks?.[0]?.id} />

      {/* =========================================================================
          iOS NATIVE SEGMENTED VIEW CONTROLLER (TOP SWITCHER)
         ========================================================================= */}
      <div className="relative z-20 p-1 rounded-2xl bg-[#0B1528]/95 backdrop-blur-xl border border-white/10 shadow-lg overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-1 w-full min-w-max md:min-w-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 py-2 px-3 sm:px-3 md:px-2.5 lg:px-4 rounded-xl text-xs font-bold transition-all duration-150 flex items-center justify-center gap-1.5 select-none whitespace-nowrap shrink-0 md:shrink ${
                  isActive
                    ? "text-slate-950 font-extrabold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 bg-amber-400 rounded-xl shadow-xs"
                  />
                )}

                <span className="relative z-10 flex items-center gap-1.5 min-w-0">
                  <Icon
                    size={13}
                    className={`shrink-0 ${
                      isActive ? "text-slate-950 stroke-[2.4]" : "text-slate-400"
                    }`}
                  />
                  <span className="hidden xl:inline truncate">{tab.label}</span>
                  <span className="xl:hidden truncate">{tab.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          DYNAMIC VIEWPORT BASED ON ACTIVE TAB (UNCLUTTERED / MINIMAL)
         ========================================================================= */}
      <AnimatePresence mode="wait">
        {/* ================= TAB 1: TODAY'S FLOW (MINIMAL & CURATED) ================= */}
        {activeTab === "today" && (
          <motion.div
            key="today-tab"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="space-y-6"
          >
            {/* 1. iOS REVEAL-ON-TRIGGER WIDGET DECK (COLORFUL YOUTH-FRIENDLY THEMED CARDS) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <span>Today's Learning Toolkits & Arena</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* WIDGET 1: WORD OF THE DAY (IN-PLACE COMPACT CARD) */}
                <div className="h-full flex flex-col justify-between">
                  <WordOfTheDayCard word={word} />
                </div>

                {/* WIDGET 2: ACTIVITY & STREAK RING (EMERALD MINT THEME) */}
                <div
                  onClick={() => setIsActivitySheetOpen(true)}
                  className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-gradient-to-br from-[#042F2E]/95 via-[#064E3B]/95 to-[#065F46]/95 border border-emerald-400/30 p-5 shadow-[0_16px_36px_rgba(4,47,46,0.3)] text-white backdrop-blur-xl transition-all duration-200 hover:border-emerald-300/50 hover:scale-[1.01] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-white/15 text-emerald-200 border border-white/20 flex items-center justify-center font-bold">
                        <Activity size={13} />
                      </div>
                      <span className="text-xs font-bold text-emerald-100">Daily Activity</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-200 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-400/30">
                      55m Logged
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-emerald-200/80 font-medium">Weekly Goal</span>
                      <span className="font-bold text-emerald-300">85% Achieved</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/25 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-300 rounded-full w-[85%]" />
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-emerald-200 group-hover:text-white transition-colors">
                    <span className="font-bold text-[11px]">View Weekly Breakdown</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* WIDGET 3: VOCABULARY FLASHCARD ARENA (ELECTRIC SKY CYAN THEME) */}
                <div
                  onClick={() => setIsFlashcardsSheetOpen(true)}
                  className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-gradient-to-br from-[#082F49]/95 via-[#0C4A6E]/95 to-[#075985]/95 border border-sky-400/30 p-5 shadow-[0_16px_36px_rgba(8,47,73,0.3)] text-white backdrop-blur-xl transition-all duration-200 hover:border-sky-300/50 hover:scale-[1.01] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-white/15 text-sky-200 border border-white/20 flex items-center justify-center font-bold">
                        <Layers size={13} />
                      </div>
                      <span className="text-xs font-bold text-sky-100">Tone Cards Arena</span>
                    </div>
                    <span className="text-[10px] font-bold text-sky-200 bg-sky-950/60 px-2 py-0.5 rounded-full border border-sky-400/30">
                      12 Decks
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-black text-white truncate">
                      "Ẹ ṣeun" • "Ẹ n lẹ́ o"
                    </p>
                    <p className="text-[11px] text-sky-200/80">
                      Tone marks review (Dò-Re-Mí) & Blitz mode
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-sky-200 group-hover:text-white transition-colors">
                    <span className="font-bold text-[11px]">Play Flashcard Arena</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* WIDGET 4: CHAMPIONS LEADERBOARD (WARM SUNSHINE GOLD THEME) */}
                <div
                  onClick={() => setIsLeaderboardSheetOpen(true)}
                  className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-gradient-to-br from-[#451A03]/95 via-[#78350F]/95 to-[#92400E]/95 border border-amber-400/30 p-5 shadow-[0_16px_36px_rgba(69,26,3,0.3)] text-white backdrop-blur-xl transition-all duration-200 hover:border-amber-300/50 hover:scale-[1.01] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-white/15 text-amber-200 border border-white/20 flex items-center justify-center font-bold">
                        <Trophy size={13} />
                      </div>
                      <span className="text-xs font-bold text-amber-100">Leaderboard</span>
                    </div>
                    <span className="text-[10px] font-black text-amber-950 bg-amber-300 px-2 py-0.5 rounded-full shadow-xs">
                      Rank #1 (Ọba)
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-black text-white truncate">
                      Bola Agbonile <span className="text-xs font-normal text-amber-200/80">(You)</span>
                    </p>
                    <p className="text-[11px] text-amber-200 font-semibold flex items-center gap-1">
                      <Zap size={11} className="fill-amber-300 text-amber-300" />
                      <span>850 XP Logged Today</span>
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-amber-200 group-hover:text-white transition-colors">
                    <span className="font-bold text-[11px]">View Full Leaderboard</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* WIDGET 5: ACHIEVEMENTS & BADGES (ROYAL PURPLE VIOLET THEME) */}
                <div
                  onClick={() => setIsBadgesSheetOpen(true)}
                  className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2E1065]/95 via-[#4C1D95]/95 to-[#581C87]/95 border border-purple-400/30 p-5 shadow-[0_16px_36px_rgba(46,16,101,0.3)] text-white backdrop-blur-xl transition-all duration-200 hover:border-purple-300/50 hover:scale-[1.01] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-white/15 text-purple-200 border border-white/20 flex items-center justify-center font-bold">
                        <Award size={13} />
                      </div>
                      <span className="text-xs font-bold text-purple-100">Badges & Relics</span>
                    </div>
                    <span className="text-[10px] font-bold text-purple-200 bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-400/30">
                      4 Unlocked
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-black text-white truncate">
                      Tone Mark Virtuoso
                    </p>
                    <p className="text-[11px] text-purple-200/80">
                      Epic tier badge (+250 XP earned)
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-purple-200 group-hover:text-white transition-colors">
                    <span className="font-bold text-[11px]">Inspect Hall of Badges</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* WIDGET 6: QUESTS & FLYOUT (FLAME CORAL ORANGE THEME) */}
                <div
                  onClick={() => setIsGamificationSheetOpen(true)}
                  className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-gradient-to-br from-[#431407]/95 via-[#7C2D12]/95 to-[#9A3412]/95 border border-orange-400/30 p-5 shadow-[0_16px_36px_rgba(67,20,7,0.3)] text-white backdrop-blur-xl transition-all duration-200 hover:border-orange-300/50 hover:scale-[1.01] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-white/15 text-orange-200 border border-white/20 flex items-center justify-center font-bold">
                        <Flame size={13} className="text-orange-400 fill-orange-400" />
                      </div>
                      <span className="text-xs font-bold text-orange-100">Quests & Level</span>
                    </div>
                    <span className="text-[10px] font-bold text-orange-200 bg-orange-950/60 px-2 py-0.5 rounded-full border border-orange-400/30">
                      Level 3 Scholar
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-black text-white truncate">
                      2 Daily Quests Ready
                    </p>
                    <p className="text-[11px] text-orange-200/80">
                      Claim streak shields & bonus relics
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-xs text-orange-200 group-hover:text-white transition-colors">
                    <span className="font-bold text-[11px]">Open Quests & Perks</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. COLORFUL INTERACTIVE AI & TOOLKIT FEATURE CARDS (FROM SCREENSHOT) */}
            <div className="space-y-3 pt-2">
              <InteractiveFeaturesGrid />
            </div>

            {/* 3. PROACTIVE LEARNING TRACKS TEASER WITH QUICK TRIGGER */}
            <div className="p-6 rounded-[28px] bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-indigo-500/10 border border-white/60 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300/60">
                  Curriculum Spotlight
                </span>
                <h4 className="text-base font-black text-slate-900">
                  Ready to explore all 4 Yorùbá Learning Tracks?
                </h4>
                <p className="text-xs text-slate-600">
                  Dive into Market Math, Honorific Greetings, Phonetics, and Cultural Lore.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("journeys")}
                className="px-5 py-3 rounded-2xl bg-[#0A162B] text-amber-300 font-extrabold text-xs shadow-md transition-all active:scale-95 flex items-center gap-2 shrink-0 hover:bg-slate-900"
              >
                <Compass size={14} />
                <span>Explore Journeys</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ================= TAB 2: LEARNING JOURNEYS & TRACKS ================= */}
        {activeTab === "journeys" && (
          <motion.div
            key="journeys-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <LearningJourneysSection journeys={journeys} />
          </motion.div>
        )}

        {/* ================= TAB 3: DAILY SPARKS & AI STUDIO ================= */}
        {activeTab === "sparks_ai" && (
          <motion.div
            key="sparks_ai-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            <DailySparksSection sparks={sparks} />
            <InteractiveFeaturesGrid />
          </motion.div>
        )}

        {/* ================= TAB 4: STATS, ARENA & CHAMPIONS ================= */}
        {activeTab === "analytics" && (
          <motion.div
            key="analytics-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <DailyActivityGraph />
                <FlashCardsCard />
              </div>
              <div className="lg:col-span-5 space-y-6">
                <LeaderboardCard />
                <AchievementsBadgeWidget />
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= TAB 5: ALL HUBS (UNIFIED CONTINUOUS VIEW) ================= */}
        {activeTab === "all" && (
          <motion.div
            key="all-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* PRIMARY CONTENT COLUMN (8 cols) */}
              <section className="lg:col-span-8 space-y-8">
                <GamificationDashboardWidget />
                <DailySparksSection sparks={sparks} />
                <LearningJourneysSection journeys={journeys} />
                <InteractiveFeaturesGrid />
              </section>

              {/* SECONDARY SIDEBAR COLUMN (4 cols) */}
              <aside className="lg:col-span-4 space-y-6">
                <WordOfTheDayCard word={word} />
                <DailyActivityGraph />
                <AchievementsBadgeWidget />
                <FlashCardsCard />
                <LeaderboardCard />
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          GLOBAL BOTTOM STATS & REFINED FOOTER
         ========================================================================= */}
      <DashboardSummaryStatsAndFooter />

      {/* =========================================================================
          TRIGGER-REVEAL iOS BOTTOM SHEETS (SPRING ANIMATED & GENTLE)
         ========================================================================= */}

      {/* 1. ACTIVITY GRAPH SHEET */}
      <DashboardBottomSheet
        isOpen={isActivitySheetOpen}
        onClose={() => setIsActivitySheetOpen(false)}
        title="Weekly Activity & Practice Insights"
        subtitle="Track your daily Yorùbá consistency and XP growth"
      >
        <div className="space-y-4">
          <DailyActivityGraph />
        </div>
      </DashboardBottomSheet>

      {/* 2. LEADERBOARD SHEET */}
      <DashboardBottomSheet
        isOpen={isLeaderboardSheetOpen}
        onClose={() => setIsLeaderboardSheetOpen(false)}
        title="Yorùbá Champions Arena"
        subtitle="Live rankings across daily, weekly, and all-time leaderboards"
      >
        <div className="space-y-4">
          <LeaderboardCard />
        </div>
      </DashboardBottomSheet>

      {/* 3. ACHIEVEMENTS SHEET */}
      <DashboardBottomSheet
        isOpen={isBadgesSheetOpen}
        onClose={() => setIsBadgesSheetOpen(false)}
        title="Hall of Cultural Achievements"
        subtitle="Unlock badges for tonal accuracy, streaks, and dialect mastery"
      >
        <div className="space-y-4">
          <AchievementsBadgeWidget />
        </div>
      </DashboardBottomSheet>

      {/* 4. FLASHCARDS SHEET */}
      <DashboardBottomSheet
        isOpen={isFlashcardsSheetOpen}
        onClose={() => setIsFlashcardsSheetOpen(false)}
        title="Vocabulary Tone Cards Arena"
        subtitle="Practice pitch accents, pronunciations, and blitz time drills"
      >
        <div className="space-y-4">
          <FlashCardsCard />
        </div>
      </DashboardBottomSheet>

      {/* 5. GAMIFICATION & QUESTS SHEET */}
      <DashboardBottomSheet
        isOpen={isGamificationSheetOpen}
        onClose={() => setIsGamificationSheetOpen(false)}
        title="Quests, Streaks & Cultural Perks"
        subtitle="Manage daily missions and streak protections"
      >
        <div className="space-y-4">
          <GamificationDashboardWidget />
        </div>
      </DashboardBottomSheet>
    </div>
  );
}
