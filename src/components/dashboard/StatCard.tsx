"use client";

import React from "react";
import { motion } from "framer-motion";

export interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconBgClass: string;
  iconTextClass: string;
}

export default function StatCard({
  label,
  value,
  icon,
  iconBgClass,
  iconTextClass,
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 rounded-[22px] p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all flex items-center justify-between text-white min-w-0 border border-white/15 backdrop-blur-xl group relative overflow-hidden w-full"
    >
      {/* AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />

      <div className="min-w-0 flex-1 pr-3 z-10 flex flex-col justify-center">
        <p className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 leading-snug break-words">
          {label}
        </p>
        <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight break-words">
          {value}
        </h4>
      </div>

      {/* ICON BADGE CONTAINER */}
      <div
        className={`shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${iconBgClass} flex items-center justify-center ${iconTextClass} shadow-md border border-white/20 group-hover:scale-105 transition-transform duration-200 z-10 backdrop-blur-md`}
      >
        <div className="transform-gpu">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
