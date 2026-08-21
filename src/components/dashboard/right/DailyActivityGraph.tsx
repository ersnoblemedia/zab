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
  Calendar,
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

  // Maximum value for scaling the capsule bars
  const maxMetricValue = metric === "minutes" ? 65 : 380;

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1528]/95 via-[#0F1E3D]/95 to-[#162D5A]/95 border border-white/15 p-5 shadow-[0_16px_36px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.15)] text-white space-y-4 backdrop-blur-2xl transition-all duration-300">
      {/* AMBIENT GLOW */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[24px]" />

      {/* HEADER ROW WITH SEGMENTED SWITCH */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#0A162B] flex items-center justify-center font-bold shadow-xs">
            <Activity size={16} />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-tight text-white leading-tight">
              Daily Activity
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">
              {metric === "minutes" ? `${totalMinutes}m logged this week` : `${totalXP.toLocaleString()} XP earned this week`}
            </p>
          </div>
        </div>

        {/* iOS SEGMENTED CONTROL */}
        <div className="flex items-center p-0.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMetric("minutes")}
            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all duration-200 flex items-center gap-1.5 ${
              metric === "minutes"
                ? "bg-amber-400 text-[#0A162B] shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Clock size={11} />
            <span>Mins</span>
          </button>
          <button
            type="button"
            onClick={() => setMetric("xp")}
            className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all duration-200 flex items-center gap-1.5 ${
              metric === "xp"
                ? "bg-amber-400 text-[#0A162B] shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Zap size={11} className={metric === "xp" ? "fill-[#0A162B]" : ""} />
            <span>XP</span>
          </button>
        </div>
      </div>

      {/* MINIMALIST METRICS SUMMARY */}
      <div className="relative z-10 grid grid-cols-3 gap-2 bg-white/5 p-2.5 rounded-2xl border border-white/10 text-center backdrop-blur-md">
        <div className="space-y-0.5">
          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Streak</p>
          <p className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1">
            <Flame size={12} className="text-amber-400 fill-amber-400" />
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
            <TrendingUp size={12} />
            <span>{Math.round((activeDaysCount / 7) * 100)}%</span>
          </p>
        </div>
      </div>

      {/* NATIVE iOS CAPSULE BAR CHART */}
      <div className="relative z-10 pt-2 pb-1">
        <div className="flex items-end justify-between gap-2 h-36 px-1">
          {WEEKLY_DATA.map((item) => {
            const isSelected = activeDay.day === item.day;
            const isCurrentDay = !!item.isToday;
            const value = metric === "minutes" ? item.minutes : item.xp;
            const percentage = Math.min(Math.max((value / maxMetricValue) * 100, 12), 100);

            return (
              <button
                key={item.day}
                type="button"
                onClick={() => setActiveDay(item)}
                className="flex-1 flex flex-col items-center h-full justify-end group focus:outline-hidden"
              >
                {/* CAPSULE TRACK CONTAINER */}
                <div className="relative w-full max-w-[34px] h-[110px] bg-white/[0.07] rounded-full p-1 flex items-end justify-center overflow-hidden border border-white/10 group-hover:border-white/25 transition-all duration-200">
                  {/* BACKGROUND VALUE FILL */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${percentage}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`w-full rounded-full transition-colors duration-300 relative ${
                      isCurrentDay
                        ? "bg-gradient-to-t from-amber-500 via-amber-400 to-amber-300 shadow-[0_0_12px_rgba(250,204,21,0.4)]"
                        : isSelected
                        ? "bg-gradient-to-t from-sky-500 via-sky-400 to-blue-300 shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                        : "bg-gradient-to-t from-sky-600/70 via-sky-500/80 to-sky-400/80"
                    }`}
                  >
                    {/* TOP SPECULAR GLOW ON FILLED CAPSULE */}
                    <div className="absolute top-0 inset-x-0 h-2 bg-white/40 rounded-full" />
                  </motion.div>
                </div>

                {/* DAY LABEL */}
                <div className="mt-2 text-center flex flex-col items-center">
                  <span
                    className={`text-[11px] font-bold transition-colors duration-200 ${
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
                  <div className="h-1.5 flex items-center justify-center mt-0.5">
                    {isCurrentDay && (
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(250,204,21,0.8)]" />
                    )}
                    {!isCurrentDay && isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    )}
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
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="relative z-10 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 flex items-center justify-between text-xs shadow-inner"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-sky-400/20 text-sky-300 border border-sky-400/30 flex items-center justify-center font-bold shrink-0">
              <CheckCircle2 size={15} />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-white leading-tight truncate">
                {activeDay.fullDay} Focus {activeDay.isToday && "(Today)"}
              </p>
              <p className="text-[10px] text-slate-300 font-medium truncate">
                {activeDay.minutes} mins • {activeDay.sparks} sparks completed
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs font-black text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-xl border border-amber-400/25 inline-flex items-center gap-1 shadow-xs">
              <Zap size={11} className="fill-amber-400 text-amber-400" />
              +{activeDay.xp} XP
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default DailyActivityGraph;
