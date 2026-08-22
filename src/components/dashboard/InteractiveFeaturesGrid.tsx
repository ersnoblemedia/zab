"use client";

import React, { useState } from "react";
import {
  Bot,
  Mic,
  Headphones,
  ScrollText,
  Wrench,
  UserPlus,
  Layers,
  Check,
  Zap,
} from "lucide-react";
import InteractiveFeatureCard, {
  FeatureCardData,
} from "./InteractiveFeatureCard";

interface EnhancedFeatureCardData extends FeatureCardData {
  category: string;
  xpReward: string;
}

const FEATURE_CARDS: EnhancedFeatureCardData[] = [
  {
    id: "ore-chat",
    title: "Chat with Ọ̀rẹ́",
    badge: "Smart AI Companion",
    description: "AI-powered bilingual companion for natural conversation and tone practice.",
    icon: <Bot size={19} className="text-sky-600" />,
    imageSrc: "/Ore.png",
    imageAlt: "Ọ̀rẹ́ Robot",
    fallbackImageSrc: "/mascots/Ore.png",
    href: "/ai/ore",
    buttonText: "Start Chatting",
    buttonBgClass: "bg-[#0A162B] hover:bg-[#060D1A] text-white",
    bgClass: "bg-gradient-to-br from-[#60C5F8] via-[#38BDF8] to-[#0EA5E9]",
    textClass: "text-[#0A162B]",
    descriptionClass: "text-[#0A162B]/80 font-medium",
    category: "AI Tools",
    xpReward: "+30 XP",
  },
  {
    id: "para-pronounce",
    title: "Pronounce with Pàrà",
    badge: "Live Pitch Analyzer",
    icon: <Mic size={19} className="text-amber-800" />,
    description: "Interactive tone pitch detection and speech accuracy feedback.",
    imageSrc: "/Para.png",
    imageAlt: "Pàrà Parrot",
    fallbackImageSrc: "/mascots/Para.png",
    href: "/ai/para",
    buttonText: "Practice Tones",
    buttonBgClass: "bg-[#1D4ED8] hover:bg-[#1E40AF] text-white",
    bgClass: "bg-gradient-to-br from-[#FEE04B] via-[#FACC15] to-[#EAB308]",
    textClass: "text-[#0A162B]",
    descriptionClass: "text-[#0A162B]/80 font-medium",
    category: "Speech & Tones",
    xpReward: "+25 XP",
  },
  {
    id: "owe-listen",
    title: "Listen with Òwe",
    badge: "Audio Lore & Tales",
    icon: <Headphones size={19} className="text-rose-600" />,
    description: "Folktales, ancient legends, call-and-response and auditory Yorùbá lore.",
    imageSrc: "/Owe.png",
    imageAlt: "Òwe Owl",
    fallbackImageSrc: "/mascots/Owe.png",
    href: "/ai/owe",
    buttonText: "Listen to Stories",
    buttonBgClass: "bg-[#0A162B] hover:bg-[#060D1A] text-white",
    bgClass: "bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C]",
    textClass: "text-white",
    descriptionClass: "text-white/90 font-medium",
    category: "Stories & Lore",
    xpReward: "+40 XP",
  },
  {
    id: "proverbs-history",
    title: "Òwe & Wisdom Vault",
    badge: "Cultural Gold",
    icon: <ScrollText size={19} className="text-indigo-600" />,
    description: "Decode timeless Yorùbá philosophical proverbs with literal and moral meanings.",
    imageSrc: "/Owe.png",
    imageAlt: "Proverbs Owl",
    fallbackImageSrc: "/mascots/Owe.png",
    href: "/ai/owe#proverbs",
    buttonText: "Explore Proverbs",
    buttonBgClass: "bg-white hover:bg-slate-100 text-[#0A162B]",
    bgClass: "bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#020617]",
    textClass: "text-white",
    descriptionClass: "text-slate-200 font-medium",
    category: "Stories & Lore",
    xpReward: "+35 XP",
  },
  {
    id: "consonant-toolkit",
    title: "Consonant Toolkit",
    badge: "GB / KP Master",
    icon: <Wrench size={19} className="text-amber-900" />,
    description: "Master tricky labiovelar stops like GB, KP and nasalized vowels Ẹ, Ọ, Ṣ.",
    imageSrc: "/Para.png",
    imageAlt: "Consonant Bird",
    fallbackImageSrc: "/mascots/Para.png",
    href: "/ai/para",
    buttonText: "Launch Toolkit",
    buttonBgClass: "bg-[#1D4ED8] hover:bg-[#1E40AF] text-white",
    bgClass: "bg-gradient-to-br from-[#FEF08A] via-[#FDE047] to-[#F59E0B]",
    textClass: "text-[#0A162B]",
    descriptionClass: "text-[#0A162B]/80 font-medium",
    category: "Speech & Tones",
    xpReward: "+20 XP",
  },
  {
    id: "invite-friends",
    title: "Invite Friends & Clan",
    badge: "Win Sacred Relics",
    icon: <UserPlus size={19} className="text-emerald-800" />,
    description: "Invite your family and friends to learn Yorùbá together and earn gem rewards.",
    imageSrc: "/Para.png",
    imageAlt: "Invite Friends",
    fallbackImageSrc: "/mascots/Para.png",
    buttonText: "Copy Referral Link",
    buttonBgClass: "bg-[#064E3B] hover:bg-[#022C22] text-white",
    bgClass: "bg-gradient-to-br from-[#34D399] via-[#10B981] to-[#059669]",
    textClass: "text-[#064E3B]",
    descriptionClass: "text-[#064E3B]/90 font-medium",
    category: "Community",
    xpReward: "+100 XP",
  },
];

