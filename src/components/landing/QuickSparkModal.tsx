"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Crown, Check } from "lucide-react";
import Link from "next/link";

interface QuickSparkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickSparkModal({ isOpen, onClose }: QuickSparkModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-[#1A366F] border border-[#FACC15]/30 rounded-[32px] p-6 md:p-8 text-white shadow-2xl space-y-6"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-[#1A366F] flex items-center justify-center font-black shadow-lg">
              <Crown size={24} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FACC15]">
                Interactive Practice Spark
              </span>
              <h3 className="text-xl font-black text-white tracking-tight">
                Quick Yorùbá Session
              </h3>
            </div>
          </div>

          <div className="space-y-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between">
              <p className="font-bold text-sm text-white">Phrase: &quot;Ẹ ǹ lẹ́ o&quot;</p>
              <span className="text-[10px] font-mono bg-[#FACC15]/20 text-yellow-200 border border-[#FACC15]/40 px-2 py-0.5 rounded-full">
                Greeting
              </span>
            </div>
            <p className="text-xs text-[#FACC15] font-bold">Meaning: &quot;Hello / Greetings to you&quot;</p>
            <p className="text-[11px] text-slate-300 font-mono italic">Phonetic: /Eh-n-leh-oh/</p>
          </div>

          <div className="space-y-3">
            <Link
              href="/dashboard"
              onClick={onClose}
              className="w-full py-4 bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] font-black rounded-2xl text-sm flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(250,204,21,0.3)] active:scale-95 transition-all"
            >
              <Play size={18} className="fill-current" />
              <span>Launch Interactive Practice</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
