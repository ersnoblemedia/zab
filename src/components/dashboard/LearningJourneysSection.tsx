"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Footprints,
  ArrowUpRight,
  X,
  Play,
  ShieldCheck,
  CreditCard,
  Crown,
  Award,
  Compass,
  Zap,
  Grid,
  ListFilter,
} from "lucide-react";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";

export interface JourneyItem {
  id: string;
  title: string;
  duration: string;
  stepsCount: number;
  imageUrl: string;
  level?: string;
  xpReward?: number;
}

const DEFAULT_JOURNEYS: JourneyItem[] = [
  {
    id: "intro-cultural-basics",
    title: "Introduction to Yorùbá & Cultural Basics",
    duration: "120 min",
    stepsCount: 12,
    level: "Foundation",
    xpReward: 350,
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "colors-shapes",
    title: "Colors, Shapes & Visual Descriptions",
    duration: "20 min",
    stepsCount: 10,
    level: "Beginner",
    xpReward: 200,
    imageUrl:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "family-social",
    title: "Family, Elders & Social Interactions",
    duration: "25 min",
    stepsCount: 10,
    level: "Intermediate",
    xpReward: 250,
    imageUrl:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "numbers-time",
    title: "Numbers, Time & Daily Market Activities",
    duration: "30 min",
    stepsCount: 10,
    level: "Intermediate",
    xpReward: 280,
    imageUrl:
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop",
  },
];

