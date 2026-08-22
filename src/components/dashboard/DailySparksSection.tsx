"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Clock,
  Zap,
  ChevronDown,
  Award,
  Bookmark,
  ShieldCheck,
  TrendingUp,
  LayoutGrid,
  List,
  Compass,
  CheckCircle2,
  BellRing,
  Sparkles,
} from "lucide-react";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";
import { useMilestoneToast } from "@/context/MilestoneToastContext";

export interface SparkItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  sparksCount: number;
  imageUrl: string;
  isComingSoon?: boolean;
  category?: string;
  xpReward?: number;
  yorubaPhrase?: string;
}

const DEFAULT_SPARKS: SparkItem[] = [
  {
    id: "say-hello",
    title: "Say Hello",
    yorubaPhrase: "Ẹ n lẹ́ o",
    description: "Master the Art of Everyday Greetings in Yorùbá Culture",
    duration: "10 min",
    sparksCount: 3,
    xpReward: 30,
    category: "Greetings",
    imageUrl:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "show-you-care",
    title: "Show You Care",
    yorubaPhrase: "Ẹ kú àbọ̀",
    description: "Express Kindness, Hospitality and Concern the Yorùbá Way",
    duration: "10 min",
    sparksCount: 6,
    xpReward: 60,
    category: "Culture",
    imageUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "introductions",
    title: "Introductions",
    yorubaPhrase: "Orúkọ mi ni...",
    description: "Introduce Yourself with Confidence, Honorifics and Respect",
    duration: "12 min",
    sparksCount: 4,
    xpReward: 40,
    category: "Conversation",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "market-bargaining",
    title: "Market Talk",
    yorubaPhrase: "Èló ni?",
    description: "Learn essential phrases for asking prices and shopping at Ọjà",
    duration: "15 min",
    sparksCount: 5,
    xpReward: 50,
    category: "Daily Life",
    imageUrl:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "numbers-counting",
    title: "Counting",
    yorubaPhrase: "Ọ̀kan dé Èwá",
    description: "Pronounce numbers 1 through 20 with proper tone pitch",
    duration: "8 min",
    sparksCount: 4,
    xpReward: 40,
    category: "Numbers",
    imageUrl:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "proverb-wisdom",
    title: "Òwe Spark",
    yorubaPhrase: "Ancient Wisdom",
    description: "Unpack classic Yorùbá philosophical idioms and moral roots",
    duration: "10 min",
    sparksCount: 5,
    xpReward: 50,
    category: "Culture",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
];

export default function DailySparksSection({
  sparks = DEFAULT_SPARKS,
}: {
  sparks?: SparkItem[];
}) {
  const [openSparkId, setOpenSparkId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [savedQueue, setSavedQueue] = useState<Record<string, boolean>>({});
  const [waitlistMap, setWaitlistMap] = useState<Record<string, boolean>>({});
  const milestoneToast = useMilestoneToast();

  const handleComingSoonClick = (spark: SparkItem, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setWaitlistMap((prev) => ({ ...prev, [spark.id]: true }));
    if (milestoneToast?.triggerMilestoneToast) {
      milestoneToast.triggerMilestoneToast({
        type: "quest",
        title: "Joined Early Access Waitlist!",
        subtitle: `You'll receive instant notification when "${spark.title}" goes live.`,
        xp: 15,
        iconName: "zap",
      });
    }
  };
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categories = ["All", "Greetings", "Culture", "Conversation", "Daily Life", "Numbers"];

  const filteredSparks = sparks.filter((s) => {
    if (selectedCategory === "All") return true;
    return s.category === selectedCategory;
  });

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      // Estimate active index for iOS pagination dots
      const cardWidth = 300;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, filteredSparks.length - 1));
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [filteredSparks, viewMode]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -310 : 310;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = 310;
      scrollRef.current.scrollTo({ left: index * cardWidth, behavior: "smooth" });
      setActiveIndex(index);
    }
  };

  const toggleSpark = (id: string) => {
    setOpenSparkId((prev) => (prev === id ? null : id));
  };

  const toggleQueue = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedQueue((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCategoryBadgeStyle = (category?: string) => {
    switch (category) {
      case "Greetings":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      case "Culture":
        return "bg-sky-500/20 text-sky-300 border-sky-500/40";
      case "Conversation":
        return "bg-indigo-500/20 text-indigo-300 border-indigo-500/40";
      case "Daily Life":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
      case "Numbers":
        return "bg-purple-500/20 text-purple-300 border-purple-500/40";
      default:
        return "bg-slate-800/80 text-slate-200 border-slate-700";
    }
  };

  return (
    <section className="bg-slate-950/90 sm:bg-slate-900/90 rounded-[2.25rem] p-5 sm:p-7 md:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.12)] border border-slate-800/90 text-white relative overflow-hidden backdrop-blur-3xl space-y-6">
      {/* DECORATIVE SPECULAR TOP GLOW & VIBRANT MESH LIGHTING */}
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[2.25rem]" />
      <div className="absolute -top-28 -right-24 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute -bottom-28 -left-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* ================= SECTION HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-black uppercase tracking-wider mb-2 shadow-[0_0_12px_rgba(250,204,21,0.2)]">
            <Zap size={13} className="text-amber-300 fill-amber-300" />
            <span>Live Micro-Lessons</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
            <span>Daily Sparks</span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-full shadow-xs">
              Live Feed
            </span>
          </h2>
          <p className="text-xs font-semibold text-slate-300 mt-1">
            Interactive bite-sized drills • Scroll or tap any card to practice
          </p>
        </div>

        {/* VIEW TOGGLES & SCROLL CONTROLS */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {/* VIEW MODE TOGGLE */}
          <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 shadow-inner">
            <button
              onClick={() => setViewMode("cards")}
              title="Carousel Mode"
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "cards"
                  ? "bg-[#FACC15] text-[#0A162B] shadow-sm font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              title="Ledger Mode"
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "list"
                  ? "bg-[#FACC15] text-[#0A162B] shadow-sm font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <List size={15} />
            </button>
          </div>

          {/* SCROLL CONTROLS (IN CAROUSEL MODE) */}
          {viewMode === "cards" && (
            <PremiumScrollControls
              onScrollLeft={() => handleScroll("left")}
              onScrollRight={() => handleScroll("right")}
              canScrollLeft={canScrollLeft}
              canScrollRight={canScrollRight}
              variant="gold"
              size="md"
            />
          )}

          {/* TOTAL SPARKS BADGE */}
          <div className="bg-slate-800/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-700/80 text-xs font-bold text-slate-200 flex items-center gap-1.5 shadow-sm">
            <Award size={14} className="text-amber-400" />
            <span>{filteredSparks.length} Sparks</span>
          </div>
        </div>
      </div>

      {/* ================= CATEGORY FILTER SEGMENTS (HIGH CONTRAST & CLEAR READABILITY) ================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative z-10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs transition-all whitespace-nowrap active:scale-95 cursor-pointer select-none ${
                isSelected
                  ? "bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-950 font-black shadow-[0_0_20px_rgba(250,204,21,0.35)] ring-2 ring-amber-300/60 scale-105"
                  : "bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 hover:text-white border border-slate-700/80 hover:border-slate-500/80 font-bold shadow-xs"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* ================= VIEW MODE: CAROUSEL WITH NATIVE IOS SWIPING ================= */}
      {viewMode === "cards" && (
        <div className="relative z-10">
          <div
            ref={scrollRef}
            className="flex items-stretch gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth touch-pan-x -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredSparks.map((spark) => {
              const isQueued = !!savedQueue[spark.id];
              return (
                <div
                  key={spark.id}
                  className="group relative bg-[#0F182A] hover:bg-[#15223A] rounded-2xl p-4 sm:p-5 border border-slate-800/90 hover:border-amber-400/60 shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between transition-all duration-300 overflow-hidden backdrop-blur-xl w-[280px] sm:w-[310px] shrink-0 snap-start select-none"
                >
                  {/* TOP ROW: CATEGORY & XP */}
                  <div className="flex items-center justify-between relative z-10 mb-3">
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${getCategoryBadgeStyle(
                        spark.category
                      )}`}
                    >
                      {spark.category || "General"}
                    </span>
                    <div className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-black flex items-center gap-1 shadow-xs">
                      <Zap size={11} className="fill-current" />
                      <span>+{spark.xpReward || spark.sparksCount * 10} XP</span>
                    </div>
                  </div>

                  {/* POSTER IMAGE CONTAINER */}
                  <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3 border border-slate-800 shadow-md bg-slate-950">
                    <Image
                      src={spark.imageUrl}
                      alt={spark.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 310px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    {/* DURATION PILL */}
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/20 text-[11px] font-extrabold text-white shadow-sm">
                      <Clock size={11} className="text-amber-400" />
                      <span>{spark.duration}</span>
                    </div>
                  </div>

                  {/* TITLE & DESCRIPTION */}
                  <div className="relative z-10 mb-4 flex-1">
                    <h3 className="text-base font-extrabold text-white leading-tight tracking-tight group-hover:text-amber-300 transition-colors line-clamp-1">
                      {spark.title} {spark.yorubaPhrase ? `• ${spark.yorubaPhrase}` : ""}
                    </h3>
                    <p className="text-xs font-medium text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                      {spark.description}
                    </p>
                  </div>

                  {/* FOOTER ACTIONS: PRIMARY CTA & BOOKMARK */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80 relative z-10">
                    {spark.isComingSoon ? (
                      <button
                        type="button"
                        onClick={(e) => handleComingSoonClick(spark, e)}
                        className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 border ${
                          waitlistMap[spark.id]
                            ? "bg-emerald-950/70 border-emerald-500/50 text-emerald-300"
                            : "bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-400/30"
                        }`}
                      >
                        {waitlistMap[spark.id] ? (
                          <BellRing size={12} className="text-emerald-400" />
                        ) : (
                          <Sparkles size={12} className="text-amber-300" />
                        )}
                        <span>{waitlistMap[spark.id] ? "Waitlist Joined (+15 XP)" : "Notify Me On Release"}</span>
                      </button>
                    ) : (
                      <Link
                        href={`/journey/${spark.id}`}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 shadow-[0_4px_14px_rgba(250,204,21,0.25)]"
                      >
                        <Play size={12} className="fill-current" />
                        <span>Start Spark</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={(e) => toggleQueue(spark.id, e)}
                      aria-label="Bookmark this spark"
                      className={`p-2.5 rounded-xl border transition-all duration-200 active:scale-95 shrink-0 ${
                        isQueued
                          ? "bg-amber-400/20 border-amber-400/40 text-amber-300"
                          : "bg-slate-800/90 border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-700/90"
                      }`}
                    >
                      <Bookmark
                        size={15}
                        className={isQueued ? "fill-current text-amber-300" : ""}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ================= IOS PAGINATION DOTS & HELPER ================= */}
          <div className="flex items-center justify-between text-xs font-medium text-slate-300 px-1 pt-3 border-t border-slate-800/80">
            <span className="flex items-center gap-1.5 text-amber-300/90 font-semibold">
              <Compass size={13} className="text-amber-400" />
              <span>Swipe horizontally to explore more sparks</span>
            </span>

            {/* IOS PAGINATION INDICATORS */}
            <div className="flex items-center gap-1.5">
              {filteredSparks.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToIndex(i)}
                  aria-label={`Go to spark ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === i ? "w-6 bg-amber-400" : "w-1.5 bg-slate-700 hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= VIEW MODE: ACCORDION LEDGER LIST ================= */}
      {viewMode === "list" && (
        <div className="bg-[#0F182A] border border-slate-800/90 rounded-2xl p-3 md:p-4 shadow-2xl backdrop-blur-xl divide-y divide-slate-800/60 relative z-10">
          {filteredSparks.map((spark) => {
            const isOpen = openSparkId === spark.id;
            const isQueued = !!savedQueue[spark.id];

            return (
              <div key={spark.id} className="py-2 first:pt-1 last:pb-1 transition-all">
                <button
                  type="button"
                  onClick={() => toggleSpark(spark.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 text-left active:scale-[0.99] ${
                    isOpen
                      ? "bg-slate-800/90 border border-slate-700/90 shadow-md"
                      : "hover:bg-slate-800/50 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-700 bg-slate-950 shadow-md">
                      <Image
                        src={spark.imageUrl}
                        alt={spark.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <div className="absolute bottom-1 right-1 bg-slate-950/80 backdrop-blur-sm p-0.5 rounded-md border border-white/20 text-amber-300">
                        <Zap size={10} className="fill-amber-300" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm md:text-base font-bold text-white truncate">
                          {spark.title} {spark.yorubaPhrase ? `• ${spark.yorubaPhrase}` : ""}
                        </h3>
                        {spark.isComingSoon && (
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                            Soon
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock size={12} className="text-amber-400" />
                          {spark.duration}
                        </span>
                        <span>•</span>
                        <span className="text-slate-300 truncate">
                          {spark.description}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <div className="text-right">
                      <div className="text-sm font-bold text-amber-300 flex items-center justify-end gap-1">
                        <span>+{spark.sparksCount}</span>
                        <Zap size={13} className="fill-amber-300" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                        +{spark.xpReward || spark.sparksCount * 10} XP
                      </span>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 px-3 pb-3">
                        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-4 shadow-inner">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                            <div>
                              <p className="text-xs md:text-sm font-medium text-slate-200">
                                {spark.description}
                              </p>
                              <p className="text-[11px] font-semibold text-slate-400 mt-1">
                                Complete this interactive module to build real-world conversation skills.
                              </p>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 shrink-0">
                              <ShieldCheck size={14} className="text-emerald-400" />
                              <span>Verified Reward</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                            <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                                Duration
                              </span>
                              <span className="text-white flex items-center justify-center gap-1 mt-0.5">
                                <Clock size={12} className="text-sky-400" />
                                {spark.duration}
                              </span>
                            </div>
                            <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                                Reward
                              </span>
                              <span className="text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                                <Zap size={12} className="fill-amber-300" />
                                {spark.sparksCount} Sparks
                              </span>
                            </div>
                            <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                                XP Bonus
                              </span>
                              <span className="text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                                <Award size={12} />
                                +{spark.xpReward || spark.sparksCount * 10} XP
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                            {spark.isComingSoon ? (
                              <button
                                type="button"
                                onClick={(e) => handleComingSoonClick(spark, e)}
                                className={`w-full sm:flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-96 border ${
                                  waitlistMap[spark.id]
                                    ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-300"
                                    : "bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-400/40"
                                }`}
                              >
                                {waitlistMap[spark.id] ? (
                                  <BellRing size={15} className="text-emerald-400" />
                                ) : (
                                  <Sparkles size={15} className="text-amber-300" />
                                )}
                                <span>
                                  {waitlistMap[spark.id]
                                    ? "Waitlist Joined (+15 XP) • Early Access Set"
                                    : "Notify Me On Release • Early Access"}
                                </span>
                              </button>
                            ) : (
                              <Link
                                href={`/journey/${spark.id}`}
                                className="w-full sm:flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-96 bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 font-black"
                              >
                                <Play size={15} className="fill-current" />
                                <span>Start Spark</span>
                              </Link>
                            )}

                            <button
                              type="button"
                              onClick={(e) => toggleQueue(spark.id, e)}
                              className={`w-full sm:w-auto py-3 px-5 rounded-xl font-bold text-xs border flex items-center justify-center gap-2 transition-all active:scale-96 shrink-0 ${
                                isQueued
                                  ? "bg-amber-400/20 border-amber-400/40 text-amber-300"
                                  : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-white"
                              }`}
                            >
                              <Bookmark size={14} className={isQueued ? "fill-amber-300" : ""} />
                              <span>{isQueued ? "Queued" : "Save to Queue"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}


