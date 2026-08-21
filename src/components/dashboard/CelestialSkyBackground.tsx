"use client";

import React, { useState, useEffect } from "react";

export type CelestialMode = "auto" | "day" | "night";

interface CelestialSkyBackgroundProps {
  mode?: CelestialMode;
  onModeChange?: (mode: CelestialMode) => void;
  children?: React.ReactNode;
}

export default function CelestialSkyBackground({
  mode,
  onModeChange,
  children,
}: CelestialSkyBackgroundProps) {
  const [currentHour, setCurrentHour] = useState<number>(19); // Default to night unless detected
  const [activeMode, setActiveMode] = useState<CelestialMode>(mode || "auto");

  useEffect(() => {
    const hour = new Date().getHours();
    setCurrentHour(hour);

    // Read stored preference if mode prop is not explicitly passed
    if (!mode && typeof window !== "undefined") {
      const saved = localStorage.getItem("zabbot_celestial_mode") as CelestialMode;
      if (saved) {
        setActiveMode(saved);
      }
    }

    const handleModeEvent = (e: CustomEvent<CelestialMode>) => {
      if (e.detail) {
        setActiveMode(e.detail);
      }
    };

    window.addEventListener("zabbot_celestial_changed" as any, handleModeEvent);
    return () => {
      window.removeEventListener("zabbot_celestial_changed" as any, handleModeEvent);
    };
  }, [mode]);

  const effectiveMode =
    activeMode === "auto"
      ? currentHour >= 6 && currentHour < 18
        ? "day"
        : "night"
      : activeMode;

  const isNight = effectiveMode === "night";

  return (
    <div className="relative w-full overflow-hidden bg-[#1A366F] text-white">
      {/* ================= CELESTIAL SKY BACKDROP ================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* ATMOSPHERIC GRADIENT BASE */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            isNight
              ? "bg-gradient-to-b from-[#10244d] via-[#1A366F] to-[#0d1c3a] opacity-100"
              : "bg-gradient-to-b from-[#1E4084] via-[#1A366F] to-[#142b58] opacity-100"
          }`}
        />

        {/* ================= MOON RENDERING (NIGHT MODE) ================= */}
        {isNight && (
          <div className="absolute top-2 md:top-4 right-4 md:right-16 lg:right-28 w-36 h-36 md:w-48 md:h-48 pointer-events-none transition-all duration-700 animate-pulse-slow z-10">
            {/* OUTER LUNAR GLOW RINGS */}
            <div className="absolute inset-0 rounded-full bg-yellow-300/15 blur-3xl transform scale-125" />
            <div className="absolute inset-4 rounded-full bg-amber-200/20 blur-2xl" />

            {/* CRESCENT MOON BODY */}
            <div className="relative w-full h-full flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_30px_rgba(253,224,71,0.5)]"
              >
                <defs>
                  <linearGradient id="lunarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="50%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#EAB308" />
                  </linearGradient>
                  <filter id="moonGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Crescent Moon Path */}
                <path
                  d="M 50,5 A 45,45 0 1,0 95,50 A 35,35 0 1,1 50,5 Z"
                  fill="url(#lunarGrad)"
                  filter="url(#moonGlow)"
                />
                {/* Soft Crater accents */}
                <circle cx="42" cy="35" r="4" fill="#CA8A04" opacity="0.3" />
                <circle cx="34" cy="55" r="6" fill="#CA8A04" opacity="0.25" />
                <circle cx="52" cy="70" r="3" fill="#CA8A04" opacity="0.35" />
              </svg>
            </div>

            {/* TWINKLING STAR CONSTELLATION DUST */}
            <div className="absolute -left-8 top-6 w-2 h-2 rounded-full bg-white animate-ping opacity-75" />
            <div className="absolute left-2 top-16 w-1.5 h-1.5 rounded-full bg-yellow-200 animate-pulse" />
            <div className="absolute right-6 top-24 w-2 h-2 rounded-full bg-sky-200 animate-ping opacity-60" />
            <div className="absolute -left-4 top-28 w-1 h-1 rounded-full bg-white opacity-90" />
          </div>
        )}

        {/* ================= SUN RENDERING (DAY MODE) ================= */}
        {!isNight && (
          <div className="absolute top-2 md:top-4 right-4 md:right-16 lg:right-28 w-40 h-40 md:w-52 md:h-52 pointer-events-none transition-all duration-700 z-10">
            {/* SOLAR HALO & CORONA */}
            <div className="absolute inset-0 rounded-full bg-amber-400/25 blur-3xl transform scale-150 animate-pulse" />
            <div className="absolute inset-4 rounded-full bg-yellow-300/30 blur-xl" />

            {/* RADIANT SUN ORB */}
            <div className="relative w-full h-full flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-28 h-28 md:w-36 md:h-36 drop-shadow-[0_0_40px_rgba(251,191,36,0.7)]"
              >
                <defs>
                  <radialGradient id="sunGrad" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="40%" stopColor="#FDE047" />
                    <stop offset="85%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#D97706" />
                  </radialGradient>
                </defs>
                {/* Sun Beams */}
                <g stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" opacity="0.8">
                  <line x1="50" y1="5" x2="50" y2="15" />
                  <line x1="50" y1="85" x2="50" y2="95" />
                  <line x1="5" y1="50" x2="15" y2="50" />
                  <line x1="85" y1="50" x2="95" y2="50" />
                  <line x1="18" y1="18" x2="25" y2="25" />
                  <line x1="75" y1="75" x2="82" y2="82" />
                  <line x1="18" y1="82" x2="25" y2="75" />
                  <line x1="75" y1="25" x2="82" y2="18" />
                </g>
                {/* Main Sun Sphere */}
                <circle cx="50" cy="50" r="28" fill="url(#sunGrad)" />
              </svg>
            </div>

            {/* SOFT DAYTIME CLOUDS */}
            <div className="absolute -left-12 top-20 w-24 h-8 bg-white/20 backdrop-blur-md rounded-full border border-white/20 blur-[0.5px]" />
            <div className="absolute right-0 top-28 w-32 h-10 bg-white/25 backdrop-blur-md rounded-full border border-white/20 blur-[0.5px]" />
          </div>
        )}
      </div>

      {/* RENDER CHILDREN (HEADER CONTENT) */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
}
