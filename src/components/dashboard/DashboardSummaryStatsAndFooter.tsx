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

      {/* ================= MINIMALIST DASHBOARD FOOTER ================= */}
      <footer className="mt-8 mb-16 md:mb-6 rounded-2xl bg-[#0B1528]/80 border border-white/10 p-4 sm:p-5 text-slate-400 backdrop-blur-xl transition-all shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* BRAND & MASCOT IMAGE */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 p-1 flex items-center justify-center shrink-0">
              <Image
                src="/Owe.png"
                alt="Zabbot Mascot"
                width={32}
                height={32}
                className="object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/mascots/Owe.png";
                }}
              />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-white tracking-tight">Zabbot</span>
                <span className="text-[10px] text-amber-300/90 font-semibold">• Kọ́ Ẹ̀kọ́ Yorùbá</span>
              </div>
              <p className="text-[10px] text-slate-400">
                Master spoken Yorùbá & cultural heritage
              </p>
            </div>
          </div>

          {/* COMPACT NAV LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-400">
            <Link
              href="/terms"
              className="hover:text-white transition-colors"
            >
              Terms
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/achievements"
              className="hover:text-white transition-colors"
            >
              Badges
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/settings"
              className="hover:text-white transition-colors"
            >
              Preferences
            </Link>
          </div>

          {/* SOCIALS & COPYRIGHT */}
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={13} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={13} />
              </a>
              <a
                href="#"
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Community"
              >
                <MessageSquare size={13} />
              </a>
            </div>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <span className="text-[11px] text-slate-400">
              © {new Date().getFullYear()} Zabbot
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
