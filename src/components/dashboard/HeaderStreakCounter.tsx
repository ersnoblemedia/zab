"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Trophy, CheckCircle2, Zap } from "lucide-react";

export function HeaderStreakCounter() {
  const [streak, setStreak] = useState(7);
  const [goalAchieved, setGoalAchieved] = useState(false);
  const [triggerGlow, setTriggerGlow] = useState(false);
  const [dailyProgress, setDailyProgress] = useState(80); // 80% towards daily goal

  const handleAchieveGoal = () => {
    if (triggerGlow) return;

    // Trigger intense 3D flame and glow effect
    setTriggerGlow(true);
    const newProgress = Math.min(dailyProgress + 20, 100);
    setDailyProgress(newProgress);

    if (newProgress >= 100 && !goalAchieved) {
      setGoalAchieved(true);
      setStreak((prev) => prev + 1);
    }

    // Reset glow animation state after 2 seconds
    setTimeout(() => {
      setTriggerGlow(false);
    }, 2000);
  };

  return (
    <div className="relative group shrink-0">
      {/* 3D EXPANDING LIGHT HALO ON GOAL ACHIEVED */}
      <AnimatePresence>
        {triggerGlow && (
          <>
            {/* Outward Radial Blur Burst */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0.8, 0], scale: [0.8, 1.8, 2.4] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-300 blur-2xl pointer-events-none z-0"
            />

            {/* Glowing Golden Ring Shockwave */}
            <motion.div
              initial={{ opacity: 1, scale: 0.9 }}
              animate={{ opacity: 0, scale: 2.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 rounded-2xl border-2 border-[#FACC15] shadow-[0_0_30px_#FACC15] pointer-events-none z-0"
            />
          </>
        )}
      </AnimatePresence>

      {/* MAIN STREAK BADGE CONTAINER */}
      <motion.button
        onClick={handleAchieveGoal}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        title="Click to log practice and trigger Daily Goal animation!"
        className={`relative z-10 flex items-center gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-2xl backdrop-blur-xl transition-all duration-300 border shadow-lg shrink-0 ${
          triggerGlow
            ? "bg-gradient-to-r from-amber-500/40 via-orange-500/40 to-yellow-400/40 border-[#FACC15] shadow-[#FACC15]/50 text-white"
            : goalAchieved
            ? "bg-gradient-to-r from-emerald-500/20 via-amber-500/20 to-sky-500/20 border-emerald-400/50 text-white"
            : "bg-white/10 hover:bg-white/20 border-white/15 text-slate-100"
        }`}
      >
        {/* FRAMER MOTION FIRE ANIMATION */}
        <div className="relative flex items-center justify-center shrink-0">
          {/* Ambient Flame Glow behind icon */}
          <motion.div
            animate={{
              scale: triggerGlow ? [1, 1.8, 1.3, 1.9, 1] : [1, 1.2, 1, 1.15, 1],
              opacity: triggerGlow ? [0.6, 1, 0.8, 1, 0.6] : [0.4, 0.7, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: triggerGlow ? 0.8 : 1.8,
              ease: "easeInOut",
            }}
            className="absolute w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-500 blur-md pointer-events-none"
          />

          {/* Animated Flame Icon */}
          <motion.div
            animate={{
              scale: triggerGlow
                ? [1, 1.45, 1.1, 1.5, 1]
                : [1, 1.12, 0.95, 1.1, 1],
              rotate: triggerGlow
                ? [0, -12, 12, -18, 18, 0]
                : [0, -6, 6, -3, 3, 0],
              y: triggerGlow ? [0, -4, 0, -5, 0] : [0, -1, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: triggerGlow ? 0.6 : 2.2,
              ease: "easeInOut",
            }}
            className="relative z-10 text-[#E8702A] flex items-center justify-center filter drop-shadow-[0_0_8px_rgba(232,112,42,0.8)]"
          >
            <Flame
              size={18}
              className={`transition-colors duration-300 sm:w-5 sm:h-5 ${
                triggerGlow || goalAchieved
                  ? "fill-[#FACC15] text-[#E8702A]"
                  : "fill-[#E8702A] text-[#FACC15]"
              }`}
            />
          </motion.div>
        </div>

        {/* STREAK TEXT & PROGRESS INDICATOR */}
        <div className="text-left leading-none shrink-0">
          <div className="flex items-center gap-1">
            <span className="text-[11px] sm:text-xs font-black text-white tracking-tight whitespace-nowrap">
              {streak} Day Streak
            </span>
            {goalAchieved ? (
              <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
            ) : (
              <Zap size={11} className="text-[#FACC15] fill-[#FACC15] shrink-0" />
            )}
          </div>
          <div className="w-12 sm:w-16 h-1.5 bg-black/40 rounded-full mt-1 overflow-hidden border border-white/10 relative">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${dailyProgress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-full rounded-full ${
                dailyProgress >= 100
                  ? "bg-gradient-to-r from-[#FACC15] to-emerald-400"
                  : "bg-gradient-to-r from-amber-500 to-orange-400"
              }`}
            />
          </div>
        </div>

        {/* QUICK GOAL BADGE */}
        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-lg bg-black/40 text-amber-300 border border-amber-400/30 hidden md:inline-block shrink-0">
          {dailyProgress >= 100 ? "Goal Met!" : `${dailyProgress}%`}
        </span>
      </motion.button>

      {/* GOAL ACHIEVED TOAST/POPUP NOTIFICATION */}
      <AnimatePresence>
        {triggerGlow && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0D1C3A]/95 border border-[#FACC15] px-3 py-1.5 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-1.5 text-xs text-white z-50 pointer-events-none"
          >
            <Trophy size={14} className="text-[#FACC15]" />
            <span className="font-extrabold text-[#FACC15]">
              {dailyProgress >= 100 ? "New Daily Goal Achieved! +50 XP" : "Goal Progress Logged! +20 XP"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default HeaderStreakCounter;
