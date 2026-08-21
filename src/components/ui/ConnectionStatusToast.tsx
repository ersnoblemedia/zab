"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, WifiOff, Activity, RefreshCw, X, AlertTriangle } from "lucide-react";
import { useNetworkStatus } from "@/context/NetworkStatusContext";

export function ConnectionStatusToast() {
  const { notice, dismissNotice, quality } = useNetworkStatus();
  const [isRetrying, setIsRetrying] = useState(false);

  if (!notice) return null;

  const isOffline = notice.type === "offline";
  const isUnstable = notice.type === "unstable";
  const isGood = notice.type === "good";

  const handleManualCheck = async () => {
    setIsRetrying(true);
    try {
      // Lightweight connection ping check
      const res = await fetch("/api/ai/ore", { method: "HEAD" }).catch(() => null);
      if (res && res.ok) {
        dismissNotice();
      }
    } finally {
      setTimeout(() => setIsRetrying(false), 800);
    }
  };

  const getTheme = () => {
    if (isOffline) {
      return {
        bg: "bg-[#14080E]/95",
        border: "border-rose-500/40",
        shadow: "shadow-[0_12px_32px_rgba(244,63,94,0.25),inset_0_1px_1px_rgba(255,255,255,0.15)]",
        badgeBg: "bg-rose-500/20 text-rose-300 border-rose-500/30",
        dotBg: "bg-rose-500 shadow-[0_0_8px_#f43f5e]",
        icon: <WifiOff className="w-3.5 h-3.5 text-rose-400" />,
        textTitle: "text-rose-200",
      };
    }
    if (isUnstable) {
      return {
        bg: "bg-[#161208]/95",
        border: "border-amber-400/40",
        shadow: "shadow-[0_12px_32px_rgba(250,204,21,0.2),inset_0_1px_1px_rgba(255,255,255,0.15)]",
        badgeBg: "bg-amber-400/20 text-amber-300 border-amber-400/30",
        dotBg: "bg-amber-400 shadow-[0_0_8px_#facc15]",
        icon: <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />,
        textTitle: "text-amber-200",
      };
    }
    return {
      bg: "bg-[#081814]/95",
      border: "border-emerald-400/40",
      shadow: "shadow-[0_12px_32px_rgba(52,211,153,0.2),inset_0_1px_1px_rgba(255,255,255,0.15)]",
      badgeBg: "bg-emerald-400/20 text-emerald-300 border-emerald-400/30",
      dotBg: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
      icon: <Wifi className="w-3.5 h-3.5 text-emerald-400" />,
      textTitle: "text-emerald-200",
    };
  };

  const theme = getTheme();

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[99999] pointer-events-none w-full max-w-sm sm:max-w-md px-3">
      <AnimatePresence mode="wait">
        <motion.div
          key={notice.id}
          initial={{ opacity: 0, y: -24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className={`pointer-events-auto relative overflow-hidden rounded-full ${theme.bg} ${theme.border} ${theme.shadow} border px-4 py-2.5 backdrop-blur-2xl text-white flex items-center justify-between gap-3 select-none`}
        >
          {/* AMBIENT GLOW BACKDROP */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5 pointer-events-none rounded-full" />

          {/* LEFT: STATUS ICON & PULSE DOT */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${theme.badgeBg}`}
            >
              {theme.icon}
            </div>

            <div className="min-w-0 pr-1">
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${theme.dotBg} animate-pulse`} />
                <h5 className={`text-xs font-bold tracking-tight truncate ${theme.textTitle}`}>
                  {notice.title}
                </h5>
              </div>
              <p className="text-[11px] text-slate-300 font-medium truncate leading-tight">
                {notice.message}
              </p>
            </div>
          </div>

          {/* RIGHT: ACTIONS */}
          <div className="flex items-center gap-1.5 shrink-0">
            {(isOffline || isUnstable) && (
              <button
                type="button"
                onClick={handleManualCheck}
                disabled={isRetrying}
                title="Check connection"
                aria-label="Check connection"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-slate-200 hover:text-white flex items-center justify-center transition-all disabled:opacity-50"
              >
                <RefreshCw
                  size={12}
                  className={isRetrying ? "animate-spin text-amber-300" : ""}
                />
              </button>
            )}

            <button
              type="button"
              onClick={dismissNotice}
              title="Dismiss notification"
              aria-label="Dismiss notification"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-slate-300 hover:text-white flex items-center justify-center transition-all"
            >
              <X size={12} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default ConnectionStatusToast;
