"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export interface PremiumScrollControlsProps {
  onScrollLeft: () => void;
  onScrollRight: () => void;
  canScrollLeft?: boolean;
  canScrollRight?: boolean;
  variant?: "gold" | "glass" | "dark" | "light" | "ios-pill";
  size?: "sm" | "md" | "lg";
  leftAriaLabel?: string;
  rightAriaLabel?: string;
  className?: string;
  counter?: string;
}

export function PremiumScrollControls({
  onScrollLeft,
  onScrollRight,
  canScrollLeft = true,
  canScrollRight = true,
  variant = "gold",
  size = "md",
  leftAriaLabel = "Scroll left",
  rightAriaLabel = "Scroll right",
  className = "",
  counter,
}: PremiumScrollControlsProps) {
  // Size dimensions
  const sizeClasses = {
    sm: {
      btn: "p-1.5 rounded-lg",
      icon: 14,
      container: "p-0.5 gap-0.5 rounded-xl",
      counterText: "text-[10px] px-1.5",
    },
    md: {
      btn: "p-2 rounded-xl",
      icon: 16,
      container: "p-1 gap-1 rounded-2xl",
      counterText: "text-xs px-2",
    },
    lg: {
      btn: "p-2.5 rounded-2xl",
      icon: 18,
      container: "p-1.5 gap-1.5 rounded-[1.25rem]",
      counterText: "text-xs px-2.5",
    },
  }[size];

  // Theme variant styles for iOS & Banking feel
  const variantStyles = {
    gold: {
      container:
        "bg-[#0B1739]/90 backdrop-blur-xl border border-amber-400/40 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.15)]",
      activeBtn:
        "bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#EAB308] text-[#0B1739] shadow-[0_2px_8px_rgba(250,204,21,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)] font-black hover:brightness-105",
      disabledBtn: "text-slate-500/40 opacity-30 cursor-not-allowed bg-transparent",
      counterColor: "text-amber-300 font-mono font-bold",
    },
    glass: {
      container:
        "bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_4px_16px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.2)]",
      activeBtn:
        "bg-white/25 hover:bg-white/35 text-white shadow-[0_2px_8px_rgba(255,255,255,0.15),inset_0_1px_1px_rgba(255,255,255,0.4)] font-bold",
      disabledBtn: "text-white/20 opacity-25 cursor-not-allowed bg-transparent",
      counterColor: "text-white font-mono font-bold",
    },
    dark: {
      container:
        "bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]",
      activeBtn:
        "bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/30 shadow-[0_2px_6px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] font-bold",
      disabledBtn: "text-slate-600 opacity-25 cursor-not-allowed bg-transparent",
      counterColor: "text-slate-300 font-mono font-bold",
    },
    light: {
      container:
        "bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]",
      activeBtn:
        "bg-slate-900 text-white hover:bg-slate-800 shadow-[0_2px_8px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.2)] font-bold",
      disabledBtn: "text-slate-300 opacity-30 cursor-not-allowed bg-transparent",
      counterColor: "text-slate-900 font-mono font-bold",
    },
    "ios-pill": {
      container:
        "bg-black/30 backdrop-blur-2xl border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.3)]",
      activeBtn:
        "bg-white text-slate-950 shadow-[0_2px_10px_rgba(255,255,255,0.3),inset_0_1px_0_rgba(255,255,255,1)] font-black hover:bg-slate-100",
      disabledBtn: "text-white/20 opacity-20 cursor-not-allowed bg-transparent",
      counterColor: "text-white font-mono font-bold",
    },
  }[variant];

  return (
    <div
      className={`inline-flex items-center select-none ${sizeClasses.container} ${variantStyles.container} ${className}`}
    >
      {/* LEFT SCROLL BUTTON */}
      <motion.button
        type="button"
        onClick={onScrollLeft}
        disabled={!canScrollLeft}
        aria-label={leftAriaLabel}
        whileHover={canScrollLeft ? { scale: 1.08 } : undefined}
        whileTap={canScrollLeft ? { scale: 0.92 } : undefined}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`${sizeClasses.btn} flex items-center justify-center transition-all duration-200 ${
          canScrollLeft ? variantStyles.activeBtn : variantStyles.disabledBtn
        }`}
      >
        <ChevronLeft size={sizeClasses.icon} strokeWidth={2.5} />
      </motion.button>

      {/* OPTIONAL COUNTER (E.G. 1/8) */}
      {counter && (
        <span className={`${sizeClasses.counterText} ${variantStyles.counterColor}`}>
          {counter}
        </span>
      )}

      {/* RIGHT SCROLL BUTTON */}
      <motion.button
        type="button"
        onClick={onScrollRight}
        disabled={!canScrollRight}
        aria-label={rightAriaLabel}
        whileHover={canScrollRight ? { scale: 1.08 } : undefined}
        whileTap={canScrollRight ? { scale: 0.92 } : undefined}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`${sizeClasses.btn} flex items-center justify-center transition-all duration-200 ${
          canScrollRight ? variantStyles.activeBtn : variantStyles.disabledBtn
        }`}
      >
        <ChevronRight size={sizeClasses.icon} strokeWidth={2.5} />
      </motion.button>
    </div>
  );
}
