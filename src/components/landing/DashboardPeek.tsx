"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Flame, Mic, Crown, Trophy, ArrowRight, ShieldCheck, Heart } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/i18n/language-context";

export default function DashboardPeek() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-[#faf9f5] text-[#1A366F]">
      <div className="container max-w-5xl mx-auto relative z-10">
        {/* HEADER */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-[#1A366F] font-black text-xs uppercase tracking-[0.3em] bg-[#FACC15]/20 px-3.5 py-1.5 rounded-full border border-[#FACC15]/30">
            {t("dashboardPeek.inside")}
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-[#1A366F]">
            {t("dashboardPeek.title")}
          </h2>
          <p className="text-[#5D6D8C] max-w-lg mx-auto text-sm font-medium">
            Experience real-time speech feedback, streak mechanics, and AI cultural guides in action.
          </p>
        </div>

        <div className="relative group max-w-4xl mx-auto">
          {/* FLOATING ACTION OVERLAY CARD */}
          <div className="absolute inset-0 z-30 flex items-center justify-center px-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="w-full max-w-md"
            >
              <div className="bg-[#1A366F]/95 border border-[#FACC15]/40 rounded-3xl p-8 text-center space-y-5 shadow-[0_25px_60px_rgba(26,54,111,0.35)] backdrop-blur-2xl text-white">
                <div className="w-14 h-14 bg-[#FACC15] rounded-2xl mx-auto flex items-center justify-center text-[#1A366F] shadow-xl font-black">
                  <Crown size={26} />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight">
                    Experience Zabbot Live
                  </h3>
                  <p className="text-slate-200 text-xs mt-1.5 font-medium leading-relaxed">
                    Dive directly into interactive lessons, Yorùbá pronunciation, and daily cultural sparks.
                  </p>
                </div>

                <Link
                  href="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] px-8 py-4 rounded-2xl font-black text-sm shadow-md active:scale-95 transition-all"
                  aria-label="Enter Dashboard"
                >
                  <span>Enter App Dashboard</span>
                  <Zap size={18} className="fill-[#1A366F]" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-slate-200 pt-1">
                  <ShieldCheck size={14} className="text-[#6CCEEA]" />
                  <span>No login required to explore</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* DASHBOARD PREVIEW UI */}
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[36px] border border-white/15 bg-white/5 backdrop-blur-xl p-6 md:p-8"
          >
            {/* GLASS OVERLAY */}
            <div className="absolute inset-0 bg-[#0B1739]/50 backdrop-blur-[2px] z-20" />

            {/* PREVIEW CONTENT */}
            <div className="opacity-60 blur-[1px] pointer-events-none select-none space-y-6">
              {/* STREAK & XP ROW */}
              <div className="flex items-center justify-between bg-black/30 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 text-[#FACC15] font-black text-sm">
                  <Flame size={20} className="text-[#E8702A] fill-[#E8702A]" />
                  {t("dashboardPeek.streakValue")}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#6CCEEA] font-black text-sm">
                    <Trophy size={16} />
                    {t("dashboardPeek.xpValue")}
                  </div>
                  <div className="flex items-center gap-1 text-rose-400 font-black text-sm">
                    <Heart size={16} className="fill-rose-400" />
                    5/5
                  </div>
                </div>
              </div>

              {/* TODAY’S SPARK BANNER */}
              <div className="rounded-2xl bg-gradient-to-r from-[#1A366F] to-[#22448A] text-white p-6 shadow-xl border border-white/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#FACC15]">
                    {t("dashboardPeek.sparkLabel")}
                  </span>
                  <Zap size={16} className="text-[#FACC15] fill-[#FACC15] animate-pulse" />
                </div>

                <h4 className="text-xl font-black text-white">
                  {t("dashboardPeek.sparkTitle")}
                </h4>

                <p className="text-xs text-slate-200 mt-1 font-medium">
                  {t("dashboardPeek.sparkSubtitle")}
                </p>
              </div>

              {/* AI PRONUNCIATION */}
              <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6CCEEA]/20 border border-[#6CCEEA]/40 flex items-center justify-center text-[#6CCEEA]">
                    <Mic size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {t("dashboardPeek.pronunciation")}
                    </p>
                    <p className="text-xs text-slate-300">
                      {t("dashboardPeek.aiFeedback")}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-black text-[#FACC15] uppercase tracking-wider">
                  {t("dashboardPeek.start")}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
