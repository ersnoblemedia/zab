"use client";

import React from "react";
import { Check, Lock, Play } from "lucide-react";

export interface JourneyPathStep {
  id: string;
  title: string;
  status: "completed" | "active" | "locked";
  xp?: number;
}

export default function JourneyPath({ steps, sparks }: { steps?: JourneyPathStep[]; sparks?: any }) {
  const displayItems = steps || sparks || [
    { id: "1", title: "Greetings & Respects", status: "completed", xp: 50 },
    { id: "2", title: "Family & Ancestry", status: "active", xp: 100 },
    { id: "3", title: "Marketplace & Trade", status: "locked", xp: 150 },
    { id: "4", title: "Folklore & Proverbs", status: "locked", xp: 200 },
  ];

  return (
    <div className="py-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-black text-white">Journey Steps</h3>
        <span className="text-xs font-bold text-sky-300 bg-sky-400/10 border border-sky-400/30 px-3 py-1 rounded-full">
          Level Progress
        </span>
      </div>

      <div className="space-y-3">
        {displayItems.map((step: any, idx: number) => (
          <div
            key={step.id || idx}
            className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
              step.status === "completed"
                ? "bg-[#FACC15]/20 border-[#FACC15]/40 text-white"
                : step.status === "active"
                ? "bg-[#FACC15]/25 border-[#FACC15] text-white shadow-lg ring-2 ring-[#FACC15]/30"
                : "bg-white/5 border-white/10 text-slate-400"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-black ${
                  step.status === "completed"
                    ? "bg-[#FACC15] text-[#1A366F]"
                    : step.status === "active"
                    ? "bg-[#E8702A] text-white"
                    : "bg-white/10 text-slate-400"
                }`}
              >
                {step.status === "completed" ? (
                  <Check size={18} strokeWidth={3} />
                ) : step.status === "active" ? (
                  <Play size={16} className="fill-current" />
                ) : (
                  <Lock size={16} />
                )}
              </div>

              <div>
                <p className="font-bold text-sm text-white">{step.title}</p>
                <p className="text-[11px] text-slate-300 font-medium">
                  {step.xp ? `+${step.xp} XP` : "Locked Step"}
                </p>
              </div>
            </div>

            {step.status === "active" && (
              <button className="px-4 py-2 bg-[#FACC15] text-[#1A366F] font-black rounded-xl text-xs hover:bg-[#eab308] active:scale-95 transition-all">
                Continue
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
