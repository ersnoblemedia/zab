"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  Footprints,
  Trophy,
  ShoppingBag,
  CreditCard,
  ShieldCheck,
  Crown,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Zap,
  Settings,
} from "lucide-react";
import { CelestialMode } from "./CelestialSkyBackground";
import { SettingsModal } from "@/components/settings/SettingsModal";
import { motion } from "framer-motion";

interface CollapsibleSidebarProps {
  onToggleCollapse?: (collapsed: boolean) => void;
}

export default function CollapsibleSidebar({ onToggleCollapse }: CollapsibleSidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [celestialMode, setCelestialMode] = useState<CelestialMode>("auto");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentHour, setCurrentHour] = useState(12);

  useEffect(() => {
    const hour = new Date().getHours();
    setCurrentHour(hour);

    const savedState = localStorage.getItem("zabbot_sidebar_collapsed");
    if (savedState !== null) {
      const parsed = savedState === "true";
      setIsCollapsed(parsed);
      if (onToggleCollapse) onToggleCollapse(parsed);
    }

    const savedMode = localStorage.getItem("zabbot_celestial_mode") as CelestialMode;
    if (savedMode) {
      setCelestialMode(savedMode);
    }
  }, [onToggleCollapse]);

  const toggleCollapse = () => {
    const next = !isCollapsed;
    setIsCollapsed(next);
    localStorage.setItem("zabbot_sidebar_collapsed", String(next));
    if (onToggleCollapse) onToggleCollapse(next);
  };

  const setSkyMode = (mode: CelestialMode) => {
    setCelestialMode(mode);
    localStorage.setItem("zabbot_celestial_mode", mode);
    window.dispatchEvent(
      new CustomEvent("zabbot_celestial_changed", { detail: mode })
    );
  };

  const isEffectiveNight =
    celestialMode === "night" ||
    (celestialMode === "auto" && (currentHour < 6 || currentHour >= 18));

  const navItems = [
    { label: "Home", href: "/dashboard", icon: Home },
    { label: "Journeys", href: "/journey/1", icon: Compass },
    { label: "Steps & Practice", href: "/journey/1", icon: Footprints },
    { label: "AI Tutor (Ọ̀rẹ́)", href: "/ai/ore", icon: MessageSquare },
    { label: "Achievements", href: "/achievements", icon: Trophy },
    { label: "Marketplace", href: "/marketplace", icon: ShoppingBag },
    { label: "Payment & Plan", href: "/pricing", icon: CreditCard },
    { label: "Admin Portal", href: "/admin", icon: ShieldCheck },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col sticky top-0 h-screen z-50 bg-gradient-to-br from-[#0B1528] via-[#0F1E3D] to-[#142952] backdrop-blur-2xl border-r border-white/15 text-white transition-all duration-300 ease-in-out shadow-[4px_0_24px_rgba(0,0,0,0.25)] self-start shrink-0 ${
        isCollapsed ? "w-20" : "w-64 lg:w-72"
      }`}
    >
      {/* ================= BRAND & COLLAPSE TOGGLE ================= */}
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        <Link href="/" title="Go to Homepage" className="flex items-center gap-3 overflow-hidden group">
          <div className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/20 backdrop-blur-xl p-1 flex-shrink-0 flex items-center justify-center shadow-sm group-hover:bg-white/15 transition-all">
            <Image
              src="/zabbot-icon.svg"
              alt="Zabbot"
              width={24}
              height={24}
              className="object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          {!isCollapsed && (
            <div className="flex flex-col animate-in fade-in duration-200">
              <span className="text-lg font-extrabold tracking-tight text-white leading-tight group-hover:text-slate-100 transition-colors">
                Zabbot<span className="text-white/60 font-medium">®</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 tracking-tight">
                ...the Spark that Powers Language & Culture
              </span>
            </div>
          )}
        </Link>

        {/* TOGGLE BUTTON */}
        <motion.button
          onClick={toggleCollapse}
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight size={16} strokeWidth={2.2} /> : <ChevronLeft size={16} strokeWidth={2.2} />}
        </motion.button>
      </div>

      {/* ================= CELESTIAL SKY SWITCHER (SUN / MOON) ================= */}
      <div className="p-3 border-b border-white/10">
        {!isCollapsed ? (
          <div className="bg-white/[0.04] backdrop-blur-md p-1.5 rounded-2xl border border-white/10 space-y-1.5">
            <div className="flex items-center justify-between px-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                {isEffectiveNight ? (
                  <Moon size={12} className="text-slate-200" />
                ) : (
                  <Sun size={12} className="text-slate-200" />
                )}
                Sky Mode
              </span>
              <span className="text-white font-semibold">
                {isEffectiveNight ? "Night" : "Day"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => setSkyMode("day")}
                className={`py-1.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                  celestialMode === "day"
                    ? "bg-white text-[#0A2540] shadow-sm font-extrabold"
                    : "text-slate-300 hover:text-white hover:bg-white/8"
                }`}
              >
                <Sun size={13} />
                <span>Day</span>
              </button>

              <button
                onClick={() => setSkyMode("night")}
                className={`py-1.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                  celestialMode === "night"
                    ? "bg-white text-[#0A2540] shadow-sm font-extrabold"
                    : "text-slate-300 hover:text-white hover:bg-white/8"
                }`}
              >
                <Moon size={13} />
                <span>Night</span>
              </button>

              <button
                onClick={() => setSkyMode("auto")}
                className={`py-1.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                  celestialMode === "auto"
                    ? "bg-white text-[#0A2540] shadow-sm font-extrabold"
                    : "text-slate-300 hover:text-white hover:bg-white/8"
                }`}
              >
                <Zap size={12} />
                <span>Auto</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => setSkyMode(isEffectiveNight ? "day" : "night")}
              title={`Switch Sky (Currently ${isEffectiveNight ? "Night Mode" : "Day Mode"})`}
              className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-slate-200 hover:text-white shadow-sm transition-all active:scale-95 backdrop-blur-md"
            >
              {isEffectiveNight ? (
                <Moon size={17} className="text-slate-200" />
              ) : (
                <Sun size={17} className="text-slate-200" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* ================= NAVIGATION LINKS ================= */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href) && item.href !== "#";

          return item.label === "Settings" ? (
            <button
              key={item.label}
              onClick={() => setIsSettingsOpen(true)}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-[16px] text-xs font-semibold transition-all duration-200 group relative text-left ${
                isActive || isSettingsOpen
                  ? "bg-white/15 text-white font-extrabold border border-white/25 shadow-[0_4px_16px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl"
                  : "text-slate-300 hover:text-white hover:bg-white/8 border border-transparent"
              }`}
            >
              <Icon
                size={18}
                className={`flex-shrink-0 transition-transform group-hover:scale-105 ${
                  isActive || isSettingsOpen ? "text-white stroke-[2.2]" : "text-slate-400 group-hover:text-white"
                }`}
              />

              {!isCollapsed && (
                <span className="truncate tracking-tight">{item.label}</span>
              )}

              {/* COLLAPSED TOOLTIP HOVER */}
              {isCollapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 rounded-xl bg-[#0B1528]/95 backdrop-blur-xl text-white text-xs font-semibold whitespace-nowrap shadow-xl border border-white/15 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50">
                  {item.label}
                </div>
              )}
            </button>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              title={isCollapsed ? item.label : undefined}
              className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-[16px] text-xs font-semibold transition-all duration-200 group relative ${
                isActive
                  ? "bg-white/15 text-white font-extrabold border border-white/25 shadow-[0_4px_16px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl"
                  : "text-slate-300 hover:text-white hover:bg-white/8 border border-transparent"
              }`}
            >
              <Icon
                size={18}
                className={`flex-shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? "text-white stroke-[2.2]" : "text-slate-400 group-hover:text-white"
                }`}
              />

              {!isCollapsed && (
                <span className="truncate tracking-tight">{item.label}</span>
              )}

              {/* COLLAPSED TOOLTIP HOVER */}
              {isCollapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 rounded-xl bg-[#0B1528]/95 backdrop-blur-xl text-white text-xs font-semibold whitespace-nowrap shadow-xl border border-white/15 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* ================= PRO / MEMBERSHIP PANEL ================= */}
      <div className="p-3 border-t border-white/10">
        {!isCollapsed ? (
          <div className="relative overflow-hidden p-3.5 rounded-[20px] bg-white/[0.04] backdrop-blur-xl border border-white/10 text-white space-y-2.5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-[12px] bg-white/10 border border-white/15 text-white flex items-center justify-center font-bold shadow-xs">
                <Crown size={14} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-xs text-white truncate">Zabbot Pro</p>
                <p className="text-[10px] text-slate-400 font-medium truncate">All Tones & Lore</p>
              </div>
            </div>
            <Link
              href="/pricing"
              className="block text-center w-full py-2 bg-white/15 hover:bg-white/20 text-white font-bold rounded-[12px] text-xs border border-white/20 transition-all backdrop-blur-md shadow-xs active:scale-96"
            >
              Upgrade
            </Link>
          </div>
        ) : (
          <Link
            href="/pricing"
            title="Upgrade to Zabbot Pro"
            className="w-full p-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center transition-all shadow-sm active:scale-95 backdrop-blur-md"
          >
            <Crown size={18} className="text-white" />
          </Link>
        )}
      </div>

      {/* iOS SETTINGS CALLOUT MODAL */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </aside>
  );
}

