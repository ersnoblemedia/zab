"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  Search,
  BookOpen,
  HelpCircle,
  Zap,
  Info,
  Crown,
  Share2,
  Copy,
  Check,
  Play,
  RotateCcw,
  Music,
  Loader2,
  Lightbulb,
  ShieldCheck,
  Users,
  Smile,
  Compass,
  Layers,
} from "lucide-react";
import { OweProverb } from "@/types/owe";
import { OWE_PROVERB_VAULT } from "@/data/oweStories";
import { playTonePitch, playSuccessChime } from "@/lib/oweAudio";

export default function OweProverbExplorer() {
  const [proverbs, setProverbs] = useState<OweProverb[]>(OWE_PROVERB_VAULT);
  const [selectedProverb, setSelectedProverb] = useState<OweProverb>(OWE_PROVERB_VAULT[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [isAnalyzingCustom, setIsAnalyzingCustom] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const handleSpeak = (proverb: OweProverb) => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    setIsPlayingAudio(true);

    const utterance = new SpeechSynthesisUtterance(proverb.toneMarked || proverb.yoruba);
    utterance.rate = 0.85; // slightly slower for poetic gravity
    utterance.pitch = proverb.recommendedVoice === "tunde" ? 0.8 : 1.1;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    synthRef.current.speak(utterance);
  };

  const handlePlayToneMelody = (contour: string) => {
    // Play Do-Re-Mi pitches corresponding to contour
    const tones: ("low" | "mid" | "high")[] = [];
    if (contour.includes("L")) tones.push("low");
    if (contour.includes("M")) tones.push("mid");
    if (contour.includes("H")) tones.push("high");

    tones.forEach((t, i) => {
      setTimeout(() => {
        playTonePitch(t);
      }, i * 280);
    });
  };

  const handleAnalyzeCustom = async () => {
    if (!customInput.trim()) return;
    setIsAnalyzingCustom(true);

    try {
      const res = await fetch("/api/ai/owe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "explain_proverb",
          text: customInput.trim(),
        }),
      });

      const data = await res.json();
      if (data.success && data.proverbAnalysis) {
        const p = data.proverbAnalysis;
        const newProverb: OweProverb = {
          id: `custom-${Date.now()}`,
          yoruba: customInput.trim(),
          toneMarked: p.toneMarked || customInput.trim(),
          literalEnglish: p.literal || "Literal meaning analysis",
          deepCulturalMeaning: p.deepMeaning || p.whyEldersUseIt || "Cultural philosophical breakdown",
          category: "wisdom",
          audienceBenefit: p.audienceBenefit || "Deepens appreciation of Yorùbá worldview.",
          realLifeScenario: p.realLifeScenario || "Used in daily community discourse.",
          toneContour: (p.toneContour as any) || "L-M-H",
          tonePhonetic: p.phoneticGuide || "Phonetic breakdown ready",
          recommendedVoice: "tunde",
        };

        setProverbs([newProverb, ...proverbs]);
        setSelectedProverb(newProverb);
        setCustomInput("");
        playSuccessChime();
      }
    } catch (err) {
      console.error("Proverb analysis error:", err);
    } finally {
      setIsAnalyzingCustom(false);
    }
  };

  const filteredProverbs = proverbs.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch =
      p.yoruba.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.toneMarked.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.literalEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.deepCulturalMeaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (p: OweProverb) => {
    navigator.clipboard.writeText(`${p.toneMarked}\n"${p.literalEnglish}"\nMeaning: ${p.deepCulturalMeaning}`);
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
              Cultural Wisdom Vault
            </span>
            <span className="text-xs text-slate-500">Òwe àti Ìjìnlẹ̀</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Yorùbá Proverbs, Worldview & Subtle Idioms
          </h2>
        </div>

        {/* CATEGORY PILLS */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Wisdom", icon: Layers, color: "from-amber-400 to-yellow-400 text-slate-950" },
            { id: "wisdom", label: "Deep Wisdom", icon: Compass, color: "from-indigo-500 to-purple-500 text-white" },
            { id: "character", label: "Character (Ìwà)", icon: ShieldCheck, color: "from-emerald-500 to-teal-500 text-white" },
            { id: "family", label: "Family & In-Laws", icon: Users, color: "from-rose-500 to-pink-500 text-white" },
            { id: "humor", label: "Humor & Wit", icon: Smile, color: "from-amber-500 to-orange-500 text-white" },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-black transition-all border-2 shadow-xs flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r " + cat.color + " border-transparent shadow-md scale-105"
                    : "bg-white hover:bg-slate-100 text-slate-800 border-slate-200"
                }`}
              >
                <Icon size={14} className="shrink-0" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SEARCH AND ASK AI PROVERB EXPLORER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="relative lg:col-span-2">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search proverbs by Yorùbá words, English meaning, or wisdom topics..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border-2 border-slate-200 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-amber-400 shadow-sm transition-colors"
          />
        </div>

        {/* ASK AI TO EXPLAIN ANY CUSTOM PROVERB */}
        <div className="flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Analyze any proverb with AI..."
            className="flex-1 px-4 py-3.5 rounded-2xl bg-white border-2 border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-medium focus:outline-none focus:border-amber-400 shadow-sm transition-colors"
          />
          <button
            onClick={handleAnalyzeCustom}
            disabled={isAnalyzingCustom || !customInput.trim()}
            className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all disabled:opacity-40 shrink-0 flex items-center gap-2 shadow-md border-2 border-amber-400"
          >
            {isAnalyzingCustom ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Lightbulb size={16} />
            )}
            <span>Analyze</span>
          </button>
        </div>
      </div>

      {/* MAIN TWO-COLUMN PROVERB BENTO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: LIST OF PROVERBS */}
        <div className="lg:col-span-5 space-y-3 max-h-[640px] overflow-y-auto pr-1">
          {filteredProverbs.map((p, idx) => {
            const isSelected = selectedProverb.id === p.id;
            
            const categoryColors: Record<string, { badge: string; border: string }> = {
              wisdom: { badge: "bg-indigo-100 text-indigo-950 border-indigo-300", border: "hover:border-indigo-300" },
              character: { badge: "bg-emerald-100 text-emerald-950 border-emerald-300", border: "hover:border-emerald-300" },
              family: { badge: "bg-rose-100 text-rose-950 border-rose-300", border: "hover:border-rose-300" },
              humor: { badge: "bg-orange-100 text-orange-950 border-orange-300", border: "hover:border-orange-300" },
            };
            const catStyle = categoryColors[p.category] || { badge: "bg-amber-100 text-amber-950 border-amber-300", border: "hover:border-amber-300" };

            return (
              <div
                key={p.id}
                onClick={() => setSelectedProverb(p)}
                className={`p-4 sm:p-5 rounded-3xl border-2 transition-all cursor-pointer space-y-2 relative overflow-hidden shadow-xs hover:shadow-md ${
                  isSelected
                    ? "bg-amber-100/90 border-amber-400 shadow-md ring-2 ring-amber-400/30"
                    : `bg-white hover:bg-slate-50 border-slate-200 ${catStyle.border}`
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${catStyle.badge}`}>
                    {p.category.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-900 bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-300 font-black">
                    Contour: {p.toneContour}
                  </span>
                </div>

                <h4 className={`text-sm sm:text-base font-black tracking-tight leading-snug ${
                  isSelected ? "text-amber-950" : "text-slate-900"
                }`}>
                  {p.toneMarked}
                </h4>

                <p className="text-xs text-slate-600 line-clamp-1 italic font-medium">
                  &quot;{p.literalEnglish}&quot;
                </p>
              </div>
            );
          })}
        </div>

        {/* RIGHT: DEEP IMMERSION BREAKDOWN VIEW */}
        <div className="lg:col-span-7 rounded-3xl bg-white border-2 border-amber-200/90 p-6 sm:p-8 shadow-lg space-y-6">
          {/* HEADER WITH AUDIO RECITAL */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-amber-100">
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-400 shadow-xs">
                Category: {selectedProverb.category.toUpperCase()}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug">
                {selectedProverb.toneMarked}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSpeak(selectedProverb)}
                className={`px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md border-2 ${
                  isPlayingAudio
                    ? "bg-amber-400 text-slate-950 animate-pulse border-amber-500"
                    : "bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 border-amber-400"
                }`}
              >
                <Volume2 size={18} />
                <span>{isPlayingAudio ? "Speaking..." : "Recite Proverb"}</span>
              </button>

              <button
                onClick={() => handleCopy(selectedProverb)}
                className="p-3 rounded-2xl bg-slate-100 hover:bg-amber-200 text-slate-800 transition-colors border border-slate-200"
                title="Copy Proverb"
              >
                {copiedId === selectedProverb.id ? <Check size={18} className="text-emerald-700" /> : <Copy size={18} />}
              </button>
            </div>
          </div>

          {/* DO-RE-MI TONE MELODIC CONTOUR */}
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-emerald-100 via-teal-50 to-emerald-100 border-2 border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-950">
                <Music size={16} />
                <span>Do-Re-Mi Tonal Melodic Contour</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 font-mono font-medium">
                Pitch Pattern: <span className="font-black text-emerald-950 bg-emerald-200 px-2 py-0.5 rounded-md">{selectedProverb.toneContour}</span> &bull; {selectedProverb.tonePhonetic}
              </p>
            </div>

            <button
              onClick={() => handlePlayToneMelody(selectedProverb.toneContour)}
              className="px-4 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-sm border border-emerald-600"
            >
              <Play size={13} className="fill-white" />
              <span>Chime Tones</span>
            </button>
          </div>

          {/* LITERAL VS DEEP CULTURAL MEANING */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* LITERAL */}
            <div className="p-5 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-2 shadow-xs">
              <h5 className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <BookOpen size={14} className="text-sky-600" />
                <span>Literal English Translation</span>
              </h5>
              <p className="text-sm font-bold text-slate-900 italic leading-relaxed">
                &quot;{selectedProverb.literalEnglish}&quot;
              </p>
            </div>

            {/* DEEP CULTURAL MEANING */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-300 space-y-2 shadow-xs">
              <h5 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                <Crown size={15} className="text-amber-700" />
                <span>Why Yorùbá Elders Say This</span>
              </h5>
              <p className="text-xs sm:text-sm font-black text-slate-950 leading-relaxed">
                {selectedProverb.deepCulturalMeaning}
              </p>
            </div>
          </div>

          {/* VALUE ADD / AUDIENCE BENEFIT */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-sky-100 via-indigo-50 to-sky-100 border-2 border-sky-300 space-y-2 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-sky-950">
              <Users size={16} className="text-sky-700" />
              <span>Audience Value (Children • Youth • Non-Yorùbá Partner)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed">
              {selectedProverb.audienceBenefit}
            </p>
          </div>

          {/* REAL LIFE SCENARIO */}
          <div className="p-5 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-1.5 shadow-xs">
            <h5 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Info size={14} className="text-amber-600" />
              <span>When To Use This In Real Life</span>
            </h5>
            <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
              {selectedProverb.realLifeScenario}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
