"use client";

import React, { useState } from "react";
import { Trophy, Crown, Medal, Award, Flame, ArrowUp, ArrowDown } from "lucide-react";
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
        <div className="w-6 h-6 rounded-lg bg-amber-400/20 text-amber-300 font-bold border border-amber-400/30 flex items-center justify-center shrink-0">
          <Crown size={13} className="text-amber-300" />
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-6 h-6 rounded-lg bg-slate-200/20 text-slate-200 font-bold border border-slate-200/30 flex items-center justify-center shrink-0">
          <Medal size={13} />
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="w-6 h-6 rounded-lg bg-orange-500/20 text-orange-300 font-bold border border-orange-400/30 flex items-center justify-center shrink-0">
          <Award size={13} />
        </div>
      );
    }
    return (
      <div className="w-6 h-6 rounded-lg bg-white/[0.04] text-slate-400 font-semibold text-xs flex items-center justify-center shrink-0">
        {rank}
      </div>
    );
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/10 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.25)] text-white space-y-4 backdrop-blur-xl">
      {/* SUBTLE AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER ROW */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/10 text-amber-300 border border-white/10 flex items-center justify-center font-bold">
            <Trophy size={15} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold tracking-tight text-white leading-tight">
                Leaderboard
              </h3>
              <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-1.5 py-0.2 rounded-full">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span>Live</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Yorùbá Champions Arena</p>
          </div>
        </div>

        {/* TIER BADGE */}
        <div className="flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
          <Flame size={11} className="text-amber-400 fill-amber-400" />
          <span>Tier II</span>
        </div>
      </div>

      {/* MINIMAL SEGMENTED CONTROL */}
      <div className="relative z-10 flex p-0.5 rounded-xl bg-white/5 border border-white/10 text-xs">
        {(["today", "week", "allTime"] as const).map((tab) => {
          const labels = { today: "Today", week: "This Week", allTime: "All Time" };
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 rounded-lg text-xs transition-all duration-150 text-center font-bold ${
                isActive
                  ? "bg-amber-400 text-slate-950 shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* MINIMAL LIST ROW */}
      <div className="relative z-10 rounded-xl bg-white/[0.03] border border-white/5 overflow-hidden divide-y divide-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.12 }}
            className="divide-y divide-white/5"
          >
            {list.map((item) => (
              <div
                key={item.rank}
                className={`px-3 py-2.5 flex items-center justify-between gap-3 transition-colors duration-150 ${
                  item.isCurrentUser
                    ? "bg-amber-400/10 text-white"
                    : "hover:bg-white/[0.02] text-slate-200"
                }`}
              >
                {/* RANK & USER INFO */}
                <div className="flex items-center gap-2.5 min-w-0">
                  {renderRank(item.rank)}

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className={`text-xs font-bold truncate ${item.isCurrentUser ? "text-amber-200" : "text-white"}`}>
                        {item.name}
                      </span>
                      {item.isCurrentUser && (
                        <span className="text-[9px] font-bold text-amber-300 bg-amber-400/15 border border-amber-400/30 px-1.5 py-0.2 rounded">
                          You
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-medium truncate">
                        {item.tier}
                      </span>
                      {item.change === "up" && (
                        <span className="text-[9px] font-bold text-emerald-400 flex items-center">
                          <ArrowUp size={9} /> +1
                        </span>
                      )}
                      {item.change === "down" && (
                        <span className="text-[9px] font-bold text-rose-400 flex items-center">
                          <ArrowDown size={9} /> -1
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* XP SCORE */}
                <div className="text-right shrink-0">
                  <span
                    className={`text-xs font-bold ${
                      item.isCurrentUser
                        ? "text-amber-300 font-extrabold"
                        : "text-slate-300"
                    }`}
                  >
                    {item.points.toLocaleString()} <span className="text-[10px] text-slate-400 font-medium">XP</span>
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
