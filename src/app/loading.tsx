"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[99999] bg-[#0B1528]/90 backdrop-blur-2xl flex flex-col items-center justify-center p-6">
      {/* AMBIENT GLOW */}
      <div className="absolute w-72 h-72 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 flex flex-col items-center space-y-6"
      >
        {/* ICON CONTAINER WITH PULSE */}
        <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#14224A] to-[#1B2F63] border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex items-center justify-center p-4">
          <motion.div
            animate={{ scale: [1, 1.08, 1], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-14 h-14 relative flex items-center justify-center"
          >
            <Image
              src="/zabbot-icon.svg"
              alt="Zabbot Loading Icon"
              width={56}
              height={56}
              className="object-contain drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]"
              priority
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* LOADING TEXT & SPINNER */}
        <div className="flex flex-col items-center space-y-2 text-center">
          <h3 className="text-lg font-black tracking-tight text-white">
            Loading Zabbot Realm...
          </h3>
          <p className="text-xs text-slate-300 font-medium">
            Preparing your language & culture experience
          </p>
          <div className="w-32 h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/10 mt-2">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

