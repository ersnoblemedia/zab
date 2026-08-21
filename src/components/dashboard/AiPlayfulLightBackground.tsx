"use client";

import React from "react";

interface AiPlayfulLightBackgroundProps {
  children?: React.ReactNode;
}

export default function AiPlayfulLightBackground({
  children,
}: AiPlayfulLightBackgroundProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#FAF9F5]">
      {/* SOFT WARM PASTEL GRADIENTS */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-amber-200/35 blur-3xl" />
      <div className="absolute top-1/4 -right-32 w-80 h-80 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="absolute top-2/3 -left-32 w-80 h-80 rounded-full bg-yellow-200/30 blur-3xl" />
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl" />

      {/* TACTILE SUBTLE POLKA DOT PATTERN FOR YOUTHFUL LEARNING APPRECIATION */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(#1E293B 1.5px, transparent 1.5px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* FRIENDLY DECORATIVE PLAYFUL SKY MOTIFS */}
      <div className="absolute top-6 right-8 sm:right-24 w-32 h-32 pointer-events-none opacity-80">
        {/* WARM SMILING SUN / SPARKS */}
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-20 h-20 rounded-full bg-amber-400/20 blur-xl animate-pulse" />
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-sm">
            <defs>
              <radialGradient id="playfulSunGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="60%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#F59E0B" />
              </radialGradient>
            </defs>
            <g stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" opacity="0.75">
              <line x1="50" y1="8" x2="50" y2="16" />
              <line x1="50" y1="84" x2="50" y2="92" />
              <line x1="8" y1="50" x2="16" y2="50" />
              <line x1="84" y1="50" x2="92" y2="50" />
              <line x1="20" y1="20" x2="26" y2="26" />
              <line x1="74" y1="74" x2="80" y2="80" />
              <line x1="20" y1="80" x2="26" y2="74" />
              <line x1="74" y1="26" x2="80" y2="20" />
            </g>
            <circle cx="50" cy="50" r="22" fill="url(#playfulSunGrad)" />
            {/* Friendly Little Wink Face */}
            <circle cx="43" cy="46" r="2.5" fill="#78350F" />
            <circle cx="57" cy="46" r="2.5" fill="#78350F" />
            <path
              d="M 44 54 Q 50 60 56 54"
              stroke="#78350F"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* SOFT FLOATING CLOUD ELEMENTS */}
      <div className="absolute top-28 left-8 sm:left-20 w-28 h-8 rounded-full bg-white/70 backdrop-blur-sm border border-slate-200/40 shadow-sm opacity-70 hidden md:block" />
      <div className="absolute top-72 right-12 w-36 h-10 rounded-full bg-white/60 backdrop-blur-sm border border-slate-200/30 shadow-sm opacity-60 hidden lg:block" />

      {/* SUBTLE GEOMETRIC AMBIENT ACCENTS */}
      <div className="absolute top-16 left-1/4 w-2 h-2 rounded-full bg-amber-400/50" />
      <div className="absolute top-48 right-1/3 w-2.5 h-2.5 rounded-full bg-sky-400/40" />
      <div className="absolute bottom-32 left-1/3 w-2 h-2 rounded-full bg-emerald-400/40" />

      {children}
    </div>
  );
}
