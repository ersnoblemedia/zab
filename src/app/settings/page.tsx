"use client";

import React, { useState, useEffect } from "react";
import { motion, PanInfo } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Sun,
  Moon,
  Clock,
  Volume2,
  Sliders,
  Globe,
  Zap,
  Check,
  Crown,
  ChevronDown,
  X,
  ArrowLeft,
} from "lucide-react";
import CelestialSkyBackground, { CelestialMode } from "@/components/dashboard/CelestialSkyBackground";
import { useLanguage } from "@/i18n/language-context";

export default function SettingsPage() {
  const router = useRouter();
  const [celestialMode, setCelestialMode] = useState<CelestialMode>("auto");
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0);
  const [soundFx, setSoundFx] = useState<boolean>(true);
  const [tonemarks, setTonemarks] = useState<boolean>(true);
  const [selectedDialect, setSelectedDialect] = useState<string>("standard");
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(100);
  const [streakFreeze, setStreakFreeze] = useState<boolean>(true);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCelestial = localStorage.getItem("zabbot_celestial_mode") as CelestialMode;
      if (storedCelestial) setCelestialMode(storedCelestial);

      const storedSpeed = localStorage.getItem("zabbot_voice_speed");
      if (storedSpeed) setVoiceSpeed(parseFloat(storedSpeed));

      const storedGoal = localStorage.getItem("zabbot_daily_xp_goal");
      if (storedGoal) setDailyGoalXp(parseInt(storedGoal));
    }
  }, []);

  const handleCelestialChange = (mode: CelestialMode) => {
    setCelestialMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("zabbot_celestial_mode", mode);
      window.dispatchEvent(new CustomEvent("zabbot_celestial_changed", { detail: mode }));
    }
    triggerSaveFeedback();
  };

  const handleVoiceSpeedChange = (speed: number) => {
    setVoiceSpeed(speed);
    if (typeof window !== "undefined") {
      localStorage.setItem("zabbot_voice_speed", speed.toString());
    }
    triggerSaveFeedback();
  };

  const handleGoalChange = (xp: number) => {
    setDailyGoalXp(xp);
    if (typeof window !== "undefined") {
      localStorage.setItem("zabbot_daily_xp_goal", xp.toString());
    }
    triggerSaveFeedback();
  };

  const triggerSaveFeedback = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  // iOS SWIPE DOWN TO DISMISS DISPATCH
  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 450) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1739] text-white selection:bg-sky-400/30 selection:text-white pt-20 md:pt-24 pb-24">
      {/* CELESTIAL BACKDROP */}
      <CelestialSkyBackground mode={celestialMode}>
        <div className="max-w-4xl mx-auto px-3 md:px-8 py-4 sm:py-8">
          
          {/* iOS PAGE SHEET MODAL CONTAINER WITH DRAG & SWIPE */}
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.7 }}
            onDragEnd={handleDragEnd}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="
              relative bg-[#0B1739]/95 backdrop-blur-3xl border border-white/20
              rounded-[36px] p-5 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.6)]
              touch-pan-y cursor-grab active:cursor-grabbing space-y-8
            "
          >
            {/* iOS TOP HANDLE PILL */}
            <div className="flex flex-col items-center select-none pb-2">
              <div className="w-14 h-1.5 bg-white/30 rounded-full hover:bg-white/50 transition-colors mb-3" />
              <p className="text-[10px] font-black uppercase tracking-widest text-[#FACC15] flex items-center gap-1">
                <ChevronDown size={14} className="animate-bounce" />
                iOS Callout Modal — Swipe down to close
              </p>
            </div>

            {/* HEADER BANNER */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/10 backdrop-blur-2xl p-6 rounded-[28px] border border-white/15">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push("/dashboard")}
                  className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all active:scale-95 border border-white/15"
                  title="Close Settings"
                >
                  <ArrowLeft size={20} />
                </button>

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-black uppercase tracking-widest mb-1">
                    <Sliders size={12} />
                    <span>System Preferences</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    App & Atmosphere Settings
                  </h1>
                </div>
              </div>

              {/* SAVE NOTIFICATION BADGE */}
              {savedSuccess ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex items-center gap-2 bg-[#FACC15]/20 text-yellow-300 border border-[#FACC15]/40 px-4 py-2 rounded-2xl text-xs font-black"
                >
                  <Check size={16} />
                  <span>Preferences Saved</span>
                </motion.div>
              ) : (
                <button
                  onClick={() => router.push("/dashboard")}
                  className="px-4 py-2 rounded-full bg-[#FACC15] text-[#1A366F] font-black text-xs hover:bg-yellow-300 active:scale-95 transition-all shadow-md flex items-center gap-1.5"
                >
                  <span>Done</span>
                  <X size={14} strokeWidth={3} />
                </button>
              )}
            </div>

          {/* MAIN SETTINGS GRID */}
          <div className="space-y-8">

            {/* SECTION 1: SKY & ATMOSPHERE MODE (RELOCATED HERE) */}
            <section className="bg-white/5 backdrop-blur-2xl rounded-[32px] p-6 md:p-8 border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-[#0B1739] flex items-center justify-center font-black shadow-lg">
                  <Sun size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">
                    Celestial Atmosphere & Time Control
                  </h2>
                  <p className="text-xs text-slate-300 font-medium">
                    Select how the real-time background reacts to solar and lunar cycles.
                  </p>
                </div>
              </div>

              {/* 3D-LIKE iOS GLASS CARDS FOR TIME SELECTION */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* AUTO TIME */}
                <button
                  onClick={() => handleCelestialChange("auto")}
                  className={`relative p-5 rounded-2xl transition-all duration-300 border text-left flex flex-col justify-between h-36 ${
                    celestialMode === "auto"
                      ? "bg-gradient-to-br from-amber-400/20 via-sky-500/20 to-indigo-600/30 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.3)] ring-2 ring-amber-400/50"
                      : "bg-white/5 border-white/15 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="w-9 h-9 rounded-xl bg-amber-400 text-[#0B1739] flex items-center justify-center font-black shadow-md">
                      <Clock size={18} />
                    </div>
                    {celestialMode === "auto" && (
                      <div className="w-6 h-6 rounded-full bg-amber-400 text-[#0B1739] flex items-center justify-center">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-black text-base text-white">Auto Time</p>
                    <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                      Syncs dynamically with your real local solar cycle.
                    </p>
                  </div>
                </button>

                {/* DAY SUN */}
                <button
                  onClick={() => handleCelestialChange("day")}
                  className={`relative p-5 rounded-2xl transition-all duration-300 border text-left flex flex-col justify-between h-36 ${
                    celestialMode === "day"
                      ? "bg-gradient-to-br from-amber-500/30 to-yellow-400/20 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)] ring-2 ring-yellow-400/50"
                      : "bg-white/5 border-white/15 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="w-9 h-9 rounded-xl bg-yellow-400 text-[#0B1739] flex items-center justify-center font-black shadow-md">
                      <Sun size={18} />
                    </div>
                    {celestialMode === "day" && (
                      <div className="w-6 h-6 rounded-full bg-yellow-400 text-[#0B1739] flex items-center justify-center">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-black text-base text-white">Day Sun</p>
                    <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                      Bright, radiant solar glow and azure sky gradients.
                    </p>
                  </div>
                </button>

                {/* NIGHT MOON */}
                <button
                  onClick={() => handleCelestialChange("night")}
                  className={`relative p-5 rounded-2xl transition-all duration-300 border text-left flex flex-col justify-between h-36 ${
                    celestialMode === "night"
                      ? "bg-gradient-to-br from-indigo-900/40 via-blue-900/30 to-slate-900/50 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.3)] ring-2 ring-sky-400/50"
                      : "bg-white/5 border-white/15 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="w-9 h-9 rounded-xl bg-sky-400 text-[#0B1739] flex items-center justify-center font-black shadow-md">
                      <Moon size={18} />
                    </div>
                    {celestialMode === "night" && (
                      <div className="w-6 h-6 rounded-full bg-sky-400 text-[#0B1739] flex items-center justify-center">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-black text-base text-white">Night Moon</p>
                    <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                      Deep indigo moonlight with glowing lunar craters.
                    </p>
                  </div>
                </button>

              </div>
            </section>

            {/* SECTION 2: AUDIO & SPEECH ENGINE */}
            <section className="bg-white/5 backdrop-blur-2xl rounded-[32px] p-6 md:p-8 border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 text-white flex items-center justify-center font-black shadow-lg">
                  <Volume2 size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">
                    Audio & Speech Synthesis
                  </h2>
                  <p className="text-xs text-slate-300 font-medium">
                    Configure voice playback speed and sound effects.
                  </p>
                </div>
              </div>

              {/* VOICE SPEED SELECTOR */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Voice Pronunciation Pace
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "0.85x Slow", val: 0.85 },
                    { label: "1.0x Normal", val: 1.0 },
                    { label: "1.25x Fast", val: 1.25 },
                  ].map((speed) => (
                    <button
                      key={speed.val}
                      onClick={() => handleVoiceSpeedChange(speed.val)}
                      className={`py-3 px-4 rounded-xl border text-xs font-black transition-all ${
                        voiceSpeed === speed.val
                          ? "bg-amber-400 text-[#0B1739] border-amber-400 shadow-lg"
                          : "bg-white/5 border-white/15 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {speed.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* TOGGLES */}
              <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/10">
                <div>
                  <p className="font-bold text-sm text-white">Gamification Haptics & Sound FX</p>
                  <p className="text-xs text-slate-400">Audio feedback when completing sparks and streak milestones.</p>
                </div>
                <button
                  onClick={() => {
                    setSoundFx(!soundFx);
                    triggerSaveFeedback();
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    soundFx ? "bg-amber-400" : "bg-white/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#0B1739] transition-transform ${
                      soundFx ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* SECTION 3: CULTURAL DIALECT & ORTHOGRAPHY */}
            <section className="bg-white/5 backdrop-blur-2xl rounded-[32px] p-6 md:p-8 border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black shadow-lg">
                  <Globe size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">
                    Yorùbá Dialect & Orthography
                  </h2>
                  <p className="text-xs text-slate-300 font-medium">
                    Tailor tonemarks and regional dialect variations.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* DIALECT SELECTOR */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-amber-300">
                    Target Cultural Region
                  </label>
                  <select
                    value={selectedDialect}
                    onChange={(e) => {
                      setSelectedDialect(e.target.value);
                      triggerSaveFeedback();
                    }}
                    className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-sm text-white font-bold outline-none focus:border-amber-400"
                  >
                    <option value="standard" className="bg-[#0B1739]">Standard Yorùbá (Àyànfẹ́)</option>
                    <option value="oke-ogun" className="bg-[#0B1739]">Òkè-Ògùn Regional</option>
                    <option value="ijebu" className="bg-[#0B1739]">Ìjẹ̀bú Heritage</option>
                    <option value="egba" className="bg-[#0B1739]">Ẹ̀gbá Traditional</option>
                  </select>
                </div>

                {/* UI LANGUAGE TOGGLE */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-amber-300">
                    App Interface Language
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setLanguage("en")}
                      className={`py-3 rounded-xl border text-xs font-black transition-all ${
                        language === "en"
                          ? "bg-amber-400 text-[#0B1739] border-amber-400"
                          : "bg-white/5 border-white/15 text-slate-300"
                      }`}
                    >
                      English (EN)
                    </button>
                    <button
                      onClick={() => setLanguage("yo")}
                      className={`py-3 rounded-xl border text-xs font-black transition-all ${
                        language === "yo"
                          ? "bg-amber-400 text-[#0B1739] border-amber-400"
                          : "bg-white/5 border-white/15 text-slate-300"
                      }`}
                    >
                      Yorùbá (YO)
                    </button>
                  </div>
                </div>
              </div>

              {/* TONEMARKS */}
              <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/10">
                <div>
                  <p className="font-bold text-sm text-white">Full Diacritic Tonemarks (Àmì Mẹ́ta)</p>
                  <p className="text-xs text-slate-400">Displays pitch marks ( Do / Re / Mi ) on vowels.</p>
                </div>
                <button
                  onClick={() => {
                    setTonemarks(!tonemarks);
                    triggerSaveFeedback();
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    tonemarks ? "bg-amber-400" : "bg-white/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#0B1739] transition-transform ${
                      tonemarks ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* SECTION 4: GAMIFICATION & GOALS */}
            <section className="bg-white/5 backdrop-blur-2xl rounded-[32px] p-6 md:p-8 border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FACC15] text-[#1A366F] flex items-center justify-center font-black shadow-lg">
                  <Zap size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">
                    Daily Goal & Streak Protection
                  </h2>
                  <p className="text-xs text-slate-300 font-medium">
                    Adjust your target XP and streak safeguards.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Daily XP Target
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "50 XP Starter", val: 50 },
                    { label: "100 XP Fluentist", val: 100 },
                    { label: "250 XP Master", val: 250 },
                  ].map((goal) => (
                    <button
                      key={goal.val}
                      onClick={() => handleGoalChange(goal.val)}
                      className={`py-3 px-4 rounded-xl border text-xs font-black transition-all ${
                        dailyGoalXp === goal.val
                          ? "bg-amber-400 text-[#0B1739] border-amber-400 shadow-lg"
                          : "bg-white/5 border-white/15 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {goal.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/10">
                <div>
                  <p className="font-bold text-sm text-white">Auto Streak-Freeze Protection</p>
                  <p className="text-xs text-slate-400">Protects your streak automatically if you miss a day.</p>
                </div>
                <button
                  onClick={() => {
                    setStreakFreeze(!streakFreeze);
                    triggerSaveFeedback();
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    streakFreeze ? "bg-amber-400" : "bg-white/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#0B1739] transition-transform ${
                      streakFreeze ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* SECTION 5: ACCOUNT & MEMBERSHIP STATUS */}
            <section className="bg-gradient-to-r from-sky-900/40 via-[#162B6E] to-indigo-950/60 backdrop-blur-2xl rounded-[32px] p-6 md:p-8 border border-amber-400/30 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-400 text-[#0B1739] flex items-center justify-center font-black shadow-xl">
                    <Crown size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                      Active Subscription
                    </span>
                    <h3 className="text-xl font-black text-white">Fluentist Membership</h3>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
                  Active
                </div>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                You have full access to interactive Yorùbá speech synthesis, Ọ̀rẹ́ AI tutor sessions, and all heritage journeys.
              </p>
            </section>

          </div>
          </motion.div>
        </div>
      </CelestialSkyBackground>
    </div>
  );
}
