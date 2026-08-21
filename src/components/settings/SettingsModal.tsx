"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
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
} from "lucide-react";
import { CelestialMode } from "@/components/dashboard/CelestialSkyBackground";
import { useLanguage } from "@/i18n/language-context";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [celestialMode, setCelestialMode] = useState<CelestialMode>("auto");
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0);
  const [soundFx, setSoundFx] = useState<boolean>(true);
  const [tonemarks, setTonemarks] = useState<boolean>(true);
  const [selectedDialect, setSelectedDialect] = useState<string>("standard");
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(100);
  const [streakFreeze, setStreakFreeze] = useState<boolean>(true);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCelestial = localStorage.getItem("zabbot_celestial_mode") as CelestialMode;
      if (storedCelestial) setCelestialMode(storedCelestial);

      const storedSpeed = localStorage.getItem("zabbot_voice_speed");
      if (storedSpeed) setVoiceSpeed(parseFloat(storedSpeed));

      const storedGoal = localStorage.getItem("zabbot_daily_xp_goal");
      if (storedGoal) setDailyGoalXp(parseInt(storedGoal));
    }
  }, [isOpen]);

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

  // iOS SWIPE DOWN TO DISMISS HANDLER
  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 400) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* iOS BACKDROP WITH BLUR */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xl transition-opacity"
          />

          {/* iOS BOTTOM SHEET / MODAL CARD WITH SWIPE EFFECT */}
          <motion.div
            initial={{ y: "100%", opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.75 }}
            onDragEnd={handleDragEnd}
            className="
              relative w-full max-w-2xl max-h-[90vh] overflow-hidden
              bg-[#0B1739]/95 backdrop-blur-3xl border border-white/20
              rounded-t-[36px] sm:rounded-[36px] shadow-[0_25px_70px_rgba(0,0,0,0.6)]
              text-white flex flex-col z-10 touch-pan-y
            "
          >
            {/* iOS GRAB HANDLE & HEADER */}
            <div className="pt-3 pb-3 px-6 border-b border-white/10 flex flex-col items-center bg-white/5 cursor-grab active:cursor-grabbing select-none">
              {/* HANDLE PILL */}
              <div className="w-12 h-1.5 bg-white/30 rounded-full mb-3 hover:bg-white/50 transition-colors" />

              {/* NAV BAR */}
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#FACC15]/20 text-[#FACC15] flex items-center justify-center font-black border border-[#FACC15]/30">
                    <Sliders size={16} />
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-white tracking-tight">
                      System Preferences
                    </h3>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1">
                      <ChevronDown size={12} className="text-[#FACC15] animate-bounce" />
                      Swipe down to dismiss
                    </p>
                  </div>
                </div>

                {/* DONE / CLOSE BUTTON */}
                <button
                  onClick={onClose}
                  className="
                    px-4 py-1.5 rounded-full bg-[#FACC15] text-[#1A366F]
                    font-black text-xs hover:bg-yellow-300 active:scale-95
                    transition-all shadow-md flex items-center gap-1
                  "
                >
                  <span>Done</span>
                  <X size={14} strokeWidth={3} />
                </button>
              </div>
            </div>

            {/* SAVE SUCCESS NOTIFICATION FLOATING TOAST */}
            <AnimatePresence>
              {savedSuccess && (
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-[#FACC15] text-[#1A366F] font-black text-xs px-4 py-2 rounded-full shadow-xl border border-yellow-300 flex items-center gap-2"
                >
                  <Check size={14} strokeWidth={3} />
                  <span>Preferences Saved</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* SCROLLABLE MODAL CONTENT BODY */}
            <div className="p-5 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar flex-1">
              
              {/* SECTION 1: ATMOSPHERE & CELESTIAL SKY */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-[#0B1739] flex items-center justify-center font-black">
                    <Sun size={18} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">Celestial Sky Atmosphere</h4>
                    <p className="text-[11px] text-slate-300 font-medium">Real-time background lighting sync</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {/* AUTO */}
                  <button
                    onClick={() => handleCelestialChange("auto")}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 ${
                      celestialMode === "auto"
                        ? "bg-gradient-to-br from-amber-400/30 to-sky-500/30 border-amber-400 ring-2 ring-amber-400/40 shadow-lg"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <Clock size={16} className="text-amber-400" />
                      {celestialMode === "auto" && <Check size={14} className="text-amber-400 font-black" />}
                    </div>
                    <div>
                      <p className="font-black text-xs text-white">Auto Time</p>
                      <p className="text-[9px] text-slate-300 line-clamp-1">Solar cycle</p>
                    </div>
                  </button>

                  {/* DAY */}
                  <button
                    onClick={() => handleCelestialChange("day")}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 ${
                      celestialMode === "day"
                        ? "bg-gradient-to-br from-amber-500/30 to-yellow-400/30 border-yellow-400 ring-2 ring-yellow-400/40 shadow-lg"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <Sun size={16} className="text-yellow-400" />
                      {celestialMode === "day" && <Check size={14} className="text-yellow-400 font-black" />}
                    </div>
                    <div>
                      <p className="font-black text-xs text-white">Day Sun</p>
                      <p className="text-[9px] text-slate-300 line-clamp-1">Radiant solar</p>
                    </div>
                  </button>

                  {/* NIGHT */}
                  <button
                    onClick={() => handleCelestialChange("night")}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 ${
                      celestialMode === "night"
                        ? "bg-gradient-to-br from-indigo-900/40 to-sky-900/40 border-sky-400 ring-2 ring-sky-400/40 shadow-lg"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <Moon size={16} className="text-sky-400" />
                      {celestialMode === "night" && <Check size={14} className="text-sky-400 font-black" />}
                    </div>
                    <div>
                      <p className="font-black text-xs text-white">Night Moon</p>
                      <p className="text-[9px] text-slate-300 line-clamp-1">Lunar craters</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* SECTION 2: AUDIO & SPEECH PACING */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-400 to-blue-600 text-white flex items-center justify-center font-black">
                    <Volume2 size={18} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">Audio & Speech Speed</h4>
                    <p className="text-[11px] text-slate-300 font-medium">Pronunciation pace for Yorùbá lessons</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "0.85x Slow", val: 0.85 },
                      { label: "1.0x Normal", val: 1.0 },
                      { label: "1.25x Fast", val: 1.25 },
                    ].map((speed) => (
                      <button
                        key={speed.val}
                        onClick={() => handleVoiceSpeedChange(speed.val)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-black transition-all ${
                          voiceSpeed === speed.val
                            ? "bg-[#FACC15] text-[#1A366F] border-[#FACC15] shadow-md"
                            : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                        }`}
                      >
                        {speed.label}
                      </button>
                    ))}
                  </div>

                  {/* SOUND FX TOGGLE */}
                  <div className="flex items-center justify-between p-3 bg-black/20 rounded-2xl border border-white/10">
                    <div>
                      <p className="font-bold text-xs text-white">Gamification Haptics & Sound FX</p>
                      <p className="text-[10px] text-slate-400">Audio feedback when unlocking sparks</p>
                    </div>
                    <button
                      onClick={() => {
                        setSoundFx(!soundFx);
                        triggerSaveFeedback();
                      }}
                      className={`w-11 h-6 rounded-full p-1 transition-colors ${
                        soundFx ? "bg-[#FACC15]" : "bg-white/20"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-[#1A366F] transition-transform ${
                          soundFx ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* SECTION 3: CULTURAL DIALECT & LANGUAGE */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black">
                    <Globe size={18} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">Cultural Region & Language</h4>
                    <p className="text-[11px] text-slate-300 font-medium">Select regional dialect variations</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-black uppercase text-amber-300 tracking-wider block mb-1">
                      Yorùbá Dialect
                    </label>
                    <select
                      value={selectedDialect}
                      onChange={(e) => {
                        setSelectedDialect(e.target.value);
                        triggerSaveFeedback();
                      }}
                      className="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white font-bold outline-none focus:border-[#FACC15]"
                    >
                      <option value="standard" className="bg-[#0B1739]">Standard Yorùbá (Àyànfẹ́)</option>
                      <option value="oke-ogun" className="bg-[#0B1739]">Òkè-Ògùn Regional</option>
                      <option value="ijebu" className="bg-[#0B1739]">Ìjẹ̀bú Heritage</option>
                      <option value="egba" className="bg-[#0B1739]">Ẹ̀gbá Traditional</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-black uppercase text-amber-300 tracking-wider block mb-1">
                      UI Interface
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setLanguage("en")}
                        className={`py-2 rounded-xl border text-xs font-black transition-all ${
                          language === "en"
                            ? "bg-[#FACC15] text-[#1A366F] border-[#FACC15]"
                            : "bg-white/5 border-white/10 text-slate-300"
                        }`}
                      >
                        English (EN)
                      </button>
                      <button
                        onClick={() => setLanguage("yo")}
                        className={`py-2 rounded-xl border text-xs font-black transition-all ${
                          language === "yo"
                            ? "bg-[#FACC15] text-[#1A366F] border-[#FACC15]"
                            : "bg-white/5 border-white/10 text-slate-300"
                        }`}
                      >
                        Yorùbá (YO)
                      </button>
                    </div>
                  </div>
                </div>

                {/* TONEMARKS */}
                <div className="flex items-center justify-between p-3 bg-black/20 rounded-2xl border border-white/10">
                  <div>
                    <p className="font-bold text-xs text-white">Full Diacritic Tonemarks (Àmì Mẹ́ta)</p>
                    <p className="text-[10px] text-slate-400">Display pitch marks ( Do / Re / Mi )</p>
                  </div>
                  <button
                    onClick={() => {
                      setTonemarks(!tonemarks);
                      triggerSaveFeedback();
                    }}
                    className={`w-11 h-6 rounded-full p-1 transition-colors ${
                      tonemarks ? "bg-[#FACC15]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-[#1A366F] transition-transform ${
                        tonemarks ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* SECTION 4: GAMIFICATION GOAL */}
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-[#FACC15] text-[#1A366F] flex items-center justify-center font-black">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">Daily Target XP</h4>
                    <p className="text-[11px] text-slate-300 font-medium">Daily practice quota & streak safeguards</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "50 XP Starter", val: 50 },
                    { label: "100 XP Fluentist", val: 100 },
                    { label: "250 XP Master", val: 250 },
                  ].map((goal) => (
                    <button
                      key={goal.val}
                      onClick={() => handleGoalChange(goal.val)}
                      className={`py-2.5 px-2 rounded-xl border text-[11px] font-black transition-all ${
                        dailyGoalXp === goal.val
                          ? "bg-[#FACC15] text-[#1A366F] border-[#FACC15] shadow-md"
                          : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {goal.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between p-3 bg-black/20 rounded-2xl border border-white/10">
                  <div>
                    <p className="font-bold text-xs text-white">Auto Streak-Freeze Protection</p>
                    <p className="text-[10px] text-slate-400">Safeguards your streak if you miss a day</p>
                  </div>
                  <button
                    onClick={() => {
                      setStreakFreeze(!streakFreeze);
                      triggerSaveFeedback();
                    }}
                    className={`w-11 h-6 rounded-full p-1 transition-colors ${
                      streakFreeze ? "bg-[#FACC15]" : "bg-white/20"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-[#1A366F] transition-transform ${
                        streakFreeze ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* MEMBERSHIP BANNER */}
              <div className="p-4 rounded-3xl bg-gradient-to-r from-sky-900/40 via-[#162B6E] to-indigo-950/60 border border-amber-400/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FACC15] text-[#1A366F] flex items-center justify-center font-black">
                    <Crown size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-amber-300 uppercase tracking-widest">Membership Status</p>
                    <p className="font-black text-sm text-white">Fluentist Premium Tier</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase">
                  Active
                </span>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
