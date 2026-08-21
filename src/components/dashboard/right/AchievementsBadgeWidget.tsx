"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Award,
  Trophy,
  Lock,
  CheckCircle2,
  Crown,
  Zap,
  Flame,
  MessageSquare,
  Music,
  Gem,
  X,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";

export interface AchievementBadge {
  id: string;
  title: string;
  yorubaName: string;
  description: string;
  iconComponent: React.ElementType;
  category: "Grammar" | "Streak" | "AI Tutor" | "Culture" | "Mastery";
  progress: number; // 0 - 100
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
  badgeGradient: string;
  accentColor: string;
}

const DEFAULT_ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: "a1",
    title: "Tone Mark Virtuoso",
    yorubaName: "Òrìṣà Àmì-Mọ̀",
    description: "Mastered 50 Yorùbá Tone Mark pronunciation challenges with 100% tonal accuracy.",
    iconComponent: Music,
    category: "Grammar",
    progress: 100,
    unlocked: true,
    unlockedAt: "Yesterday",
    xpReward: 250,
    badgeGradient: "from-amber-400 via-yellow-400 to-amber-500",
    accentColor: "#FACC15",
  },
  {
    id: "a2",
    title: "Iron Flame Streak",
    yorubaName: "Aṣípa Àìkú",
    description: "Maintained a 7-day unbroken daily learning streak without losing a life.",
    iconComponent: Flame,
    category: "Streak",
    progress: 100,
    unlocked: true,
    unlockedAt: "3 days ago",
    xpReward: 200,
    badgeGradient: "from-orange-400 via-amber-400 to-yellow-400",
    accentColor: "#FB923C",
  },
  {
    id: "a3",
    title: "Ọ̀rẹ́ AI Conversationalist",
    yorubaName: "Olùsọ̀rọ̀ AI",
    description: "Completed 10 interactive voice and audio chat sessions with Ọ̀rẹ́ AI Tutor.",
    iconComponent: MessageSquare,
    category: "AI Tutor",
    progress: 80,
    unlocked: false,
    xpReward: 300,
    badgeGradient: "from-sky-400 via-blue-500 to-indigo-500",
    accentColor: "#38BDF8",
  },
  {
    id: "a4",
    title: "Ọba Heritage Scholar",
    yorubaName: "Ọba Òye",
    description: "Unlocked 5 authentic Yorùbá proverbs (Òwe) and cultural history reels.",
    iconComponent: Crown,
    category: "Culture",
    progress: 40,
    unlocked: false,
    xpReward: 400,
    badgeGradient: "from-purple-400 via-indigo-400 to-pink-500",
    accentColor: "#C084FC",
  },
  {
    id: "a5",
    title: "Immutable Language Master",
    yorubaName: "Gbaguda Àìkú",
    description: "Reach Tier 5 Yorùbá Fluency across all 6 core conversational modules.",
    iconComponent: Gem,
    category: "Mastery",
    progress: 15,
    unlocked: false,
    xpReward: 1000,
    badgeGradient: "from-emerald-400 via-teal-400 to-cyan-500",
    accentColor: "#34D399",
  },
];

