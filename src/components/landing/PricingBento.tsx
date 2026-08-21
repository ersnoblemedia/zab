"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Compass,
  Zap,
  Infinity as InfinityIcon,
  Crown,
  Star,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/i18n/language-context";

export default function PricingBento() {
  const [active, setActive] = useState(1);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const tPath = (path: string) => t(path as any);

  const plans = [
    {
      key: "explorer",
      monthlyPrice: "$9.99",
      yearlyPrice: "$7.99",
      monthlyPeriod: "/mo",
      yearlyPeriod: "/mo, billed $95.88/yr",
      icon: Zap,
      featured: false,
      badge: "Starter",
      badgeBg: "bg-[#1A366F]/10 text-[#1A366F]",
      btnText: "Get Started with Explorer",
      desc: "Ideal for casual learners exploring Yorùbá tonemarks and basics.",
    },
    {
      key: "fluentist",
      monthlyPrice: "$11.99",
      yearlyPrice: "$69.99",
      monthlyPeriod: "/mo",
      yearlyPeriod: "/yr (Best Value)",
      icon: Crown,
      featured: true,
      badge: t("pricing.badgeBestValue"),
      badgeBg: "bg-[#FACC15] text-[#1A366F]",
      btnText: "Start Fluentist Plan",
      desc: "Full access to Ọ̀rẹ́ AI Tutor, Pàrà speech analyzer & all cultural journeys.",
    },
    {
      key: "legacy",
      monthlyPrice: "$159.99",
      yearlyPrice: "$159.99",
      monthlyPeriod: "once",
      yearlyPeriod: "lifetime access",
      icon: InfinityIcon,
      featured: false,
      badge: "Lifetime Access",
      badgeBg: "bg-[#0B1739]/10 text-[#0B1739]",
      btnText: "Get Lifetime Legacy",
      desc: "One-time payment for lifetime access, future modules & VIP circle.",
    },
  ];

  const handleSelectPlan = (i: number) => {
    setActive(i);
    setLoadingIndex(i);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 600);
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-[#faf9f5] text-[#1A366F] relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10 space-y-12">

        {/* HEADER & BILLING TOGGLE */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[#1A366F] text-xs font-black uppercase tracking-widest bg-[#FACC15]/20 px-4 py-1.5 rounded-full border border-[#FACC15]/40 shadow-sm">
            <Compass size={14} className="text-[#FACC15]" />
            <span>Flexible Pricing</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-[#1A366F] tracking-tight leading-tight">
            {t("pricing.title")}
          </h2>
          <p className="text-[#5D6D8C] text-sm md:text-base font-medium leading-relaxed">
            {t("pricing.subtitle")}
          </p>

          {/* MONTHLY / YEARLY TOGGLE SWITCH */}
          <div className="pt-2 flex items-center justify-center">
            <div className="bg-[#EBEFE6] p-1.5 rounded-2xl border border-slate-200 inline-flex items-center gap-1 shadow-inner relative">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative z-10 px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 ${
                  billingCycle === "monthly"
                    ? "bg-white text-[#1A366F] shadow-md"
                    : "text-slate-600 hover:text-[#1A366F]"
                }`}
              >
                Monthly Billing
              </button>

              <button
                onClick={() => setBillingCycle("yearly")}
                className={`relative z-10 px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center gap-1.5 ${
                  billingCycle === "yearly"
                    ? "bg-[#1A366F] text-white shadow-md"
                    : "text-slate-600 hover:text-[#1A366F]"
                }`}
              >
                <span>Annual Billing</span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#FACC15] text-[#1A366F]">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* PRICING GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-2">
          {plans.map((plan, i) => {
            const isActive = active === i;
            const price = billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
            const period = billingCycle === "yearly" ? plan.yearlyPeriod : plan.monthlyPeriod;
            const isLoading = loadingIndex === i;

            return (
              <motion.div
                key={i}
                onClick={() => setActive(i)}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="cursor-pointer h-full flex flex-col"
              >
                <div
                  className={`relative flex-1 rounded-[2.5rem] p-6 sm:p-8 transition-all duration-300 border-2 flex flex-col justify-between ${
                    isActive
                      ? "bg-gradient-to-b from-[#1A366F] via-[#132A58] to-[#0D1C3A] text-white border-[#FACC15] shadow-[0_20px_50px_rgba(250,204,21,0.25)] ring-4 ring-[#FACC15]/20 z-20"
                      : "bg-white border-[#D9E1EE] text-[#1A366F] hover:border-[#FACC15]/60 shadow-lg hover:shadow-xl"
                  }`}
                >
                  {/* FLOATING TOP BADGE */}
                  <div className="absolute -top-3.5 left-6 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] px-3.5 py-1 rounded-full shadow-md z-30 font-mono">
                    <span className={`px-2.5 py-0.5 rounded-full ${plan.badgeBg}`}>
                      {plan.badge}
                    </span>
                  </div>

                  <div>
                    {/* ICON & TITLE */}
                    <div className="flex items-center justify-between mb-4 pt-2">
                      <div
                        className={`w-12 h-12 flex items-center justify-center rounded-2xl shadow-sm ${
                          isActive
                            ? "bg-[#FACC15] text-[#1A366F]"
                            : "bg-[#F7F1E6] text-[#1A366F]"
                        }`}
                      >
                        <plan.icon size={22} />
                      </div>
                      {plan.featured && (
                        <div className="flex items-center gap-1.5 text-[#FACC15] text-xs font-black">
                          <Star size={13} className="fill-[#FACC15]" />
                          <span>Recommended</span>
                        </div>
                      )}
                    </div>

                    <h3
                      className={`font-black text-2xl tracking-tight mb-1 ${
                        isActive ? "text-white" : "text-[#1A366F]"
                      }`}
                    >
                      {tPath(`pricing.plans.${plan.key}.name`)}
                    </h3>

                    <p
                      className={`text-xs font-medium mb-6 leading-relaxed ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {plan.desc}
                    </p>

                    {/* PRICE DISPLAY */}
                    <div className="mb-6 pb-6 border-b border-slate-200/20">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`text-4xl lg:text-5xl font-black tracking-tight ${
                            isActive ? "text-[#FACC15]" : "text-[#1A366F]"
                          }`}
                        >
                          {price}
                        </span>
                        <span
                          className={`text-xs font-bold tracking-wider ${
                            isActive ? "text-slate-300" : "text-[#5D6D8C]"
                          }`}
                        >
                          {period}
                        </span>
                      </div>
                    </div>

                    {/* FEATURES LIST */}
                    <ul className="space-y-3.5 mb-8">
                      {tPath(`pricing.plans.${plan.key}.features`)
                        .split("|")
                        .map((f: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div
                              className={`rounded-full p-1 shrink-0 mt-0.5 ${
                                isActive
                                  ? "bg-[#FACC15]/20 text-[#FACC15]"
                                  : "bg-[#1A366F]/10 text-[#1A366F]"
                              }`}
                            >
                              <Check size={13} />
                            </div>
                            <span
                              className={`text-xs sm:text-sm font-semibold leading-tight ${
                                isActive ? "text-slate-200" : "text-[#5D6D8C]"
                              }`}
                            >
                              {f}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  {/* DIRECT IN-CARD ACTION BUTTON */}
                  <div className="pt-2 mt-auto">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlan(i);
                      }}
                      className={`w-full py-4 px-5 rounded-2xl font-black text-sm tracking-tight flex items-center justify-center gap-2 transition-all duration-200 shadow-md active:scale-95 ${
                        isActive
                          ? "bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] shadow-[#FACC15]/30"
                          : "bg-[#1A366F] hover:bg-[#0F2042] text-white"
                      }`}
                    >
                      <span>{isLoading ? "Loading..." : plan.btnText}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GUARANTEE & TRUST FOOTER BAR */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center text-xs font-bold text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-500 shrink-0" />
            <span>14-Day Money-Back Guarantee</span>
          </div>
          <span className="hidden sm:inline text-slate-300">•</span>
          <div className="flex items-center gap-2">
            <Crown size={18} className="text-[#d97706] shrink-0" />
            <span>Instant AI Access to Ọ̀rẹ́ & Pàrà</span>
          </div>
          <span className="hidden sm:inline text-slate-300">•</span>
          <div>Cancel or upgrade anytime</div>
        </div>

      </div>
    </section>
  );
}
