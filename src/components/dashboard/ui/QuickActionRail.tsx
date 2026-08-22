"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  Zap,
  Mic,
  MessageSquareCode,
  Layers,
  Trophy,
  ArrowUpRight,
  Headphones,
  BookOpen,
} from "lucide-react";
import { motion } from "framer-motion";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";

interface QuickActionRailProps {
  firstSparkId?: string;
}

export default function QuickActionRail({ firstSparkId }: QuickActionRailProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const actions = [
    {
      id: "spark",
      label: "Start 60s Spark",
      icon: Zap,
      href: firstSparkId ? `/journey/${firstSparkId}` : "/journey/1",
      badge: "Fast Practice",
      isPrimary: true,
      xp: "+25 XP",
      iconBg: "bg-[#0A162B] text-amber-300",
    },
    {
      id: "para",
      label: "Pàrà Pronounce",
      icon: Mic,
      href: "/ai/para",
      badge: "AI Speech Studio",
      xp: "+20 XP",
      iconBg: "bg-sky-100 text-sky-700 border border-sky-200",
    },
    {
      id: "ore",
      label: "Ọ̀rẹ́ AI Chat",
      icon: MessageSquareCode,
      href: "/ai/ore",
      badge: "Live Companion",
      xp: "+30 XP",
      iconBg: "bg-purple-100 text-purple-700 border border-purple-200",
    },
    {
      id: "owe",
      label: "Òwe Stories",
      icon: Headphones,
      href: "/ai/owe",
      badge: "Yorùbá Audio Lore",
      xp: "+35 XP",
      iconBg: "bg-orange-100 text-orange-700 border border-orange-200",
    },
    {
      id: "flashcards",
      label: "Vocabulary Cards",
      icon: Layers,
      href: "/ai/para",
      badge: "Tone Mark Cards",
      xp: "+15 XP",
      iconBg: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    },
    {
      id: "proverbs",
      label: "Proverb Deck",
      icon: BookOpen,
      href: "/ai/owe",
      badge: "Cultural Wisdom",
      xp: "+40 XP",
      iconBg: "bg-indigo-100 text-indigo-700 border border-indigo-200",
    },
    {
      id: "marketplace",
      label: "XP Marketplace",
      icon: Trophy,
      href: "/marketplace",
      badge: "Reward Store",
      xp: "Rewards",
      iconBg: "bg-amber-100 text-amber-800 border border-amber-200",
    },
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-3 relative">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <span>Quick Practice Shortcuts</span>
            <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-300/80 shadow-xs">
              {actions.length} Sessions
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex text-[11px] font-semibold text-slate-500">
            Swipe or use arrows
          </span>
          <PremiumScrollControls
            onScrollLeft={() => handleScroll("left")}
            onScrollRight={() => handleScroll("right")}
            canScrollLeft={canScrollLeft}
            canScrollRight={canScrollRight}
            variant="gold"
            size="sm"
            leftAriaLabel="Scroll shortcuts left"
            rightAriaLabel="Scroll shortcuts right"
          />
        </div>
      </div>

      {/* HORIZONTAL SCROLL RAIL */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 -mx-1 px-1 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.id}
                href={act.href}
                className={`snap-start shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md group select-none ${
                  act.isPrimary
                    ? "bg-gradient-to-r from-amber-400 via-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-[#0A162B] border-amber-500/40 font-bold shadow-[0_4px_16px_rgba(250,204,21,0.3)]"
                    : "bg-white hover:bg-slate-50/90 text-slate-900 border-slate-200/90 hover:border-slate-300 shadow-sm"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                    act.isPrimary
                      ? "bg-[#0A162B] text-amber-300 shadow-xs"
                      : `${act.iconBg} shadow-xs`
                  }`}
                >
                  <Icon size={16} strokeWidth={2.2} />
                </div>

                <div className="text-left min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`block text-xs font-black tracking-tight whitespace-nowrap ${
                        act.isPrimary ? "text-[#0A162B]" : "text-slate-900 group-hover:text-amber-700 transition-colors"
                      }`}
                    >
                      {act.label}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                        act.isPrimary
                          ? "bg-[#0A162B] text-amber-300"
                          : "bg-amber-100/90 text-amber-900 border border-amber-200/90"
                      }`}
                    >
                      {act.xp}
                    </span>
                  </div>
                  <span
                    className={`block text-[10px] font-semibold tracking-wide ${
                      act.isPrimary ? "text-[#0A162B]/80" : "text-slate-500 group-hover:text-slate-600"
                    }`}
                  >
                    {act.badge}
                  </span>
                </div>

                <ArrowUpRight
                  size={14}
                  strokeWidth={2.2}
                  className={`ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 ${
                    act.isPrimary ? "text-[#0A162B]" : "text-slate-400 group-hover:text-slate-800"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

