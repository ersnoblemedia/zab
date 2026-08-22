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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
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
    <header className="w-full bg-slate-950/40 backdrop-blur-md text-white py-2.5 px-3 sm:px-4 md:px-8 border-b border-white/10 relative z-40 overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        {/* ================= MAIN HEADER ROW ================= */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-6">
          
          {/* LEFT: BRAND LOGO / TITLE */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase hidden md:inline">
              Dashboard
            </span>
            <Link
              href="/"
              title="Go to Homepage"
              className="relative w-24 sm:w-28 h-8 md:hidden hover:opacity-90 transition-opacity flex items-center shrink-0"
            >
              <Image
                src="/zabbot-logo_white.svg"
                alt="Zabbot Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>
          </div>

          {/* CENTER: STREAMLINED SLEEK SEARCH BAR (DESKTOP / TABLET) */}
          <div className="relative flex-1 max-w-lg hidden sm:block">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sparks, journeys, vocab..."
              className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/15 text-white placeholder-slate-400 text-xs rounded-xl pl-9 pr-3 py-2 outline-none border border-white/10 focus:border-amber-400/50 transition-all"
            />
          </div>

          {/* RIGHT: CONTROLS ROW */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* MOBILE SEARCH TOGGLE (MOBILE ONLY) */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              title="Search"
              className={`sm:hidden w-8 h-8 rounded-xl border flex items-center justify-center transition-all active:scale-95 ${
                mobileSearchOpen
                  ? "bg-amber-400/20 text-amber-300 border-amber-400/40"
                  : "bg-white/5 hover:bg-white/10 text-slate-300 border-white/10"
              }`}
              aria-label="Toggle search"
            >
              <Search size={14} />
            </button>

            {/* COMPACT STREAK COUNTER */}
            <HeaderStreakCounter />

            {/* CELESTIAL SKY TOGGLE (ICON ONLY) */}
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
              title={timeGreeting.isDay ? "Switch to Night Sky" : "Switch to Day Sky"}
              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-amber-300 border border-white/10 flex items-center justify-center transition-all active:scale-95 shrink-0"
            >
              {timeGreeting.isDay ? (
                <Sun size={14} className="text-amber-400 fill-amber-400" />
              ) : (
                <Moon size={14} className="text-yellow-300 fill-yellow-300" />
              )}
            </button>

            {/* LANGUAGE SELECTOR */}
            <button
              onClick={() => setLang(lang === "EN" ? "YO" : "EN")}
              title="Change Language"
              className="px-2 sm:px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 shrink-0"
            >
              <Globe size={13} className="text-sky-400" />
              <span>{lang}</span>
            </button>

            {/* MINIMAL USER GREETING (DESKTOP) */}
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-white/10">
              <span className="text-xs font-bold text-slate-200">
                {timeGreeting.label}, <span className="text-white font-extrabold">{userName}</span>
              </span>
            </div>

            {/* MOBILE MENU TOGGLE (HAMBURGER - ALWAYS VISIBLE ON MOBILE) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all active:scale-95 shrink-0 shadow-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

        </div>

        {/* ================= MOBILE EXPANDED SEARCH BAR ================= */}
        {mobileSearchOpen && (
          <div className="sm:hidden mt-2 pt-2 border-t border-white/10 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
            <div className="relative flex-1">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sparks, vocab, topics..."
                className="w-full bg-white/10 text-white placeholder-slate-400 text-xs rounded-xl pl-8 pr-3 py-2 outline-none border border-amber-400/40 focus:border-amber-400 transition-all"
              />
            </div>
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="p-2 text-xs text-slate-400 hover:text-white rounded-lg"
            >
              Cancel
            </button>
          </div>
        )}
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
              href="/journey/1"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Compass size={16} className="text-sky-400" />
              <span>Journeys</span>
            </Link>
            <Link
              href="/journey/1"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <Footprints size={16} className="text-blue-400" />
              <span>Steps</span>
            </Link>
            <Link
              href="/achievements"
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
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-2.5 font-bold transition-all border border-white/10 active:scale-95"
            >
              <CreditCard size={16} className="text-purple-400" />
              <span>Payment & Plans</span>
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
