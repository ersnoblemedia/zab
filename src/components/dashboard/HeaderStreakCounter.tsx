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
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        title="Click to log practice and maintain your streak"
        className={`relative z-10 flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl backdrop-blur-md transition-all duration-200 border shrink-0 text-xs font-bold ${
          triggerGlow
            ? "bg-amber-400/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/20"
            : goalAchieved
            ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
            : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-200"
        }`}
      >
        {/* Animated Flame Icon */}
        <div className="relative flex items-center justify-center shrink-0">
          <Flame
            size={14}
            className={`transition-colors duration-200 ${
              triggerGlow || goalAchieved
                ? "fill-amber-400 text-amber-400"
                : "fill-orange-400 text-orange-400"
            }`}
          />
        </div>

        {/* STREAK TEXT */}
        <span className="whitespace-nowrap">
          <span>{streak}d</span>
          <span className="hidden sm:inline"> streak</span>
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
