"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Zap,
  Clock,
  Flame,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

interface DayData {
  day: string;
  fullDay: string;
  minutes: number;
  xp: number;
  sparks: number;
  isToday?: boolean;
}

const WEEKLY_DATA: DayData[] = [
  { day: "Mon", fullDay: "Monday", minutes: 25, xp: 120, sparks: 3 },
  { day: "Tue", fullDay: "Tuesday", minutes: 40, xp: 210, sparks: 5 },
  { day: "Wed", fullDay: "Wednesday", minutes: 55, xp: 320, sparks: 7, isToday: true },
  { day: "Thu", fullDay: "Thursday", minutes: 30, xp: 160, sparks: 4 },
  { day: "Fri", fullDay: "Friday", minutes: 45, xp: 240, sparks: 6 },
  { day: "Sat", fullDay: "Saturday", minutes: 60, xp: 350, sparks: 8 },
  { day: "Sun", fullDay: "Sunday", minutes: 20, xp: 90, sparks: 2 },
];

export function DailyActivityGraph() {
  const [metric, setMetric] = useState<"minutes" | "xp">("minutes");
  const [activeDay, setActiveDay] = useState<DayData>(
    WEEKLY_DATA.find((d) => d.isToday) || WEEKLY_DATA[2]
  );

  const totalMinutes = WEEKLY_DATA.reduce((acc, curr) => acc + curr.minutes, 0);
  const totalXP = WEEKLY_DATA.reduce((acc, curr) => acc + curr.xp, 0);
  const activeDaysCount = WEEKLY_DATA.filter((d) => d.minutes > 0).length;

  const maxMetricValue = metric === "minutes" ? 65 : 380;

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/10 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.25)] text-white space-y-4 backdrop-blur-xl">
      {/* SUBTLE AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER ROW WITH CLEAN MINIMAL SWITCHER */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/10 text-amber-300 border border-white/10 flex items-center justify-center font-bold">
            <Activity size={15} />
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-tight text-white leading-tight">
              Daily Activity
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">
              {metric === "minutes" ? `${totalMinutes}m logged this week` : `${totalXP.toLocaleString()} XP earned`}
            </p>
          </div>
        </div>

        {/* MINIMAL SEGMENTED CONTROL */}
        <div className="flex items-center p-0.5 rounded-xl bg-white/5 border border-white/10 text-xs">
          <button
            type="button"
            onClick={() => setMetric("minutes")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-150 flex items-center gap-1 ${
              metric === "minutes"
                ? "bg-amber-400 text-slate-950 shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Clock size={11} />
            <span>Mins</span>
          </button>
          <button
            type="button"
            onClick={() => setMetric("xp")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-150 flex items-center gap-1 ${
              metric === "xp"
                ? "bg-amber-400 text-slate-950 shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Zap size={11} className={metric === "xp" ? "fill-current" : ""} />
            <span>XP</span>
          </button>
        </div>
      </div>

      {/* MINIMAL STATS ROW */}
      <div className="relative z-10 grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
        <div className="space-y-0.5">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Streak</p>
          <p className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1">
            <Flame size={11} className="text-amber-400 fill-amber-400" />
            <span>{activeDaysCount}/7 Days</span>
          </p>
        </div>
        <div className="space-y-0.5 border-x border-white/10 px-1">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
            {metric === "minutes" ? "Total Time" : "Total XP"}
          </p>
          <p className="text-xs font-bold text-white">
            {metric === "minutes" ? `${totalMinutes}m` : `${totalXP.toLocaleString()} XP`}
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Consistency</p>
          <p className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1">
            <TrendingUp size={11} />
            <span>{Math.round((activeDaysCount / 7) * 100)}%</span>
          </p>
        </div>
      </div>

      {/* REFINED BAR CHART */}
      <div className="relative z-10 pt-2 pb-1">
        <div className="flex items-end justify-between gap-2 h-32 px-1">
          {WEEKLY_DATA.map((item) => {
            const isSelected = activeDay.day === item.day;
            const isCurrentDay = !!item.isToday;
            const value = metric === "minutes" ? item.minutes : item.xp;
            const percentage = Math.min(Math.max((value / maxMetricValue) * 100, 14), 100);

            return (
              <button
                key={item.day}
                type="button"
                onClick={() => setActiveDay(item)}
                className="flex-1 flex flex-col items-center h-full justify-end group focus:outline-hidden"
              >
                {/* BAR COLUMN */}
                <div className="relative w-full max-w-[28px] h-[92px] bg-white/[0.05] rounded-full p-0.5 flex items-end justify-center overflow-hidden border border-white/5 group-hover:border-white/20 transition-all duration-200">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${percentage}%` }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={`w-full rounded-full transition-colors duration-200 relative ${
                      isCurrentDay
                        ? "bg-amber-400 shadow-[0_0_10px_rgba(250,204,21,0.35)]"
                        : isSelected
                        ? "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.35)]"
                        : "bg-white/20 group-hover:bg-white/30"
                    }`}
                  />
                </div>

                {/* DAY LABEL */}
                <div className="mt-2 text-center flex flex-col items-center">
                  <span
                    className={`text-[11px] font-bold transition-colors duration-150 ${
                      isCurrentDay
                        ? "text-amber-300 font-extrabold"
                        : isSelected
                        ? "text-sky-300 font-extrabold"
                        : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    {item.day}
                  </span>

                  {/* ACTIVE DAY DOT */}
                  <div className="h-1 flex items-center justify-center mt-0.5">
                    {isCurrentDay ? (
                      <div className="w-1 h-1 rounded-full bg-amber-400" />
                    ) : isSelected ? (
                      <div className="w-1 h-1 rounded-full bg-sky-400" />
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SELECTED DAY ACTIVE SUMMARY FOOTER */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeDay.day}-${metric}`}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.12 }}
          className="relative z-10 bg-white/[0.04] p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-sky-400/15 text-sky-300 border border-sky-400/20 flex items-center justify-center shrink-0">
              <CheckCircle2 size={13} />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-white leading-tight truncate">
                {activeDay.fullDay} Focus {activeDay.isToday && "(Today)"}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {activeDay.minutes} mins • {activeDay.sparks} sparks completed
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-lg border border-amber-400/20 inline-flex items-center gap-1">
              <Zap size={10} className="fill-amber-400 text-amber-400" />
              +{activeDay.xp} XP
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default DailyActivityGraph;
