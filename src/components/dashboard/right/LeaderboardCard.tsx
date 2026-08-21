"use client";

import React, { useState } from "react";
import { Trophy, Crown, Medal, Award, Flame, Zap, ArrowUp, ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LeaderboardUser {
  rank: number;
  name: string;
  points: number;
  change?: "up" | "down" | "same";
  isCurrentUser?: boolean;
  tier: string;
  avatarInitial?: string;
}

const LEADERBOARD_DATA: Record<"today" | "week" | "allTime", LeaderboardUser[]> = {
  today: [
    { rank: 1, name: "Bola Agbonile", points: 850, change: "up", isCurrentUser: true, tier: "Ọba Tier", avatarInitial: "B" },
    { rank: 2, name: "Olaide Peperempe", points: 720, change: "up", tier: "Ààrẹ Tier", avatarInitial: "O" },
    { rank: 3, name: "Erete Charles", points: 640, change: "down", tier: "Aṣípa Tier", avatarInitial: "E" },
    { rank: 4, name: "Monday Udofia", points: 510, change: "same", tier: "Àbúrò Tier", avatarInitial: "M" },
    { rank: 5, name: "Fem Fem", points: 480, change: "up", tier: "Àbúrò Tier", avatarInitial: "F" },
    { rank: 6, name: "Kemi Sobande", points: 420, change: "down", tier: "Àbúrò Tier", avatarInitial: "K" },
    { rank: 7, name: "Iniobong Ekpo", points: 390, change: "same", tier: "Àbúrò Tier", avatarInitial: "I" },
    { rank: 8, name: "Zuliyat Giwa", points: 350, change: "up", tier: "Àbúrò Tier", avatarInitial: "Z" },
  ],
  week: [
    { rank: 1, name: "Olaide Peperempe", points: 3450, change: "up", tier: "Ọba Tier", avatarInitial: "O" },
    { rank: 2, name: "Bola Agbonile", points: 3200, change: "up", isCurrentUser: true, tier: "Ọba Tier", avatarInitial: "B" },
    { rank: 3, name: "Erete Charles", points: 2980, change: "down", tier: "Ààrẹ Tier", avatarInitial: "E" },
    { rank: 4, name: "Monday Udofia", points: 2400, change: "same", tier: "Aṣípa Tier", avatarInitial: "M" },
    { rank: 5, name: "Kemi Sobande", points: 2150, change: "up", tier: "Àbúrò Tier", avatarInitial: "K" },
  ],
  allTime: [
    { rank: 1, name: "Erete Charles", points: 18450, change: "same", tier: "Olùkọ́ Master", avatarInitial: "E" },
    { rank: 2, name: "Bola Agbonile", points: 16200, change: "up", isCurrentUser: true, tier: "Ọba Tier", avatarInitial: "B" },
    { rank: 3, name: "Olaide Peperempe", points: 15900, change: "down", tier: "Ọba Tier", avatarInitial: "O" },
    { rank: 4, name: "Monday Udofia", points: 12400, change: "same", tier: "Ààrẹ Tier", avatarInitial: "M" },
    { rank: 5, name: "Fem Fem", points: 9800, change: "up", tier: "Aṣípa Tier", avatarInitial: "F" },
  ],
};

export default function LeaderboardCard() {
  const [activeTab, setActiveTab] = useState<"today" | "week" | "allTime">("today");

  const list = LEADERBOARD_DATA[activeTab];

  const renderRank = (rank: number) => {
    if (rank === 1) {
      return (
        <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-[#0A162B] font-black shadow-[0_0_10px_rgba(250,204,21,0.5)] flex items-center justify-center shrink-0">
          <Crown size={14} className="fill-current text-[#0A162B]" />
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-slate-300 to-sky-200 text-[#0A162B] font-black shadow-[0_0_10px_rgba(186,230,253,0.4)] flex items-center justify-center shrink-0">
          <Medal size={14} className="text-[#0A162B]" />
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-700 to-orange-400 text-white font-black shadow-[0_0_8px_rgba(249,115,22,0.3)] flex items-center justify-center shrink-0">
          <Award size={14} className="text-white" />
        </div>
      );
    }
    return (
      <div className="w-7 h-7 rounded-xl bg-white/5 text-slate-400 font-bold text-xs flex items-center justify-center shrink-0">
        {rank}
      </div>
    );
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/15 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.15)] text-white space-y-4 backdrop-blur-2xl transition-all duration-300">
      {/* AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[24px]" />

      {/* HEADER: CLEAN iOS TITLE ROW */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#0A162B] flex items-center justify-center font-bold shadow-xs">
            <Trophy size={16} className="fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold tracking-tight text-white leading-tight">
                Leaderboard
              </h3>
              <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>LIVE</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Yorùbá Champions Arena</p>
          </div>
        </div>

        {/* TIER BADGE */}
        <div className="flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/15 backdrop-blur-sm shadow-xs">
          <Flame size={11} className="text-amber-400 fill-amber-400" />
          <span>Tier II</span>
        </div>
      </div>

      {/* iOS SEGMENTED CONTROL TABS */}
      <div className="relative z-10 flex p-1 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold">
        {(["today", "week", "allTime"] as const).map((tab) => {
          const labels = { today: "Today", week: "This Week", allTime: "All Time" };
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 rounded-lg text-xs transition-all duration-200 text-center font-bold relative ${
                isActive
                  ? "bg-amber-400 text-[#0A162B] shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* iOS GROUPED INSET LIST (UNIFIED SURFACE WITH REFINED DIVIDERS) */}
      <div className="relative z-10 rounded-2xl bg-white/5 border border-white/10 overflow-hidden divide-y divide-white/5 backdrop-blur-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="divide-y divide-white/5"
          >
            {list.map((item) => (
              <div
                key={item.rank}
                className={`px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors duration-150 ${
                  item.isCurrentUser
                    ? "bg-amber-400/15 text-white"
                    : "hover:bg-white/[0.04] text-slate-200"
                }`}
              >
                {/* RANK & USER INFO */}
                <div className="flex items-center gap-3 min-w-0">
                  {renderRank(item.rank)}

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className={`text-xs font-bold truncate ${item.isCurrentUser ? "text-amber-200" : "text-white"}`}>
                        {item.name}
                      </span>
                      {item.isCurrentUser && (
                        <span className="text-[9px] font-black uppercase text-[#0A162B] bg-amber-400 px-1.5 py-0.2 rounded-md shadow-xs">
                          YOU
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-400 font-medium truncate">
                        {item.tier}
                      </span>
                      {item.change === "up" && (
                        <span className="text-[9px] font-bold text-emerald-400 flex items-center">
                          <ArrowUp size={10} className="stroke-[2.5]" /> +1
                        </span>
                      )}
                      {item.change === "down" && (
                        <span className="text-[9px] font-bold text-rose-400 flex items-center">
                          <ArrowDown size={10} className="stroke-[2.5]" /> -1
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* XP SCORE PILL */}
                <div className="flex items-center shrink-0">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1 border ${
                      item.isCurrentUser
                        ? "bg-amber-400 text-[#0A162B] border-amber-300 shadow-xs font-extrabold"
                        : "bg-white/5 text-amber-300 border-white/10"
                    }`}
                  >
                    <Zap
                      size={11}
                      className={item.isCurrentUser ? "fill-[#0A162B] text-[#0A162B]" : "fill-amber-400 text-amber-400"}
                    />
                    {item.points.toLocaleString()} XP
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
