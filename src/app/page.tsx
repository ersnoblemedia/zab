"use client";

import React from "react";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import ComparisonSection from "@/components/landing/ComparisonSection";
import DashboardPeek from "@/components/landing/DashboardPeek";
import TeamSection from "@/components/landing/TeamSection";
import PricingBento from "@/components/landing/PricingBento";
import FooterCTA from "@/components/landing/FooterCTA";

export default function LandingPage() {
  return (
    <main className="relative selection:bg-[#FACC15]/30 overflow-x-hidden pt-16 bg-[#faf9f5] text-foreground min-h-screen flex flex-col justify-between">
      
      {/* 🌌 GLOBAL AMBIENT BLOBS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-sky-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/3 right-10 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px]" />
      </div>

      {/* 📱 APP-LIKE FLOW */}
      <div className="relative z-10 flex flex-col space-y-12 pb-12">

        {/* 1. HERO */}
        <HeroSection />

        {/* 2. DIFFERENTIATION & COMPARISON */}
        <section id="comparison" className="px-4">
          <ComparisonSection />
        </section>

        {/* 3. PRODUCT IMMERSION & PEEK */}
        <section id="demo" className="px-4">
          <DashboardPeek />
        </section>

        {/* 4. AI COMPANIONS & FEATURES */}
        <section id="features" className="px-4">
          <FeaturesGrid />
        </section>

        {/* 5. PRICING */}
        <section id="pricing" className="px-4">
          <PricingBento />
        </section>

        {/* 6. TEAM & TRUST */}
        <section id="team" className="px-4">
          <TeamSection />
        </section>

      </div>

      {/* 7. FINAL CTA & FOOTER (Flushed to bottom) */}
      <div className="relative z-10 w-full mt-auto">
        <FooterCTA />
      </div>
    </main>
  );
}
