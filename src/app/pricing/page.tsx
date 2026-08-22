"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Zap,
  Crown,
  Star,
  X,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Lock,
  ChevronDown,
  HelpCircle,
  Award,
  Users,
  Clock,
  Volume2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMilestoneToast } from "@/context/MilestoneToastContext";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const milestoneToast = useMilestoneToast();

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    setIsCheckoutOpen(true);
    setCheckoutSuccess(false);
  };

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutSuccess(true);
    if (milestoneToast?.triggerLevelUpToast) {
      milestoneToast.triggerLevelUpToast(99, "Ọ̀jọ̀gbọ́n Pro Scholar");
    }
    setTimeout(() => {
      setIsCheckoutOpen(false);
      setCheckoutSuccess(false);
    }, 2500);
  };

  const plans = [
    {
      id: "free",
      name: "Àkọ́kọ́",
      subtitle: "Free Explorer",
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: "Start building your Yorùbá foundations with daily bite-sized sparks.",
      badge: "Free Forever",
      isPopular: false,
      cta: "Current Free Tier",
      ctaDisabled: true,
      features: [
        "3 Daily Yorùbá Sparks per day",
        "Basic Tonal Ear Training drills",
        "Community Leaderboard access",
        "Web & Mobile responsive practice",
      ],
    },
    {
      id: "pro",
      name: "Agbéyẹ̀wò",
      subtitle: "Pro Scholar",
      monthlyPrice: 12,
      yearlyPrice: 8.5,
      description: "Fast-track fluency with unlimited AI conversations and real-time pitch feedback.",
      badge: "Most Popular",
      isPopular: true,
      cta: "Upgrade to Pro Scholar",
      ctaDisabled: false,
      features: [
        "Unlimited Daily Sparks & Journeys",
        "24/7 Voice & Chat with Ọ̀rẹ́ AI Tutor",
        "Realtime Pàrà Pitch Waveform tone scoring",
        "Full Òwe Proverbs & Cultural Audio Lore",
        "Offline audio pronunciation downloads",
        "+50% Bonus XP Multiplier on all drills",
      ],
    },
    {
      id: "master",
      name: "Ọ̀jọ̀gbọ́n",
      subtitle: "Heritage & Master",
      monthlyPrice: 29,
      yearlyPrice: 22,
      description: "Full cultural immersion with live native speaker coaching credits.",
      badge: "Elite Mastery",
      isPopular: false,
      cta: "Get Master Access",
      ctaDisabled: false,
      features: [
        "Everything in Pro Scholar",
        "2 Monthly 1-on-1 Native Speaker coaching passes",
        "Official Certified Yorùbá Fluency Certificate",
        "Family Sharing (Up to 5 learner profiles)",
        "Direct linguistic mentor review on audio submissions",
        "Exclusive Cultural Webinars with Nigerian Elders",
      ],
    },
  ];

  const faqs = [
    {
      q: "Can I learn Yorùbá as a complete beginner with zero background?",
      a: "Absolutely! Zabbot's curriculum starts with intuitive everyday greetings and the foundational Dò-Re-Mi tone system so you never feel lost.",
    },
    {
      q: "How does the AI tone pitch detection work?",
      a: "Our proprietary Pàrà AI compares your speech pitch contours in realtime against native acoustic benchmarks to distinguish between low, mid, and high tones.",
    },
    {
      q: "Can I cancel or switch my plan at any time?",
      a: "Yes! You can upgrade, downgrade, or cancel anytime from your settings. You will retain access until the end of your billing cycle.",
    },
    {
      q: "Are the native speaker coaches verified?",
      a: "All mentors in our coaching network are certified Nigerian linguists, educators, and cultural historians vetted for instructional excellence.",
    },
  ];

  return (
    <div className="min-h-screen bg-texture-black text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* TOP BAR / BACK NAVIGATION */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/dashboard"
            className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center gap-2 text-xs font-black transition-all active:scale-95"
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
            <ShieldCheck size={16} className="text-[#FACC15]" />
            <span>30-Day Money-Back Guarantee</span>
          </div>
        </div>

        {/* HERO TITLE */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="px-4 py-1.5 rounded-full bg-[#FACC15]/20 text-[#FACC15] text-xs font-black uppercase tracking-wider border border-[#FACC15]/40 inline-flex items-center gap-1.5">
            <Crown size={14} />
            Membership & Pricing
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Invest in Your Yorùbá Fluency & Cultural Roots
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Choose the membership tier that suits your learning cadence. From daily self-paced sparks to 1-on-1 native coaching.
          </p>

          {/* BILLING TOGGLE */}
          <div className="inline-flex items-center bg-slate-900 border border-white/20 rounded-full p-1 mt-6">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 rounded-full text-xs font-black flex items-center gap-1.5 transition-all ${
                billingCycle === "yearly"
                  ? "bg-[#FACC15] text-[#0A162B] shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black uppercase">
                Save 30%
              </span>
            </button>
          </div>
        </div>

        {/* PRICING CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {plans.map((plan) => {
            const price = billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? "bg-gradient-to-b from-[#1E3A8A] via-[#0F1E3D] to-[#0A162B] border-2 border-[#FACC15] shadow-[0_15px_40px_rgba(250,204,21,0.2)]"
                    : "bg-slate-900/90 border border-white/15 shadow-xl hover:border-white/30"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-[11px] uppercase tracking-wider px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <Star size={12} className="fill-slate-950 text-slate-950" />
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black text-white">{plan.name}</h3>
                      <div className="text-xs font-bold text-slate-400">{plan.subtitle}</div>
                    </div>
                    {!plan.isPopular && (
                      <span className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-[10px] font-black uppercase tracking-wider">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="my-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white">${price}</span>
                      <span className="text-xs text-slate-400 font-bold">/ month</span>
                    </div>
                    {billingCycle === "yearly" && price > 0 && (
                      <div className="text-[11px] text-emerald-400 font-bold mt-1">
                        Billed annually (${(price * 12).toFixed(0)}/yr)
                      </div>
                    )}
                  </div>

                  {/* FEATURES LIST */}
                  <div className="space-y-3 mb-8">
                    <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                      What&apos;s Included:
                    </div>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={11} strokeWidth={3} />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={plan.ctaDisabled}
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3.5 px-4 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-lg flex items-center justify-center gap-2 ${
                    plan.ctaDisabled
                      ? "bg-white/10 text-slate-400 cursor-default"
                      : plan.isPopular
                      ? "bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 shadow-[0_8px_20px_rgba(250,204,21,0.3)]"
                      : "bg-white text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  <Zap size={14} className={plan.isPopular ? "fill-current" : ""} />
                  <span>{plan.cta}</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ SECTION */}
        <div className="pt-12 border-t border-white/10 max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-white">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-400">Everything you need to know about Zabbot memberships and learning plans.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  key={index}
                  className="rounded-2xl bg-slate-900 border border-white/10 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs font-black text-white gap-4"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-3"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-slate-900 border border-white/20 p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Crown size={20} className="text-amber-400" />
                  <h3 className="text-lg font-black text-white">Upgrade Subscription</h3>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Close dialog"
                >
                  <X size={18} />
                </button>
              </div>

              {checkoutSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <h4 className="text-xl font-black text-white">Welcome to Agbéyẹ̀wò Pro!</h4>
                  <p className="text-xs text-slate-300">
                    Your account has been upgraded. +500 Welcome XP unlocked!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSimulatePayment} className="space-y-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-black text-white">Agbéyẹ̀wò Pro Scholar</div>
                      <div className="text-[11px] text-slate-400">
                        {billingCycle === "yearly" ? "$8.50/mo (Billed $102/yr)" : "$12.00/mo"}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black">
                      30-Day Guarantee
                    </span>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      required
                      defaultValue="Yorùbá Learner"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Card Number</label>
                    <div className="relative">
                      <CreditCard size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        defaultValue="•••• •••• •••• 4242"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white font-mono focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">Expiry</label>
                      <input
                        type="text"
                        defaultValue="12/28"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">CVC</label>
                      <input
                        type="text"
                        defaultValue="888"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/15 text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                    <Lock size={12} className="text-emerald-400" />
                    <span>256-Bit SSL Encrypted & Secure Checkout</span>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setIsCheckoutOpen(false)}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#FACC15] text-[#0A162B] font-black shadow-lg hover:brightness-105 active:scale-95 transition-all"
                    >
                      Activate Membership
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
