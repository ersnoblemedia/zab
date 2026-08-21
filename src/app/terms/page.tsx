"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-texture-black text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-8 bg-white/5 border border-white/15 p-8 md:p-12 rounded-3xl backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Terms of Service</h1>
              <p className="text-xs text-slate-300">Zabbot® Yorùbá Learning Platform</p>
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
            <h2 className="text-base font-black text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Zabbot®, you agree to be bound by these Terms of Service. Zabbot® is designed to facilitate language learning, cultural appreciation, and AI-driven conversational practice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-white">2. Cultural Integrity & Respect</h2>
            <p>
              Zabbot® celebrates Yorùbá heritage, folklore, tone marks, and traditional wisdom. Users agree to engage respectfully with AI tutors, community members, and cultural coaches.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-black text-white">3. Accounts & Security</h2>
            <p>
              You are responsible for maintaining the confidentiality of your credentials and account activities.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
