"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, ArrowLeft, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-[#0B1528] text-white flex flex-col items-center justify-center p-6 sm:p-8 md:p-12 relative overflow-hidden selection:bg-[#FACC15]/30">
      {/* AMBIENT BACKGROUND GLOWS */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />

      {/* FULL WIDTH CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-bold text-amber-300 shadow-xs mx-auto lg:mx-0">
            <ShieldAlert size={14} />
            <span>404 Error • Path Not Found</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-6xl sm:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-sky-300">
              404
            </h1>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              You've Ventured Off the Map
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
              The destination, lesson, or learning module you are looking for does not exist in our realm or has been relocated. Let Zabbot guide you back on track.
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto py-4 px-7 rounded-2xl bg-[#FACC15] hover:bg-[#eab308] text-[#0A162B] font-extrabold text-sm transition-all flex items-center justify-center gap-2.5 shadow-[0_10px_30px_rgba(250,204,21,0.35)] active:scale-95"
            >
              <Home size={18} />
              <span>Return Home</span>
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto py-4 px-7 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all flex items-center justify-center gap-2.5 border border-white/20 active:scale-95 shadow-lg backdrop-blur-md"
            >
              <ArrowLeft size={18} />
              <span>Go to Dashboard</span>
            </Link>
          </div>
        </motion.div>

        {/* RIGHT MASCOT GRAPHIC */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[480px] mx-auto flex items-center justify-center"
        >
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-square w-full"
          >
            <Image
              src="/mascots/parrot_map.png"
              alt="Zabbot Mascot"
              fill
              className="object-contain drop-shadow-[0_25px_60px_rgba(56,189,248,0.35)]"
              priority
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] bg-sky-500/10 rounded-full blur-3xl -z-10" />
        </motion.div>

      </div>
    </div>
  );
}
