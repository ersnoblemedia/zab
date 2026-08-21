"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trophy, GraduationCap, Users, Flame, Linkedin, Instagram, MessageSquare, Star } from "lucide-react";
import StatCard from "./StatCard";

export default function DashboardSummaryStatsAndFooter() {
  const stats = [
    {
      label: "Daily Goals",
      value: "9 goals",
      icon: <Trophy size={20} />,
      iconBgClass: "bg-amber-400/20",
      iconTextClass: "text-amber-300 border border-amber-400/30",
    },
    {
      label: "Completed Steps",
      value: "1 step",
      icon: <GraduationCap size={20} />,
      iconBgClass: "bg-sky-400/20",
      iconTextClass: "text-sky-300 border border-sky-400/30",
    },
    {
      label: "Flame Streak",
      value: "7 Days",
      icon: <Flame size={20} />,
      iconBgClass: "bg-orange-400/20",
      iconTextClass: "text-orange-300 border border-orange-400/30",
    },
    {
      label: "Active Learners",
      value: "11 learners",
      icon: <Users size={20} />,
      iconBgClass: "bg-emerald-400/20",
      iconTextClass: "text-emerald-300 border border-emerald-400/30",
    },
  ];

  return (
    <div className="space-y-6 pt-4 w-full max-w-full overflow-hidden">
      {/* ================= IOS STATS GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 w-full">
        {stats.map((s, idx) => (
          <StatCard key={idx} {...s} />
        ))}
      </div>

      {/* ================= iOS REFINED FOOTER CARD ================= */}
      <footer className="mt-8 mb-16 md:mb-6 rounded-[28px] bg-[#0C1935] border border-white/10 p-6 sm:p-8 md:p-10 text-slate-300 flex flex-col items-center text-center space-y-6 relative w-full max-w-full shadow-lg">
        {/* TOP MASCOT & MOTIVATIONAL BADGE */}
        <div className="relative z-10 flex flex-col items-center space-y-3">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/5 border border-white/10 p-2 flex items-center justify-center">
            <Image
              src="/Owe.png"
              alt="Zabbot Owl Mascot"
              width={52}
              height={52}
              className="object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/mascots/Owe.png";
              }}
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-slate-300">
            <Star size={12} className="text-amber-400" />
            <span>Kọ́ Ẹ̀kọ́ Yorùbá lóde òní • Learn Yorùbá Daily</span>
          </div>
        </div>

        {/* LEGAL COPYRIGHT */}
        <p className="relative z-10 text-xs sm:text-sm font-normal max-w-lg leading-relaxed text-slate-400 tracking-tight">
          Copyright © {new Date().getFullYear()} Zabbot Inc. All Rights Reserved. Zabbot® is a registered trademark of Zabbot LLC.
        </p>

        {/* iOS PILL NAVIGATION LINKS */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
          <Link
            href="/terms"
            className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
          >
            Privacy Policy
          </Link>
        </div>

        {/* SOCIAL LINKS / GET IN TOUCH */}
        <div className="relative z-10 pt-3 flex flex-col items-center gap-2.5 w-full max-w-xs border-t border-white/10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Connect With Us
          </span>
          <div className="flex items-center justify-center gap-2.5">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
              aria-label="Instagram"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://slack.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
              aria-label="Community"
            >
              <MessageSquare size={15} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
