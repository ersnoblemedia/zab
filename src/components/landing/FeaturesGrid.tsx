"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BotMessageSquare,
  Mic,
  BookOpenText,
  UsersRound,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/language-context";

type FeatureTagKey = "chat" | "speak" | "stories" | "connect";

type Feature = {
  icon: React.ElementType;
  title: string;
  tagKey: FeatureTagKey;
  mascot: string;
  gradient: string;
  delay: number;
};

const features: Feature[] = [
  {
    icon: BotMessageSquare,
    title: "Ọ̀rẹ́ AI Tutor",
    tagKey: "chat",
    mascot: "/mascots/Ore.png",
    gradient: "from-[#0F2042] via-[#162B6E] to-[#1E3A8A]",
    delay: 0.1,
  },
  {
    icon: Mic,
    title: "Pàrà Speech Guide",
    tagKey: "speak",
    mascot: "/mascots/Para.png",
    gradient: "from-[#033658] via-[#0284C7] to-[#0369A1]",
    delay: 0.2,
  },
  {
    icon: BookOpenText,
    title: "Òwe Cultural Lore",
    tagKey: "stories",
    mascot: "/mascots/Owe.png",
    gradient: "from-[#884617] via-[#FACC15] to-[#D97706]",
    delay: 0.3,
  },
  {
    icon: UsersRound,
    title: "Heritage Circle",
    tagKey: "connect",
    mascot: "/zabbot-community.png",
    gradient: "from-[#311B92] via-[#4C1D95] to-[#6D28D9]",
    delay: 0.4,
  },
];

export default function FeaturesGrid() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-[#faf9f5] text-[#1A366F]">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* HEADER */}
        <div className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#1A366F] text-xs font-black uppercase tracking-widest bg-[#FACC15]/20 px-3.5 py-1.5 rounded-full border border-[#FACC15]/40 shadow-sm">
            <Compass size={14} className="text-[#FACC15]" />
            {t("features.experience")}
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-[#1A366F] leading-tight max-w-2xl mx-auto">
            {t("features.title")}
          </h2>
        </div>

        {/* BENTO CONTAINER */}
        <div className="relative rounded-[36px] border border-[#D9E1EE] bg-white/90 backdrop-blur-xl px-4 md:px-8 py-8 md:py-12 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.tagKey} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  tagKey,
  mascot,
  gradient,
  delay,
}: Feature) {
  const router = useRouter();
  const { t } = useLanguage();

  const tagTranslationKey = `features.tags.${tagKey}` as const;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={() => router.push("/dashboard")}
      onKeyDown={(e) => {
        if (e.key === "Enter") router.push("/dashboard");
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer focus:outline-none"
    >
      <div
        className={`relative h-[360px] rounded-[30px] overflow-hidden bg-gradient-to-b ${gradient} p-6 flex flex-col justify-between border border-white/20 shadow-xl`}
      >
        {/* GLOW ACCENTS */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />

        {/* TOP */}
        <div className="flex justify-between items-start z-10">
          <div className="bg-white/15 backdrop-blur-md p-3 rounded-2xl text-white border border-white/20 shadow-md">
            <Icon size={22} />
          </div>

          <span className="text-[10px] text-amber-200 font-black uppercase tracking-widest bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
            {t(tagTranslationKey)}
          </span>
        </div>

        {/* MASCOT */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          className="relative w-full h-[150px] my-2"
        >
          <Image
            src={mascot}
            alt={`${title} mascot`}
            fill
            className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

        {/* BOTTOM */}
        <div className="z-10 space-y-3">
          <h3 className="text-xl font-black text-white tracking-tight">
            {title}
          </h3>

          <div className="w-full flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-[#1A366F] bg-[#FACC15] hover:bg-[#eab308] rounded-xl px-4 py-3 transition-all duration-300 shadow-md active:scale-95">
            <span>{t("features.open")}</span>
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