export default function LearningJourneysSection({
  journeys = DEFAULT_JOURNEYS,
}: {
  journeys?: JourneyItem[];
}) {
  const [selectedJourney, setSelectedJourney] = useState<JourneyItem | null>(null);
  const [viewMode, setViewMode] = useState<"scroll" | "grid">("scroll");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 15);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 15);

      const cardWidth = 316;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(0, index), journeys.length - 1));
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [journeys, viewMode]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -316 : 316;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = 316;
      scrollRef.current.scrollTo({ left: index * cardWidth, behavior: "smooth" });
      setActiveIndex(index);
    }
  };

  return (
    <section className="bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 rounded-[2rem] p-5 sm:p-7 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/15 text-white relative overflow-hidden backdrop-blur-2xl">
      {/* DECORATIVE SPECULAR GLOW */}
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[2rem]" />
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-2">
            <CreditCard size={13} className="text-amber-300" />
            <span>Curriculum Tracks</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Learning Journeys
          </h2>
          <p className="text-xs font-medium text-slate-300 mt-1">
            Structured cultural fluency tracks • Tap any track to inspect curriculum
          </p>
        </div>

        {/* HEADER RIGHT: VIEW TOGGLE & TRACK COUNT */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* VIEW MODE TOGGLE */}
          <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setViewMode("scroll")}
              title="Carousel Mode"
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "scroll"
                  ? "bg-white text-[#0A162B] shadow-sm font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ListFilter size={15} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              title="Grid Mode"
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "grid"
                  ? "bg-white text-[#0A162B] shadow-sm font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Grid size={15} />
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Award size={14} className="text-amber-400" />
            <span>{journeys.length} Tracks</span>
          </div>
        </div>
      </div>

      {/* JOURNEY CARDS CONTAINER */}
      <div className="relative z-10">
        <div
          ref={scrollRef}
          className={
            viewMode === "scroll"
              ? "flex items-stretch gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          }
        >
          {journeys.map((journey, idx) => {
            return (
              <motion.button
                key={journey.id}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedJourney(journey)}
                className={`group text-left relative bg-white/5 hover:bg-white/[0.08] p-4 sm:p-5 rounded-2xl border border-white/15 shadow-lg flex flex-col justify-between min-h-[220px] transition-all duration-200 active:scale-[0.98] overflow-hidden cursor-pointer backdrop-blur-md ${
                  viewMode === "scroll" ? "w-[270px] sm:w-[290px] shrink-0 snap-start select-none" : "w-full"
                }`}
              >
                {/* TOP CARD ROW: CHIP & XP */}
                <div className="flex items-center justify-between relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    Track #{idx + 1} • {journey.level || "Beginner"}
                  </span>
                  <div className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-[10px] font-bold text-amber-300 flex items-center gap-1">
                    <Zap size={10} className="fill-current" />
                    <span>+{journey.xpReward || 250} XP</span>
                  </div>
                </div>

                {/* CARD TITLE & AVATAR THUMBNAIL */}
                <div className="my-3 relative z-10 flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/20 shadow-md shrink-0 bg-slate-800">
                    <Image
                      src={journey.imageUrl}
                      alt={journey.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <h3 className="text-sm font-bold tracking-tight line-clamp-2 leading-snug text-white group-hover:text-amber-300 transition-colors">
                      {journey.title}
                    </h3>
                  </div>
                </div>

                {/* CARD FOOTER: STEPS & ARROW INDICATOR */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between relative z-10 text-xs font-semibold">
                  <div className="text-slate-300 flex items-center gap-1.5">
                    <Footprints size={13} className="text-amber-400" />
                    <span>{journey.stepsCount} Steps • {journey.duration}</span>
                  </div>

                  <div className="w-7 h-7 rounded-lg bg-white/10 group-hover:bg-amber-400 group-hover:text-[#0A162B] text-slate-200 border border-white/15 flex items-center justify-center transition-all duration-200 shrink-0">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* BELOW CARDS: PAGINATION DOTS & SCROLL CONTROLS (CAROUSEL MODE) */}
        {viewMode === "scroll" && (
          <div className="mt-2 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* HINT AND PROGRESS DOTS */}
            <div className="flex items-center gap-4">
              <span className="text-[11px] font-medium text-slate-300 flex items-center gap-1.5">
                <Compass size={13} className="text-amber-300 shrink-0" />
                <span>Swipe to explore tracks</span>
              </span>

              {/* PAGINATION DOTS INDICATOR */}
              <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-full border border-white/10">
                {journeys.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`Go to track ${idx + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      activeIndex === idx
                        ? "w-5 h-1.5 bg-amber-400 shadow-xs"
                        : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* BOTTOM PREMIUM SCROLL CONTROLS */}
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <span className="text-[11px] font-bold text-slate-400">
                {activeIndex + 1} of {journeys.length}
              </span>
              <PremiumScrollControls
                onScrollLeft={() => handleScroll("left")}
                onScrollRight={() => handleScroll("right")}
                canScrollLeft={canScrollLeft}
                canScrollRight={canScrollRight}
                variant="gold"
                size="sm"
                leftAriaLabel="Scroll journeys left"
                rightAriaLabel="Scroll journeys right"
              />
            </div>
          </div>
        )}
      </div>

      {/* MOBILE BOTTOM SHEET DRAWER VIA FRAMER MOTION */}
      <AnimatePresence>
        {selectedJourney && (
          <>
            {/* DARK BACKDROP OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedJourney(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end justify-center p-0 md:p-4"
            >
              {/* MOBILE BOTTOM SHEET DRAWER CONTAINER */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 26, stiffness: 260 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl bg-[#0B1739] text-white rounded-t-[2.5rem] md:rounded-[2.5rem] p-6 md:p-8 border-t md:border border-white/20 shadow-[0_-10px_40px_rgba(0,0,0,0.6)] relative overflow-hidden z-50 max-h-[90vh] flex flex-col"
              >
                {/* DRAWER TOP DRAG HANDLE */}
                <div
                  className="w-12 h-1.5 bg-white/30 rounded-full mx-auto mb-6 shrink-0 cursor-pointer"
                  onClick={() => setSelectedJourney(null)}
                />

                {/* CLOSE BUTTON */}
                <button
                  type="button"
                  onClick={() => setSelectedJourney(null)}
                  className="absolute top-6 right-6 w-9 h-9 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 flex items-center justify-center transition-all active:scale-95"
                  aria-label="Close drawer"
                >
                  <X size={18} />
                </button>

                {/* DRAWER CONTENT */}
                <div className="space-y-6 overflow-y-auto pr-1">
                  {/* HEADER WITH BADGE & IMAGE */}
                  <div className="flex items-start gap-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-xl bg-slate-800">
                      <Image
                        src={selectedJourney.imageUrl}
                        alt={selectedJourney.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    <div className="pr-8">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 text-[#FACC15] text-[10px] font-black uppercase tracking-wider mb-1.5">
                        <Crown size={11} />
                        <span>Curriculum Vault</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-black text-white leading-tight">
                        {selectedJourney.title}
                      </h3>
                    </div>
                  </div>

                  {/* BANKING METRICS GRID */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Total Steps
                      </span>
                      <span className="text-base md:text-lg font-black text-[#FACC15] flex items-center gap-1.5 mt-1">
                        <Footprints size={18} />
                        {selectedJourney.stepsCount} Steps
                      </span>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Estimated Time
                      </span>
                      <span className="text-base md:text-lg font-black text-sky-300 flex items-center gap-1.5 mt-1">
                        <Clock size={18} />
                        {selectedJourney.duration}
                      </span>
                    </div>
                  </div>

                  {/* SUMMARY PARAGRAPH */}
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                      <ShieldCheck size={16} />
                      <span>Curriculum Verified Track • +{selectedJourney.xpReward || 250} XP</span>
                    </div>
                    <p className="text-xs font-medium text-slate-300 leading-relaxed">
                      Embark on this guided journey to build vocabulary, master proper tonal accents, and unlock cultural achievements step by step.
                    </p>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <Link
                      href={`/journey/${selectedJourney.id}`}
                      className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-[#0B1739] font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 transition-all active:scale-95 text-center"
                    >
                      <Play size={18} className="fill-current" />
                      <span>Begin Journey</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedJourney(null)}
                      className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all active:scale-95"
                    >
                      Close Drawer
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
