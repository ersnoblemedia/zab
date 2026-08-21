"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Home,
  Compass,
  Footprints,
  Trophy,
  ShoppingBag,
  CreditCard,
  ShieldCheck,
  Crown,
  Globe,
  Search,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { useSession } from "next-auth/react";
import HeaderStreakCounter from "./HeaderStreakCounter";

export default function DashboardTopHeader() {
  const { data: session } = useSession();
  const userName = session?.user?.name || "Bola";
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [timeGreeting, setTimeGreeting] = useState<{ label: string; isDay: boolean }>({
    label: "Káàlẹ̀",
    isDay: false,
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setTimeGreeting({ label: "Káàárọ̀", isDay: true });
    } else if (hour >= 12 && hour < 18) {
      setTimeGreeting({ label: "Káàsán", isDay: true });
    } else {
      setTimeGreeting({ label: "Káàlẹ̀", isDay: false });
    }
  }, []);

  return (
    <header className="w-full bg-slate-950/40 backdrop-blur-md text-white py-3 px-4 md:px-8 border-b border-white/15 shadow-xl relative z-40">
      <div className="max-w-[1500px] mx-auto">
        {/* ================= MAIN HEADER & SEARCH ROW ================= */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* MOBILE HAMBURGER ROW & DASHBOARD BREADCRUMB / TITLE */}
          <div className="flex items-center justify-between w-full md:w-auto gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-sky-400 uppercase tracking-widest hidden md:inline">
                Dashboard
              </span>
              {/* Mobile Title */}
              <Link href="/" title="Go to Homepage" className="text-lg font-black text-white md:hidden hover:text-sky-300 transition-colors">
                Zabbot
              </Link>
            </div>

            {/* HAMBURGER TOGGLE BUTTON (MOBILE ONLY) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all shadow-md active:scale-95"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* SEARCH BAR (APPLE / IOS FROSTED GLASS) */}
          <div className="relative w-full max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sparks, journeys, flashcards, and more..."
              className="w-full bg-white/10 backdrop-blur-xl hover:bg-white/15 focus:bg-white/20 text-white placeholder-slate-300 text-xs md:text-sm rounded-2xl pl-11 pr-4 py-2.5 outline-none border border-white/20 focus:border-sky-400/80 focus:ring-2 focus:ring-sky-400/30 transition-all shadow-inner"
            />
          </div>

          {/* RIGHT CONTROLS: STREAK COUNTER, CELESTIAL SKY TOGGLE, LANGUAGE SELECTOR & USER GREETING */}
          <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2.5 md:gap-3 w-full md:w-auto overflow-x-auto no-scrollbar py-0.5 px-0.5">
            {/* ANIMATED 3D HEADER STREAK COUNTER */}
            <HeaderStreakCounter />

            {/* CELESTIAL SUN / MOON VISIBILITY TOGGLE BUTTON */}
            <button
              onClick={() => {
                const nextMode = timeGreeting.isDay ? "night" : "day";
                setTimeGreeting({
                  label: nextMode === "day" ? "Káàárọ̀" : "Káàlẹ̀",
                  isDay: nextMode === "day",
                });
                window.dispatchEvent(
                  new CustomEvent("zabbot_celestial_changed", { detail: nextMode })
                );
              }}
              title="Toggle Day / Night Sky in Dashboard"
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 font-extrabold text-xs border border-white/15 backdrop-blur-md shadow-md active:scale-95 transition-all shrink-0"
            >
              {timeGreeting.isDay ? (
                <>
                  <Sun size={16} className="text-amber-400 fill-amber-400 animate-spin-slow shrink-0" />
                  <span className="text-amber-300 text-[11px] sm:text-xs whitespace-nowrap">Day Sky</span>
                </>
              ) : (
                <>
                  <Moon size={16} className="text-yellow-300 fill-yellow-300 shrink-0" />
                  <span className="text-yellow-200 text-[11px] sm:text-xs whitespace-nowrap">Night Sky</span>
                </>
              )}
            </button>

            {/* LANGUAGE SELECTOR */}
            <button
              onClick={() => setLang(lang === "EN" ? "YO" : "EN")}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 font-extrabold text-xs border border-white/15 transition-all backdrop-blur-md active:scale-95 shrink-0"
            >
              <Globe size={14} className="text-sky-400 shrink-0" />
              <span className="text-[11px] sm:text-xs">{lang}</span>
              <ChevronDown size={11} className="shrink-0" />
            </button>

            {/* USER GREETING BADGE */}
            <div className="text-right bg-white/5 backdrop-blur-md px-2.5 sm:px-4 py-1.5 rounded-2xl border border-white/10 shrink-0">
              <h2 className="text-xs sm:text-sm md:text-base font-black text-white leading-tight flex items-center justify-end gap-1 whitespace-nowrap">
                <span>
                  {timeGreeting.label} {userName}
                </span>
                {timeGreeting.isDay ? (
                  <Sun size={14} className="text-amber-400 fill-amber-400 inline shrink-0" />
                ) : (
                  <Moon size={14} className="text-yellow-300 fill-yellow-300 inline shrink-0" />
                )}
              </h2>
              <p className="text-[9px] sm:text-[10px] font-medium text-slate-300 hidden sm:block">
                Speak Proudly. Belong Deeply.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileMenuOpen && (
        <div className="mt-4 p-4 rounded-3xl bg-[#0e1a42]/95 backdrop-blur-2xl border border-white/15 space-y-4 animate-in fade-in slide-in-from-top-2 shadow-2xl">
          {/* Greeting in mobile menu */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-1.5">
                <span>{timeGreeting.label} {userName}</span>
                {timeGreeting.isDay ? (
                  <Sun size={15} className="text-amber-400 fill-amber-400 inline" />
                ) : (
                  <Moon size={15} className="text-yellow-300 fill-yellow-300 inline" />
                )}
              </h3>
              <p className="text-xs text-slate-300">
                Learn Yorùbá. Speak Proudly. Belong Deeply.
              </p>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          {/* NAVIGATION LINKS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Home size={16} className="text-yellow-400" />
              <span>Home</span>
            </Link>
            <Link
              href="/app/journey/1"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Compass size={16} className="text-sky-400" />
              <span>Journeys</span>
            </Link>
            <Link
              href="/learn"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Footprints size={16} className="text-blue-400" />
              <span>Steps</span>
            </Link>
            <Link
              href="#achievements"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Trophy size={16} className="text-amber-300" />
              <span>Achievements</span>
            </Link>
            <Link
              href="/marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <ShoppingBag size={16} className="text-[#FACC15]" />
              <span>Marketplace</span>
            </Link>
            <Link
              href="#payment"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <CreditCard size={16} className="text-purple-400" />
              <span>Payment</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95 col-span-2 sm:col-span-1"
            >
              <ShieldCheck size={16} className="text-rose-400" />
              <span>Admin</span>
            </Link>
          </div>

          {/* QUICK ACTION BUTTONS */}
          <div className="pt-3 border-t border-white/10 flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-[#0B1739] font-black text-xs shadow-md active:scale-95 transition-all"
            >
              <Crown size={16} />
              <span>Go Premium</span>
            </button>

            <button
              onClick={() => {
                setLang(lang === "EN" ? "YO" : "EN");
              }}
              className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs border border-white/10 transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Globe size={16} className="text-sky-400" />
              <span>{lang}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
