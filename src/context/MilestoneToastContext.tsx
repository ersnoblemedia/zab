"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Flame, Zap, Trophy, ShieldCheck, Gem, X, Gift, Medal } from "lucide-react";

export type MilestoneType = "level_up" | "streak" | "quest" | "relic" | "achievement";

export interface MilestoneToast {
  id: string;
  type: MilestoneType;
  title: string;
  subtitle: string;
  xp?: number;
  iconName?: "crown" | "flame" | "zap" | "trophy" | "shield" | "relic";
  duration?: number; // in ms
}

interface MilestoneToastContextType {
  triggerMilestoneToast: (toast: Omit<MilestoneToast, "id">) => void;
  triggerLevelUpToast: (level: number, title: string) => void;
  triggerStreakToast: (days: number) => void;
  triggerQuestToast: (questTitle: string, xp: number) => void;
  triggerRelicToast: (relicName: string) => void;
}

const MilestoneToastContext = createContext<MilestoneToastContextType | undefined>(undefined);

export function MilestoneToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<MilestoneToast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const triggerMilestoneToast = useCallback((toast: Omit<MilestoneToast, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = toast.duration || 4500;
    const newToast: MilestoneToast = { ...toast, id, duration };

    setToasts((prev) => [newToast, ...prev].slice(0, 3)); // keep max 3 on screen

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, [removeToast]);

  const triggerLevelUpToast = useCallback((level: number, title: string) => {
    triggerMilestoneToast({
      type: "level_up",
      title: `LEVEL UP! LEVEL ${level}`,
      subtitle: `You have earned the title: ${title}`,
      xp: 250,
      iconName: "crown",
    });
  }, [triggerMilestoneToast]);

  const triggerStreakToast = useCallback((days: number) => {
    triggerMilestoneToast({
      type: "streak",
      title: `${days}-DAY YORÙBÁ STREAK!`,
      subtitle: "Your cultural learning flame is burning bright",
      xp: 100,
      iconName: "flame",
    });
  }, [triggerMilestoneToast]);

  const triggerQuestToast = useCallback((questTitle: string, xp: number) => {
    triggerMilestoneToast({
      type: "quest",
      title: "QUEST COMPLETED!",
      subtitle: questTitle,
      xp: xp,
      iconName: "trophy",
    });
  }, [triggerMilestoneToast]);

  const triggerRelicToast = useCallback((relicName: string) => {
    triggerMilestoneToast({
      type: "relic",
      title: "NEW CULTURAL RELIC!",
      subtitle: `Unlocked: ${relicName}`,
      xp: 150,
      iconName: "relic",
    });
  }, [triggerMilestoneToast]);

  const get3DBadge = (type: MilestoneType, iconName?: string) => {
    switch (type) {
      case "level_up":
        return {
          gradient: "from-[#FACC15] via-yellow-300 to-[#6CCEEA]",
          glow: "shadow-[0_0_25px_rgba(250,204,21,0.6)]",
          border: "border-[#FACC15]",
          icon: <Crown className="w-6 h-6 text-[#1A366F] fill-[#1A366F]" />,
        };
      case "streak":
        return {
          gradient: "from-[#6CCEEA] via-sky-300 to-[#FACC15]",
          glow: "shadow-[0_0_25px_rgba(108,206,234,0.6)]",
          border: "border-[#6CCEEA]",
          icon: <Flame className="w-6 h-6 text-[#1A366F] fill-[#1A366F]" />,
        };
      case "quest":
        return {
          gradient: "from-yellow-200 via-[#FACC15] to-[#1A366F]",
          glow: "shadow-[0_0_25px_rgba(250,204,21,0.6)]",
          border: "border-[#FACC15]",
          icon: <Trophy className="w-6 h-6 text-[#1A366F] fill-[#1A366F]" />,
        };
      case "relic":
        return {
          gradient: "from-[#6CCEEA] via-teal-300 to-[#FACC15]",
          glow: "shadow-[0_0_25px_rgba(108,206,234,0.6)]",
          border: "border-[#6CCEEA]",
          icon: <Gift className="w-6 h-6 text-[#1A366F]" />,
        };
      default:
        return {
          gradient: "from-[#FACC15] to-[#6CCEEA]",
          glow: "shadow-[0_0_25px_rgba(250,204,21,0.5)]",
          border: "border-[#FACC15]",
          icon: <Gem className="w-6 h-6 text-[#1A366F]" />,
        };
    }
  };

  return (
    <MilestoneToastContext.Provider
      value={{
        triggerMilestoneToast,
        triggerLevelUpToast,
        triggerStreakToast,
        triggerQuestToast,
        triggerRelicToast,
      }}
    >
      {children}

      {/* FIXED TOAST NOTIFICATION CONTAINER (iOS Top-Center Float) */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none flex flex-col items-center gap-3 w-full max-w-md px-4">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const badge = get3DBadge(toast.type, toast.iconName);

            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: -40, scale: 0.85, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, scale: 0.9, filter: "blur(6px)" }}
                transition={{ type: "spring", stiffness: 380, damping: 25 }}
                className="pointer-events-auto w-full relative overflow-hidden rounded-[24px] bg-[#1A366F]/98 border border-[#FACC15]/40 p-4 shadow-[0_20px_50px_rgba(26,54,111,0.4)] backdrop-blur-2xl text-white flex items-center justify-between gap-3"
              >
                {/* AMBIENT BACKGROUND GLOW */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#FACC15]/20 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#6CCEEA]/20 rounded-full blur-2xl pointer-events-none" />

                {/* LEFT: 3D EMBOSSED ICON BADGE */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`relative w-12 h-12 rounded-2xl bg-gradient-to-tr ${badge.gradient} p-0.5 ${badge.glow} flex items-center justify-center flex-shrink-0 transform hover:scale-105 transition-transform`}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-white/30 via-transparent to-black/20 rounded-[14px] flex items-center justify-center">
                      {badge.icon}
                    </div>
                    {/* GLOW BADGE OVERLAY */}
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FACC15] border-2 border-[#1A366F] shadow-[0_0_8px_#facc15]" />
                  </div>

                  {/* CONTENT */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#FACC15] bg-[#FACC15]/15 px-2 py-0.5 rounded-md border border-[#FACC15]/30">
                        {toast.type.replace("_", " ")}
                      </span>
                      {toast.xp && (
                        <span className="text-[10px] font-black text-[#6CCEEA] flex items-center gap-1">
                          <Zap size={11} className="fill-[#6CCEEA]" />
                          +{toast.xp} XP
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-black text-white tracking-tight truncate mt-0.5">
                      {toast.title}
                    </h4>
                    <p className="text-xs text-slate-200 font-medium truncate">
                      {toast.subtitle}
                    </p>
                  </div>
                </div>

                {/* CLOSE BUTTON */}
                <button
                  onClick={() => removeToast(toast.id)}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-all flex-shrink-0"
                >
                  <X size={14} />
                </button>

                {/* BOTTOM PROGRESS BAR FOR AUTO-DISMISS */}
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: (toast.duration || 4500) / 1000, ease: "linear" }}
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#6CCEEA] via-[#FACC15] to-yellow-300"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </MilestoneToastContext.Provider>
  );
}

export function useMilestoneToast() {
  const context = useContext(MilestoneToastContext);
  if (!context) {
    throw new Error("useMilestoneToast must be used within a MilestoneToastProvider");
  }
  return context;
}