export default function InteractiveFeaturesGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isCopied, setIsCopied] = useState(false);

  const categories = ["All", "AI Tools", "Speech & Tones", "Stories & Lore", "Community"];

  const filteredCards = FEATURE_CARDS.filter((c) => {
    if (selectedCategory === "All") return true;
    return c.category === selectedCategory;
  });

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }
  };

  return (
    <div className="space-y-4">
      {/* APPLE FROSTED GLASS HEADER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#0C1A3A]/90 via-[#132754]/90 to-[#1A366F]/90 border border-white/15 p-5 md:p-6 rounded-[28px] shadow-[0_12px_36px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.15)] text-white backdrop-blur-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-11 h-11 rounded-[16px] bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 text-white flex items-center justify-center font-black shadow-[0_4px_16px_rgba(56,189,248,0.35)] border border-white/30 shrink-0">
            <Layers size={20} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
                Interactive Learning Hubs
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-400/20 text-sky-300 border border-sky-400/30 shadow-xs">
                AI Powered
              </span>
            </div>
            <p className="text-xs font-medium text-slate-300 mt-0.5">
              All tools and companions readily accessible across all viewports
            </p>
          </div>
        </div>

        {/* HEADER RIGHT STATUS */}
        <div className="flex items-center gap-2 self-start sm:self-auto relative z-10">
          {isCopied && (
            <span className="inline-flex items-center gap-1 text-[11px] font-black px-3 py-1.5 rounded-full bg-emerald-500 text-white shadow-md animate-bounce">
              <Check size={12} />
              <span>Link Copied!</span>
            </span>
          )}

          <div className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-slate-200 backdrop-blur-md flex items-center gap-1.5 shadow-inner">
            <Zap size={13} className="text-amber-400 fill-amber-400" />
            <span>{filteredCards.length} Hubs Visible</span>
          </div>
        </div>
      </div>

      {/* CATEGORY FILTER PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden text-xs font-bold">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full transition-all shrink-0 active:scale-95 text-xs font-extrabold ${
              selectedCategory === cat
                ? "bg-white text-[#0A2540] shadow-[0_4px_12px_rgba(0,0,0,0.15)] border border-white"
                : "bg-[#182C58] text-white hover:bg-[#203973] border border-white/30 shadow-sm"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* VISIBLY PLACED GRID ACROSS ALL VIEWPORTS (NO HORIZONTAL SCROLL) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCards.map((card) => {
          const cardProps = {
            ...card,
            buttonText: card.id === "invite-friends" && isCopied ? "Link Copied!" : card.buttonText,
            onClick: card.id === "invite-friends" ? handleCopyLink : card.onClick,
          };

          return (
            <div key={card.id} className="w-full">
              <InteractiveFeatureCard {...cardProps} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

