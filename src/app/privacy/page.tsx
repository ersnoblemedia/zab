"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-texture-black text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-8 bg-white/5 border border-white/15 p-8 md:p-12 rounded-3xl backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#6CCEEA]/20 text-[#6CCEEA] border border-[#6CCEEA]/30">
              <Lock size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Privacy Policy</h1>
              <p className="text-xs text-slate-300">Zabbot® Data Protection & Privacy Commitment</p>
            </div>
          </div>
          <Link
            href="/"
            className="py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all flex items-center gap-2 border border-white/15 active:scale-95"
          >
            <ArrowLeft size={14} />
            <span>Home</span>
          </Link>
        </div>

        <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-medium">
          <section className="space-y-2">
            <h2 className="text-base font-black text-white">1. Information We Collect</h2>
            <p>
              We collect user account information (email, profile name) and learning progress data (streaks, practice history, tone mark scores) solely to personalize your Yorùbá learning experience.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-white">2. Speech & Voice Data</h2>
            <p>
              Pronunciation audio recorded during Pàrà or Ọ̀rẹ́ practice sessions is processed temporarily for pitch contour and tone mark analysis and is never sold to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-white">3. Data Security</h2>
            <p>
              Your data is encrypted in transit and stored securely following industry best practices.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
