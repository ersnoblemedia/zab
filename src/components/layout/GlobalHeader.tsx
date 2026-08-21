"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Settings,
  User,
  LogOut,
  Zap,
  Compass,
  LogIn,
  Globe,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useLanguage } from "@/i18n/language-context";
import { SettingsModal } from "@/components/settings/SettingsModal";

/* STREAK */
function StreakIndicator({ currentStreak }: { currentStreak: number }) {
  return (
    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-50 text-yellow-700 font-semibold text-[10px] border border-yellow-100">
      <Zap size={12} className="text-amber-500 fill-amber-500" />
      {currentStreak}d
    </div>
  );
}

export default function GlobalHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const sessionRes = useSession();
  const session = sessionRes?.data;
  const status = sessionRes?.status || "unauthenticated";
  const isSignedIn = status === "authenticated";
  const displayName = session?.user?.name || "User";

  // ✅ GLOBAL LANGUAGE
  const { language, setLanguage, t } = useLanguage();

  /* STREAK */
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStreak(isSignedIn ? 5 : 0);
  }, [isSignedIn]);

  /* SCROLL + OUTSIDE CLICK */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /* SIGN OUT */
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
    setIsMenuOpen(false);
  };

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <>
      {/* BACKDROP */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/10 backdrop-blur-sm z-[100]"
          />
        )}
      </AnimatePresence>

      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-[110] transition-all duration-300 border-b bg-texture-black ${
          scrolled
            ? "backdrop-blur-2xl border-yellow-400/30 shadow-2xl py-2.5"
            : "backdrop-blur-md border-white/10 py-3.5"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between">
          {/* LOGO */}
          <Link
            href="/"
            className="relative w-28 md:w-32 h-10 md:h-12 hover:scale-105 transition-all flex items-center z-10"
          >
            <Image
              src="/zabbot-logo_white.svg"
              alt="Zabbot Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>

          {/* ACTIONS */}
          <div className="relative flex items-center gap-2.5 z-10" ref={menuRef}>
            
            {/* 🌍 LANGUAGE TOGGLE */}
            <button
              onClick={() =>
                setLanguage(language === "en" ? "yo" : "en")
              }
              aria-label="Toggle language"
              className="
                flex items-center gap-2 px-3 py-2 rounded-xl
                bg-white/10 backdrop-blur-xl
                border border-white/20
                text-[10px] font-black uppercase tracking-wider
                text-white hover:bg-white/20 transition-all duration-300
              "
            >
              <Globe size={14} className="text-sky-400" />

              <span className="flex items-center gap-1">
                <span className={language === "en" ? "text-sky-400" : "text-slate-400"}>
                  EN
                </span>

                <span className="text-slate-400">/</span>

                <span className={language === "yo" ? "text-sky-400" : "text-slate-400"}>
                  YO
                </span>
              </span>
            </button>

            {/* APP DASHBOARD ENTRY */}
            <Link href="/dashboard">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="
                  px-4 py-2 rounded-xl font-black text-[10px]
                  uppercase tracking-wider flex items-center gap-2
                  text-[#1A366F] bg-[#FACC15] hover:bg-[#eab308]
                  transition-all duration-300 shadow-md active:scale-95
                "
              >
                {t("nav.dashboard")} <Home size={12} />
              </motion.button>
            </Link>

            {/* MENU BUTTON */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative w-10 h-10 rounded-xl flex items-center justify-center border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-all shadow-sm"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div key="close">
                    <X size={20} className="text-white" />
                  </motion.div>
                ) : (
                  <motion.div key="menu">
                    <Menu size={20} className="text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* DROPDOWN MENU WITH BACKDROP FOR HIGH VISIBILITY & CLARITY */}
            <AnimatePresence>
              {isMenuOpen && (
                <>
                  {/* DIMMING BACKDROP OVERLAY */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-md z-[9990]"
                  />

                  {/* HIGH CONTRAST DROPDOWN CARD */}
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.96 }}
                    className="absolute top-full right-0 mt-3 w-[290px] rounded-[28px] bg-[#0B1739] border border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.8)] backdrop-blur-3xl overflow-hidden p-3 z-[9999]"
                  >
                    {/* USER PROFILE SECTION */}
                    <div className="p-3.5 rounded-[20px] bg-white/10 mb-2.5 border border-white/15">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#FACC15]/20 border border-[#FACC15]/40 flex items-center justify-center">
                          <User size={20} className="text-[#FACC15]" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-black text-white text-xs truncate uppercase tracking-tight">
                            {displayName}
                          </p>
                          <p className="text-[10px] font-black text-[#FACC15] uppercase tracking-wider mt-0.5 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Seamless Mode Active
                          </p>
                        </div>
                      </div>
                    </div>

                    <nav className="flex flex-col gap-1">
                      <DropdownLink icon={<Home size={18} />} label={t("nav.home")} href="/" onClick={() => setIsMenuOpen(false)} />
                      <DropdownLink icon={<Globe size={18} />} label="AI Tutor" href="/ai/ore" onClick={() => setIsMenuOpen(false)} />
                      <DropdownLink icon={<Compass size={18} />} label="Curriculum & Sparks" href="/dashboard" onClick={() => setIsMenuOpen(false)} />
                      <DropdownLink icon={<User size={18} />} label="Get A Coach" href="/marketplace" onClick={() => setIsMenuOpen(false)} />

                      <div className="h-px bg-white/15 my-2 mx-2" />

                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsSettingsOpen(true);
                        }}
                        className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-white font-black text-xs hover:bg-white/15 hover:text-[#FACC15] transition-all group text-left"
                      >
                        <span className="text-[#FACC15] group-hover:scale-110 transition-transform">
                          <Settings size={18} />
                        </span>
                        <span>{t("nav.settings")}</span>
                      </button>
                    </nav>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* iOS SETTINGS CALLOUT MODAL */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}

/* DROPDOWN LINK */
function DropdownLink({
  icon,
  label,
  href,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-white font-black text-xs hover:bg-white/15 hover:text-[#FACC15] transition-all group"
    >
      <span className="text-[#FACC15] group-hover:scale-110 transition-transform">
        {icon}
      </span>
      <span className="tracking-tight">{label}</span>
    </Link>
  );
}