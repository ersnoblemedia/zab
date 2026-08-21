"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Volume2,
  BookOpen,
  Headphones,
  Sliders,
  HelpCircle,
  Zap,
  Crown,
  ChevronRight,
  Flame,
  Award,
  CheckCircle2,
  X,
  Compass,
  Wand2,
  Mic,
  HeartHandshake,
  Radio,
} from "lucide-react";
import AiPlayfulLightBackground from "@/components/dashboard/AiPlayfulLightBackground";
import OweGamifiedVisualBar from "@/components/owe/OweGamifiedVisualBar";
import OweSoundscapeBar from "@/components/owe/OweSoundscapeBar";
import OweStoryVault from "@/components/owe/OweStoryVault";
import OweProverbExplorer from "@/components/owe/OweProverbExplorer";
import OweEarGym from "@/components/owe/OweEarGym";
import OweAiStoryteller from "@/components/owe/OweAiStoryteller";
import OweAudioStudio from "@/components/owe/OweAudioStudio";
import { OweStory } from "@/types/owe";

export default function ListenWithOwePage() {
  const [activeTab, setActiveTab] = useState<"stories" | "proverbs" | "gym" | "ai_story" | "studio">("stories");
  const [customStories, setCustomStories] = useState<OweStory[]>([]);
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  const handleStoryCreated = (story: OweStory) => {
    setCustomStories((prev) => [story, ...prev]);
    setActiveTab("stories");
  };

  const tutorialSteps = [
    {
      title: "Welcome to Listen with Òwe",
      desc: "Zabbot's listening and cultural immersion hub! Develop your ear for natural Yorùbá through folktales, proverbs, and tonal rhythms.",
    },
    {
      title: "Story-Based Folktales (Àlọ́ Ìtàn)",
      desc: "Listen to interactive stories with line-by-line synchronized highlighting, call-and-response choruses, and comprehension checks.",
    },
    {
      title: "Proverb & Wisdom Vault",
      desc: "Understand deep cultural philosophy, why elders speak in metaphor, and Do-Re-Mi tonal melodic pitch contours.",
    },
    {
      title: "Interactive Ear Gym",
      desc: "Train your ears to distinguish High, Mid, and Low pitch (e.g. Ọkọ vs Ọkọ̀ vs Ọkọ́) and earn XP streaks.",
    },
    {
      title: "Atmosphere Soundscapes",
      desc: "Toggle authentic village hearth crickets, talking drums, or kalimba lullabies for total cultural immersion.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#FAF8F2] text-slate-900 selection:bg-amber-300/50 selection:text-slate-950 overflow-x-hidden font-sans pb-24 pt-28 sm:pt-32 md:pt-36">
      {/* PLAYFUL LIGHT ATMOSPHERE BACKGROUND */}
      <AiPlayfulLightBackground />

      {/* TOP NAVIGATION SUB-HEADER BAR (WITH AMPLE TOP CLEARANCE FROM FIXED GLOBAL HEADER) */}
      <header className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="bg-white/95 backdrop-blur-xl border-2 border-amber-200/80 rounded-2xl md:rounded-3xl p-3.5 sm:px-6 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 sm:px-3 sm:py-2 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-950 font-black transition-colors border border-amber-300 flex items-center gap-1.5 text-xs shadow-sm group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform text-amber-800" />
              <span>Dashboard</span>
            </Link>

            <div className="h-5 w-px bg-amber-200" />

            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 text-slate-950 flex items-center justify-center font-black text-base shadow-md border-2 border-amber-300">
                <Headphones size={20} className="text-slate-950" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                  <span>Listen with Òwe</span>
                  <span className="text-[10px] text-amber-950 font-black bg-amber-200/80 px-2.5 py-0.5 rounded-full border border-amber-400 shadow-sm">
                    Cultural Immersion
                  </span>
                </h1>
                <p className="text-[10px] sm:text-xs text-amber-800 font-medium hidden sm:block">
                  Story-Based Folktales, Wisdom & Auditory Ear Training
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                setTutorialStep(0);
                setShowTutorial(true);
              }}
              className="p-2 sm:px-3 sm:py-2 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-300 text-xs font-black transition-all flex items-center gap-1.5 shadow-sm"
            >
              <HelpCircle size={15} className="text-sky-600" />
              <span className="hidden sm:inline">Guided Tour</span>
            </button>

            <Link
              href="/dashboard"
              className="px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider hover:from-yellow-300 hover:to-amber-400 transition-all shadow-md border border-amber-400"
            >
              Zabbot Hub
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* HERO BANNER - VIBRANT DUAL CONTRASTING CARDS */}
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/40 to-yellow-50/60 border-2 border-amber-300/90 p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* DECORATIVE BACKGROUND ACCENTS */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-amber-200/40 to-yellow-300/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-60 h-60 bg-gradient-to-tr from-sky-200/30 to-emerald-200/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-amber-300/80 px-3 py-1 rounded-full border border-amber-400 shadow-sm flex items-center gap-1.5">
                <Radio size={12} className="text-amber-800" />
                Auditory Mastery & Cultural Wisdom
              </span>
              <span className="text-xs text-amber-900 font-bold bg-white/80 px-2.5 py-0.5 rounded-full border border-amber-200">
                Àlọ́ • Òwe • Ohùn Èdè
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              Develop Your Ear for the Soul & Cadence of Yorùbá
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Absorb wisdom, cadence, and rhythm through memorable folktales, proverbs, family dialogue, and Do-Re-Mi tonal melodies. Learning feels like storytime—irresistible for children, youth, and families!
            </p>

            {/* QUICK STATS CHIPS */}
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <div className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 shadow-sm text-xs font-black text-amber-900 flex items-center gap-1.5">
                <BookOpen size={13} className="text-amber-600" />
                <span>6+ Interactive Folktales</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 shadow-sm text-xs font-black text-emerald-900 flex items-center gap-1.5">
                <Award size={13} className="text-emerald-600" />
                <span>Do-Re-Mi Tonal Pitch Training</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-white border border-sky-300 shadow-sm text-xs font-black text-sky-900 flex items-center gap-1.5">
                <Zap size={13} className="text-sky-600" />
                <span>+250 XP to Earn</span>
              </div>
            </div>
          </div>

          {/* RIGHT AUDIENCE SHOWCASE PILLARS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 shrink-0 relative z-10">
            <div className="p-3.5 rounded-2xl bg-amber-100/90 border-2 border-amber-300 hover:border-amber-400 transition-all flex items-center gap-3 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 to-yellow-400 text-amber-950 flex items-center justify-center font-black shadow-sm border border-amber-300 shrink-0">
                <BookOpen size={20} className="text-amber-950" />
              </div>
              <div className="text-xs">
                <div className="font-black text-amber-950 text-sm">For Kids & Youth</div>
                <div className="text-amber-800 font-semibold text-[11px]">Bedtime folktales & rhymes</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-indigo-100/90 border-2 border-indigo-300 hover:border-indigo-400 transition-all flex items-center gap-3 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-300 to-purple-400 text-indigo-950 flex items-center justify-center font-black shadow-sm border border-indigo-300 shrink-0">
                <Crown size={20} className="text-indigo-950" />
              </div>
              <div className="text-xs">
                <div className="font-black text-indigo-950 text-sm">Heritage Diaspora</div>
                <div className="text-indigo-800 font-semibold text-[11px]">Ancestral pride & rhythm</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-teal-100/90 border-2 border-teal-300 hover:border-teal-400 transition-all flex items-center gap-3 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-300 to-emerald-400 text-teal-950 flex items-center justify-center font-black shadow-sm border border-teal-300 shrink-0">
                <HeartHandshake size={20} className="text-teal-950" />
              </div>
              <div className="text-xs">
                <div className="font-black text-teal-950 text-sm">Partners & In-Laws</div>
                <div className="text-teal-800 font-semibold text-[11px]">Family respect & greetings</div>
              </div>
            </div>
          </div>
        </div>

        {/* GAMIFIED AUDITORY LEVEL & STREAK COMPANION BAR */}
        <OweGamifiedVisualBar />

        {/* AMBIENT SOUNDSCAPE CONTROLLER */}
        <OweSoundscapeBar />

        {/* PRIMARY FEATURE NAVIGATION TABS - FULLY RESPONSIVE & NEVER CUT OFF */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5 pb-2 border-b-2 border-amber-200/80">
          {[
            { id: "stories", label: "Folktales & Stories", shortLabel: "Stories", icon: BookOpen, badge: "Àlọ́ Ìtàn", color: "bg-amber-400 text-slate-950 border-amber-400 ring-amber-400/30" },
            { id: "proverbs", label: "Proverbs & Wisdom", shortLabel: "Proverbs", icon: Compass, badge: "Òwe", color: "bg-indigo-500 text-white border-indigo-400 ring-indigo-400/30" },
            { id: "gym", label: "Ear Gym & Tones", shortLabel: "Ear Gym", icon: Headphones, badge: "Dá Ohùn Mọ̀", color: "bg-rose-500 text-white border-rose-400 ring-rose-400/30" },
            { id: "ai_story", label: "AI Storyteller", shortLabel: "AI Story", icon: Wand2, badge: "Àlọ́ AI", color: "bg-emerald-500 text-white border-emerald-400 ring-emerald-400/30" },
            { id: "studio", label: "Speech & Studio", shortLabel: "Studio", icon: Mic, badge: "TTS & Tone", color: "bg-teal-500 text-white border-teal-400 ring-teal-400/30" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`p-3 sm:px-3.5 sm:py-3 rounded-2xl font-black text-xs sm:text-sm transition-all flex flex-col justify-between gap-1.5 border-2 shadow-xs text-left min-w-0 ${
                  isActive
                    ? `${tab.color} shadow-md scale-[1.02] ring-3 ring-amber-300`
                    : "bg-white hover:bg-amber-50/70 text-slate-800 hover:text-slate-950 border-slate-200 hover:border-amber-300"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <TabIcon size={16} className="shrink-0" />
                  <span className="truncate font-extrabold tracking-tight">{tab.label}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full w-fit max-w-full truncate ${
                  isActive ? "bg-black/20 text-white" : "bg-amber-100/90 text-amber-900 border border-amber-300"
                }`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE TAB CONTENT VIEWS */}
        <div className="pt-2">
          {activeTab === "stories" && (
            <OweStoryVault customStories={customStories} />
          )}

          {activeTab === "proverbs" && (
            <OweProverbExplorer />
          )}

          {activeTab === "gym" && (
            <OweEarGym />
          )}

          {activeTab === "ai_story" && (
            <OweAiStoryteller onStoryCreated={handleStoryCreated} />
          )}

          {activeTab === "studio" && (
            <OweAudioStudio />
          )}
        </div>
      </main>

      {/* GUIDED TUTORIAL OVERLAY MODAL */}
      <AnimatePresence>
        {showTutorial && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-lg w-full rounded-3xl bg-white border-2 border-amber-300 p-6 sm:p-8 shadow-2xl space-y-6 relative text-slate-900"
            >
              <button
                onClick={() => setShowTutorial(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors border border-amber-300"
              >
                <X size={16} />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-amber-300 px-3 py-1 rounded-full border border-amber-400">
                    Step {tutorialStep + 1} of {tutorialSteps.length}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-950 tracking-tight">
                  {tutorialSteps[tutorialStep].title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                  {tutorialSteps[tutorialStep].desc}
                </p>
              </div>

              {/* PROGRESS BAR */}
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 transition-all duration-300"
                  style={{ width: `${((tutorialStep + 1) / tutorialSteps.length) * 100}%` }}
                />
              </div>

              {/* CONTROLS */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setTutorialStep((prev) => Math.max(0, prev - 1))}
                  disabled={tutorialStep === 0}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black disabled:opacity-30 transition-all border border-slate-200"
                >
                  Previous
                </button>

                {tutorialStep < tutorialSteps.length - 1 ? (
                  <button
                    onClick={() => setTutorialStep((prev) => prev + 1)}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md border border-amber-400"
                  >
                    Next Step &rarr;
                  </button>
                ) : (
                  <button
                    onClick={() => setShowTutorial(false)}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md border border-emerald-400"
                  >
                    Start Exploring Òwe!
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