export default function AchievementsBadgeWidget() {
  const [selectedBadge, setSelectedBadge] = useState<AchievementBadge | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const badgesScrollRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categories = ["All", "Unlocked", "Grammar", "Streak", "AI Tutor", "Culture"];

  const filteredBadges = DEFAULT_ACHIEVEMENTS.filter((badge) => {
    if (filterCategory === "All") return true;
    if (filterCategory === "Unlocked") return badge.unlocked;
    return badge.category === filterCategory;
  });

  const totalUnlocked = DEFAULT_ACHIEVEMENTS.filter((b) => b.unlocked).length;

  const checkScroll = () => {
    if (badgesScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = badgesScrollRef.current;
      setCanScrollLeft(scrollLeft > 6);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = badgesScrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [filteredBadges]);

  const scrollBadges = (direction: "left" | "right") => {
    if (badgesScrollRef.current) {
      const scrollAmount = direction === "left" ? -190 : 190;
      badgesScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-slate-950/90 sm:bg-slate-900/90 border border-slate-800/90 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)] text-white space-y-4 backdrop-blur-2xl transition-all duration-300">
      {/* AMBIENT SPECULAR ACCENT */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[28px]" />

      {/* HEADER: CLEAN TITLE ROW */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-200 text-slate-950 flex items-center justify-center font-black shadow-[0_0_15px_rgba(250,204,21,0.4)]">
            <Trophy size={18} className="fill-current" />
          </div>
          <div>
            <h3 className="text-sm font-black tracking-tight text-white leading-tight">
              Achievements
            </h3>
            <p className="text-[10px] text-slate-400 font-semibold">
              {totalUnlocked} of {DEFAULT_ACHIEVEMENTS.length} Badges Unlocked
            </p>
          </div>
        </div>

        {/* CONTROLS: LEVEL TAG + CAROUSEL ARROWS */}
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-[11px] font-extrabold text-amber-300 flex items-center gap-1.5 backdrop-blur-sm">
            <Gem size={12} className="text-amber-400 fill-amber-400/20" />
            <span>Lvl 4</span>
          </div>

          <PremiumScrollControls
            onScrollLeft={() => scrollBadges("left")}
            onScrollRight={() => scrollBadges("right")}
            canScrollLeft={canScrollLeft}
            canScrollRight={canScrollRight}
            variant="gold"
            size="sm"
            leftAriaLabel="Scroll badges left"
            rightAriaLabel="Scroll badges right"
          />
        </div>
      </div>

      {/* CATEGORY FILTER BAR */}
      <div className="relative z-10 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-1 px-1 py-0.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 rounded-full whitespace-nowrap text-xs font-bold shrink-0 transition-all duration-200 active:scale-95 border ${
              filterCategory === cat
                ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md font-black"
                : "bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border-slate-800 shadow-xs"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MINIMALIST ICON-ONLY BADGES CAROUSEL (HIGHLIGHT TO REVEAL DETAILS) */}
      <div className="relative z-10 pt-2 pb-1">
        <div
          ref={badgesScrollRef}
          className="flex items-center gap-3 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory scroll-smooth -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredBadges.map((badge) => {
            const Icon = badge.iconComponent;
            const isFullyUnlocked = badge.unlocked || badge.progress >= 100;
            return (
              <div key={badge.id} className="relative group shrink-0 snap-start">
                {/* CELEBRATORY UNLOCK CONFETTI BURST FOR 100% UNLOCKED BADGES */}
                {isFullyUnlocked && (
                  <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                        animate={{
                          scale: [0, 1, 0.5],
                          x: [(i % 2 === 0 ? 1 : -1) * (15 + (i * 8)), (i % 2 === 0 ? 1 : -1) * (25 + (i * 12))],
                          y: [-10, -35 - (i * 5), 10],
                          opacity: [1, 0.9, 0],
                          rotate: i * 45,
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          repeatDelay: 3 + i * 0.4,
                          ease: "easeOut",
                        }}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          backgroundColor:
                            i % 4 === 0
                              ? "#FACC15"
                              : i % 4 === 1
                              ? "#38BDF8"
                              : i % 4 === 2
                              ? "#34D399"
                              : "#F472B6",
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* ICON ONLY BADGE BUTTON */}
                <button
                  type="button"
                  onClick={() => setSelectedBadge(badge)}
                  className={`relative w-16 h-16 rounded-2xl p-0.5 transition-all duration-300 active:scale-90 focus:outline-hidden flex items-center justify-center ${
                    isFullyUnlocked
                      ? "bg-gradient-to-tr " +
                        badge.badgeGradient +
                        " shadow-[0_0_20px_rgba(250,204,21,0.25)] hover:shadow-[0_0_25px_rgba(250,204,21,0.5)] group-hover:scale-110"
                      : "bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 group-hover:border-slate-500 group-hover:scale-105"
                  }`}
                  aria-label={badge.title}
                >
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
                    <Icon
                      size={24}
                      className={
                        isFullyUnlocked
                          ? "text-amber-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                          : "text-slate-500"
                      }
                    />

                    {!isFullyUnlocked && (
                      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[1px] flex items-center justify-center text-slate-400">
                        <Lock size={14} />
                      </div>
                    )}

                    {/* UNLOCKED SHINE INDICATOR */}
                    {isFullyUnlocked && (
                      <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-slate-950 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" />
                    )}
                  </div>
                </button>

                {/* HIGHLIGHT FLOATING TOOLTIP REVEAL ON HOVER */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-12 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-top-14 transition-all duration-200 z-30 w-max max-w-[180px]">
                  <div className="bg-slate-900/95 border border-amber-400/50 text-white text-[11px] py-1.5 px-3 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.8)] text-center backdrop-blur-md space-y-0.5">
                    <p className="font-extrabold text-white truncate leading-tight">{badge.title}</p>
                    <p className="text-[9px] font-bold text-amber-300 truncate">{badge.yorubaName}</p>
                    <div className="flex items-center justify-center gap-1 pt-0.5 text-[9px] font-black border-t border-slate-800">
                      <span className={isFullyUnlocked ? "text-emerald-400" : "text-slate-400"}>
                        {isFullyUnlocked ? "Unlocked 🎉" : `${badge.progress}%`}
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className="text-amber-400">+{badge.xpReward} XP</span>
                    </div>
                  </div>
                  {/* TOOLTIP ARROW */}
                  <div className="w-2 h-2 bg-slate-900 border-r border-b border-amber-400/50 rotate-45 mx-auto -mt-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* VIEW ALL ACHIEVEMENTS BUTTON (DIRECTS TO FULL PAGE) */}
      <Link
        href="/achievements"
        className="relative z-10 w-full py-3 px-4 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800/90 text-xs font-extrabold text-white flex items-center justify-between transition-all group active:scale-95 shadow-sm"
      >
        <span className="flex items-center gap-2">
          <Trophy size={15} className="text-amber-400" />
          <span>View All Hall of Honors & Badges</span>
        </span>
        <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 group-hover:text-amber-300 transition-all" />
      </Link>

      {/* BADGE DETAIL MODAL (iOS STYLE BOTTOM SHEET / DIALOG) */}
      <AnimatePresence>
        {selectedBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-gradient-to-b from-[#0F1E3D] to-[#0B1528] border border-white/20 rounded-[28px] p-6 max-w-sm w-full text-center space-y-4 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-all active:scale-90"
              >
                <X size={16} />
              </button>

              {/* EMBLEM */}
              <div className="w-16 h-16 mx-auto rounded-2xl p-0.5 bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 shadow-xl flex items-center justify-center">
                <div className="w-full h-full bg-[#0A162B] rounded-[14px] flex items-center justify-center">
                  {React.createElement(selectedBadge.iconComponent, {
                    size: 28,
                    className: "text-amber-300",
                  })}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/15 px-3 py-1 rounded-full border border-amber-400/30 inline-block mb-1.5">
                  {selectedBadge.category} • {selectedBadge.yorubaName}
                </span>
                <h3 className="text-lg font-bold text-white tracking-tight">{selectedBadge.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed font-normal">
                  {selectedBadge.description}
                </p>
              </div>

              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-300">Reward Reward:</span>
                <span className="text-amber-300 font-bold flex items-center gap-1">
                  <Zap size={13} className="text-amber-400 fill-amber-400" />
                  +{selectedBadge.xpReward} XP
                </span>
              </div>

              {selectedBadge.unlocked ? (
                <div className="py-2.5 px-4 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Unlocked ({selectedBadge.unlockedAt})</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-amber-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${selectedBadge.progress}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBadge(null)}
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-300 text-[#0A162B] font-bold text-xs transition-all shadow-md active:scale-95"
                  >
                    Continue Journey ({selectedBadge.progress}% Complete)
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
