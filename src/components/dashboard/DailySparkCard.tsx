"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Clock, Zap, Gem, Sparkles, BellRing } from "lucide-react";
import { motion } from "framer-motion";
import { SparkItem } from "./DailySparksSection";
import { useMilestoneToast } from "@/context/MilestoneToastContext";

interface DailySparkCardProps {
  spark: SparkItem;
}

export default function DailySparkCard({ spark }: DailySparkCardProps) {
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const milestoneToast = useMilestoneToast();

  const handleComingSoonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setWaitlistJoined(true);
    if (milestoneToast?.triggerMilestoneToast) {
      milestoneToast.triggerMilestoneToast({
        type: "quest",
        title: "Joined Waitlist!",
        subtitle: `You'll be first to access "${spark.title}" on release.`,
        xp: 10,
        iconName: "zap",
      });
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative rounded-3xl overflow-hidden bg-[#1A366F] border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex flex-col justify-between transition-all duration-300 hover:border-[#FACC15]/60 hover:shadow-[0_20px_40px_rgba(250,204,21,0.25)]"
    >
      {/* 3D GLOWING AMBIENT BACKGROUND */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FACC15]/10 rounded-full blur-2xl group-hover:bg-[#FACC15]/20 transition-all pointer-events-none" />

      {/* IMAGE BANNER */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-900">
        <Image
          src={spark.imageUrl}
          alt={spark.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A366F] via-[#1A366F]/40 to-black/30" />

        {/* 3D FLOATING PLAY BUTTON */}
        {!spark.isComingSoon ? (
          <Link
            href={`/journey/${spark.id}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#FACC15] to-[#EAB308] text-[#1A366F] flex items-center justify-center shadow-[0_8px_25px_rgba(250,204,21,0.5)] border border-white/40 group-hover:scale-110 transition-transform duration-300"
            >
              <Play size={22} className="fill-current ml-0.5" />
            </motion.div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleComingSoonClick}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 p-4 group/lock cursor-pointer transition-all hover:bg-black/75"
          >
            <span className="bg-[#FACC15] text-[#1A366F] font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg border border-white/30 group-hover/lock:scale-105 transition-transform flex items-center gap-1.5">
              {waitlistJoined ? <BellRing size={13} className="text-emerald-700 animate-bounce" /> : <Sparkles size={13} />}
              {waitlistJoined ? "Waitlist Joined!" : "Coming Soon"}
            </span>
            <span className="text-[11px] font-semibold text-slate-200 text-center opacity-90 group-hover/lock:text-white">
              {waitlistJoined ? "Notification enabled (+10 XP)" : "Click to get notified on release"}
            </span>
          </button>
        )}

        {/* TOP SPARK BADGE */}
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-xl text-[10px] font-black text-white flex items-center gap-1 shadow-sm whitespace-nowrap shrink-0">
          <Gem size={12} className="text-[#FACC15] shrink-0" />
          <span>Daily Spark</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col justify-between flex-1 relative z-10">
        <div>
          <h3 className="text-xl font-black text-white group-hover:text-[#FACC15] transition-colors mb-1 leading-snug">
            {spark.title}
          </h3>
          <p className="text-xs font-medium text-slate-200 line-clamp-2 leading-relaxed opacity-90">
            {spark.description}
          </p>
        </div>

        {/* METADATA FOOTER */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-200 pt-4 mt-3 border-t border-white/10">
          <span className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-xl border border-white/10">
            <Clock size={14} className="text-[#6CCEEA]" />
            {spark.duration}
          </span>
          <span className="flex items-center gap-1.5 bg-[#FACC15]/10 px-2.5 py-1 rounded-xl border border-[#FACC15]/30 text-[#FACC15]">
            <Zap size={14} className="fill-[#FACC15]" />
            {spark.sparksCount} sparks
          </span>
        </div>
      </div>
    </motion.div>
  );
}

