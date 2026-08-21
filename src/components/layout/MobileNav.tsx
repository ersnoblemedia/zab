"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Settings } from "lucide-react";
import { SettingsModal } from "@/components/settings/SettingsModal";

export default function MobileNav() {
  const pathname = usePathname();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Dashboard", href: "/dashboard", icon: Compass },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <>
      {/* iOS FLUSH BOTTOM TAB BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-[120] md:hidden w-full bg-white/95 backdrop-blur-2xl border-t border-slate-200/80 shadow-sm">
        {/* iOS TOP HAIRLINE REFLECTION HIGHLIGHT */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-slate-200/50 pointer-events-none" />

        <div className="w-full px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-around max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.label === "Settings") {
              return (
                <button
                  key={item.label}
                  onClick={() => setIsSettingsOpen(true)}
                  className="relative flex flex-col items-center justify-center gap-1 py-1 px-5 group active:scale-95 transition-all duration-200 flex-1"
                >
                  <div
                    className={`relative p-2 rounded-2xl transition-all duration-300 flex items-center justify-center ${
                      isActive || isSettingsOpen
                        ? "bg-[#0B1739] text-[#FACC15] font-black scale-105 shadow-sm"
                        : "text-slate-800 bg-slate-100 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon size={20} strokeWidth={isActive || isSettingsOpen ? 2.5 : 2.2} />
                  </div>

                  <span
                    className={`text-[11px] tracking-wide transition-colors ${
                      isActive || isSettingsOpen ? "text-black font-black" : "text-black font-extrabold opacity-80"
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* iOS ACTIVE INDICATOR DOT */}
                  {(isActive || isSettingsOpen) && (
                    <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-[#0B1739]" />
                  )}
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center gap-1 py-1 px-5 group active:scale-95 transition-all duration-200 flex-1"
              >
                <div
                  className={`relative p-2 rounded-2xl transition-all duration-300 flex items-center justify-center ${
                    isActive
                      ? "bg-[#0B1739] text-[#FACC15] font-black scale-105 shadow-sm"
                      : "text-slate-800 bg-slate-100 group-hover:bg-slate-200"
                  }`}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2.2} />
                </div>

                <span
                  className={`text-[11px] tracking-wide transition-colors ${
                    isActive ? "text-black font-black" : "text-black font-extrabold opacity-80"
                  }`}
                >
                  {item.label}
                </span>

                {/* iOS ACTIVE INDICATOR DOT */}
                {isActive && (
                  <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-[#0B1739]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* iOS SETTINGS CALLOUT MODAL */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}

