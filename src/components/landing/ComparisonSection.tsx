"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, AlertCircle, Crown, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";

export default function ComparisonSection() {
  // ✅ I18N
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 relative bg-[#faf9f5] text-[#1A366F] overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">

        {/* SECTION HEADER */}
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FACC15]/20 text-[#1A366F] text-xs font-black uppercase tracking-widest border border-[#FACC15]/40 shadow-sm">
            <ShieldCheck size={14} className="text-[#FACC15]" />
            <span>Why Zabbot Wins</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-[#1A366F] tracking-tight">
            {t("comparison.title")}
          </h2>
          <p className="text-[#5D6D8C] max-w-2xl mx-auto text-sm md:text-base font-medium">
            {t("comparison.subtitle")}
          </p>
        </div>

        {/* BENTO COMPARISON CARD */}
        <div className="relative rounded-[36px] overflow-hidden border border-[#D9E1EE] shadow-xl bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

            {/* THE PROBLEM: GENERIC APPS */}
            <div className="p-8 md:p-12 space-y-8 bg-[#FFF8F8] border-b md:border-b-0 md:border-r border-[#FED7D7]">
              <div className="flex items-center gap-2.5 text-rose-600 font-black uppercase tracking-widest text-xs">
                <XCircle size={18} /> {t("comparison.genericApps")}
              </div>

              <ul className="space-y-5">
                {[
                  t("comparison.generic.1"),
                  t("comparison.generic.2"),
                  t("comparison.generic.3"),
                  t("comparison.generic.4"),
                ].map((item, i) => (
                  <li key={i} className="flex gap-3.5 text-[#5D6D8C] text-sm md:text-base font-medium">
                    <AlertCircle size={20} className="shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* THE SOLUTION: ZABBOT CULTURAL ENGINE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative bg-gradient-to-br from-[#1A366F] via-[#22448a] to-[#0f2042] p-8 md:p-12 space-y-8 shadow-2xl text-white"
            >
              <div className="flex items-center gap-2.5 text-[#FACC15] font-black uppercase tracking-widest text-xs">
                <Crown size={18} className="text-[#FACC15]" /> {t("comparison.zabbotApproach")}
              </div>

              <ul className="space-y-5">
                {[
                  t("comparison.zabbot.1"),
                  t("comparison.zabbot.2"),
                  t("comparison.zabbot.3"),
                  t("comparison.zabbot.4"),
                ].map((item, i) => (
                  <li key={i} className="flex gap-3.5 text-white font-semibold text-sm md:text-base">
                    <CheckCircle2 size={20} className="shrink-0 text-[#6CCEEA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>

        {/* FLOATING FOOTER STAT */}
        <div className="mt-10 flex justify-center">
          <div className="py-3.5 px-6 rounded-full bg-white border border-[#D9E1EE] shadow-md">
            <p className="text-xs md:text-sm text-[#1A366F] font-bold flex items-center gap-3 text-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15] animate-pulse" />
              {t("comparison.footer")}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
