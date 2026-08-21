"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Volume2,
  Music,
  Layers,
  Bot,
  Award,
  Zap,
  BookOpen,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Crown,
  History,
  Trash2,
  X,
  Clock,
  Send,
  HelpCircle,
  Gem,
} from "lucide-react";
import AiPlayfulLightBackground from "@/components/dashboard/AiPlayfulLightBackground";
import ParaGamifiedVisualBar from "@/components/para/ParaGamifiedVisualBar";
import { useParaPronounce } from "@/hooks/useParaPronounce";

const categoryBadges = [
  { id: "all", label: "All Items", icon: Layers },
  { id: "greetings", label: "Greetings", icon: Crown },
  { id: "tones", label: "Do-Re-Mi Tones", icon: Gem },
  { id: "market", label: "Market & Daily", icon: BookOpen },
  { id: "sentences", label: "Full Sentences", icon: Award },
  { id: "proverbs", label: "Proverbs", icon: Zap },
];

export default function ParaPronunciationPage() {
  const {
    activePhrase,
    setActivePhrase,
    selectedCategory,
    setSelectedCategory,
    evaluating,
    evaluationResult,
    evaluationStatusText,
    history,
    clearHistory,
    evaluatePhrase,
    filteredPhrases,
  } = useParaPronounce();

  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [customInputText, setCustomInputText] = useState("");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Timer simulation during voice recording
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 4) {
            handleStopAndEvaluate();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Voice recording toggle
  const toggleRecording = () => {
    if (isRecording) {
      handleStopAndEvaluate();
    } else {
      setIsRecording(true);
    }
  };

  const handleStopAndEvaluate = () => {
    setIsRecording(false);
    evaluatePhrase(activePhrase.yoruba);
  };

  // Audio speech pronunciation simulation
  const playYorubaAudio = (id: string, text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(id);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Insert diacritic to custom input
  const handleInsertDiacritic = (char: string) => {
    setCustomInputText((prev) => prev + char);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInputText.trim() || evaluating) return;

    evaluatePhrase(customInputText.trim());
  };

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans overflow-hidden pt-20 md:pt-24 pb-8">
      {/* PLAYFUL LIGHT ATMOSPHERE BACKGROUND */}
      <AiPlayfulLightBackground />

      {/* TOP NAVIGATION & SUB-HEADER BAR */}
      <header className="relative z-20 bg-white/90 backdrop-blur-xl border border-slate-200/80 px-4 md:px-8 py-3.5 flex items-center justify-between shadow-sm max-w-7xl mx-auto w-full rounded-2xl md:rounded-3xl">
        <div className="flex items-center gap-3 md:gap-4">
          <Link
            href="/dashboard"
            className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all shadow-sm group shrink-0"
            title="Back to Dashboard"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
          </Link>

          {/* MASCOT & TITLE */}
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-400 border border-amber-300 p-0.5 shadow-md overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src="/mascots/Para.png"
                alt="Pàrà Mascot"
                width={40}
                height={40}
                className="object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <Bot size={22} className="text-[#0A1628]" />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm md:text-base font-black text-slate-900 tracking-tight">
                  Pàrà Speech AI
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold uppercase">
                  Tone Studio
                </span>
              </div>
              <p className="text-[11px] md:text-xs text-slate-500 truncate max-w-[200px] sm:max-w-none">
                Interactive Yoruba Pitch & Tonality Evaluation Studio
              </p>
            </div>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-2">
          {/* HISTORY DRAWER BUTTON */}
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="px-3 md:px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-sm group active:scale-95"
            title="View Pronunciation History"
          >
            <History size={16} className="text-amber-500 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Scores</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
              {history.length}
            </span>
          </button>
        </div>
      </header>

      {/* ANIMATED PROCESSING INDICATOR BUBBLE */}
      <AnimatePresence>
        {evaluating && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="relative z-20 max-w-5xl mx-auto w-full px-4 pt-3"
          >
            <div className="bg-white/95 backdrop-blur-2xl border border-amber-300 rounded-2xl px-4 py-2.5 flex items-center justify-between text-xs text-slate-800 shadow-lg">
              <div className="flex items-center gap-3">
                {/* AVATAR WITH PULSING ONLINE RING */}
                <div className="relative flex items-center justify-center shrink-0">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
                    <Bot size={18} />
                  </div>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-extrabold text-amber-700 tracking-wide text-xs">
                    Pàrà AI is analyzing your pitch
                  </span>

                  {/* ANIMATED TYPING DOTS BUBBLE */}
                  <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.32s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.16s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                  </div>

                  <span className="hidden sm:inline text-xs text-slate-600 font-medium truncate max-w-xs">
                    {evaluationStatusText || "Evaluating Yorùbá tones..."}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black uppercase tracking-wider hidden md:inline">
                  Evaluating
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black uppercase tracking-wider">
                  Do-Re-Mi Tones
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN STUDIO CONTENT */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 md:px-8 py-6 max-w-6xl mx-auto w-full space-y-6 md:space-y-8">
        {/* GAMIFIED SPEECH COACH & COMBO PROGRESS BAR */}
        <ParaGamifiedVisualBar
          score={evaluationResult?.score || 92}
          activePhraseYoruba={activePhrase.yoruba}
          isEvaluating={evaluating}
        />

        {/* HERO LIVE VOICE PRACTICE STUDIO STAGE */}
        <div className="relative bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-md overflow-hidden">
          {/* BACKGROUND DECORATIVE ACCENT */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-100/50 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* LEFT / CENTER: ACTIVE PHRASE CARD */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                  <Crown size={13} /> Target Practice Phrase
                </span>

                <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                  {activePhrase.difficulty}
                </span>
              </div>

              {/* TARGET YORÙBÁ WORD DISPLAY */}
              <div className="space-y-2">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                  {activePhrase.yoruba}
                </h2>
                <p className="text-base md:text-lg text-amber-700 font-semibold italic flex items-center justify-center gap-1.5">
                  <Volume2 size={16} className="text-amber-600 shrink-0" />
                  <span>&quot;{activePhrase.phonetic}&quot;</span>
                </p>
                <p className="text-sm md:text-base text-slate-600 font-medium">
                  {activePhrase.english}
                </p>
              </div>

              {/* TONE & PITCH CONTOUR BREAKDOWN */}
              <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide flex items-center gap-1">
                    <Gem size={12} className="text-amber-600" /> Pitch Contour (Do-Re-Mi)
                  </span>
                  <div className="text-sm font-bold text-slate-900">
                    {activePhrase.tones}
                  </div>
                </div>

                <button
                  onClick={() => playYorubaAudio("active-phrase", activePhrase.yoruba)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm shrink-0 ${
                    speakingId === "active-phrase"
                      ? "bg-amber-400 text-slate-950 font-black animate-pulse"
                      : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200"
                  }`}
                  title="Listen to native audio"
                >
                  <Volume2 size={16} />
                  <span>{speakingId === "active-phrase" ? "Playing..." : "Listen Audio"}</span>
                </button>
              </div>
            </div>

            {/* RIGHT: INTERACTIVE MICROPHONE RECORDING & SCORE CARD */}
            <div className="lg:col-span-5 bg-slate-50/90 border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center space-y-5 shadow-sm relative overflow-hidden">
              <div className="w-full flex items-center justify-between text-xs text-slate-600">
                <span className="font-bold uppercase tracking-wider flex items-center gap-1 text-amber-700">
                  <Zap size={14} /> Voice Analyzer
                </span>
                {isRecording && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-300 text-[10px] font-black animate-pulse">
                    00:0{recordingTime}s
                  </span>
                )}
              </div>

              {/* RECORD BUTTON STAGE */}
              <div className="relative py-2">
                {isRecording && (
                  <motion.div
                    animate={{ scale: [1, 1.35, 1], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 bg-rose-400/30 rounded-full blur-xl pointer-events-none"
                  />
                )}

                <button
                  onClick={toggleRecording}
                  disabled={evaluating}
                  className={`relative w-24 h-24 rounded-3xl flex flex-col items-center justify-center transition-all shadow-md active:scale-95 disabled:opacity-50 border-2 ${
                    isRecording
                      ? "bg-gradient-to-br from-rose-500 to-red-600 border-white text-white animate-pulse ring-8 ring-rose-300/30"
                      : "bg-gradient-to-br from-amber-400 to-yellow-400 border-amber-300 text-slate-950 hover:scale-105 shadow-amber-400/20"
                  }`}
                  title={isRecording ? "Stop Recording & Evaluate" : "Record Your Voice"}
                >
                  {isRecording ? (
                    <>
                      <MicOff size={32} />
                      <span className="text-[10px] font-black uppercase mt-1">Stop</span>
                    </>
                  ) : (
                    <>
                      <Mic size={32} />
                      <span className="text-[10px] font-black uppercase mt-1">Speak</span>
                    </>
                  )}
                </button>
              </div>

              {/* RECORDING INSTRUCTION / SOUNDWAVE ANIMATION */}
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isRecording ? "Pàrà is listening..." : "Tap & Speak to Practice"}
                </h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  {isRecording
                    ? "Pronounce the target phrase clearly with correct high/low pitch tones."
                    : "Pàrà evaluates your pitch accuracy and gives instant feedback."}
                </p>
              </div>

              {/* DYNAMIC SOUNDWAVE ANIMATION WHILE RECORDING */}
              {isRecording && (
                <div className="flex items-center justify-center gap-1 py-1">
                  {[40, 75, 50, 90, 60, 100, 45, 80, 55].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.3}%`] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.08 }}
                      className="w-1.5 bg-rose-500 rounded-full h-8"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* EVALUATION FEEDBACK CARD (DISPLAYED WHEN RESULT IS READY) */}
          <AnimatePresence>
            {evaluationResult && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-8 border-t border-slate-200 pt-6"
              >
                <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-5 md:p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  {/* SCORE RING BADGE */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-400 text-slate-950 flex flex-col items-center justify-center font-black shadow-md border border-amber-300">
                      <span className="text-2xl tracking-tighter">{evaluationResult.score}%</span>
                      <span className="text-[9px] uppercase font-extrabold tracking-widest text-slate-900">
                        Accuracy
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <Award size={18} className="text-amber-600" />
                        <h4 className="text-base font-black text-slate-900">
                          Pàrà Speech Assessment
                        </h4>
                      </div>
                      <p className="text-xs text-amber-800 font-semibold mt-0.5">
                        Tone Breakdown: {evaluationResult.toneBreakdown}
                      </p>
                    </div>
                  </div>

                  {/* FEEDBACK TEXT */}
                  <div className="flex-1 text-xs md:text-sm text-slate-700 leading-relaxed font-medium bg-white p-4 rounded-xl border border-amber-200/80 whitespace-pre-line shadow-sm">
                    {evaluationResult.feedback}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CATEGORY TABS SELECTOR */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <BookOpen size={18} className="text-amber-500" />
              <span>Yorùbá Pronunciation Library</span>
            </h2>
            <span className="text-xs text-slate-500 font-semibold">
              {filteredPhrases.length} Practice Items
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categoryBadges.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all whitespace-nowrap shadow-sm active:scale-95 ${
                    isActive
                      ? "bg-amber-400 text-slate-950 shadow-md border border-amber-300"
                      : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200"
                  }`}
                >
                  <Icon size={14} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* GRID OF CURATED PRACTICE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPhrases.map((item) => {
              const isSelected = activePhrase.id === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setActivePhrase(item);
                    window.scrollTo({ top: 100, behavior: "smooth" });
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer relative group flex flex-col justify-between space-y-4 shadow-sm ${
                    isSelected
                      ? "bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-400/40"
                      : "bg-white border-slate-200 hover:border-amber-300 hover:shadow-md"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-black uppercase tracking-wider text-amber-800 border border-slate-200">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">
                        {item.difficulty}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                      {item.yoruba}
                    </h3>

                    <p className="text-xs text-amber-700 italic font-semibold flex items-center gap-1">
                      <Volume2 size={12} className="text-amber-600 shrink-0" />
                      <span>{item.phonetic}</span>
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-2">
                      {item.english}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-bold truncate max-w-[150px] flex items-center gap-1">
                      <Music size={11} className="text-slate-400 shrink-0" />
                      <span>{item.tones}</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playYorubaAudio(item.id, item.yoruba);
                      }}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-amber-400 hover:text-slate-950 text-slate-700 transition-all shadow-sm border border-slate-200"
                      title="Play Audio"
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CUSTOM PHRASE TESTER BAR WITH DIACRITIC KEYBOARD TOOLBAR */}
        <div className="bg-white/95 border border-slate-200/90 rounded-3xl p-5 md:p-6 space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />
              <span>Test Any Custom Yorùbá Phrase</span>
            </h3>
            <span className="text-xs text-slate-500">Pàrà Speech AI</span>
          </div>

          {/* DIACRITICS TONE TOOLBAR */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-100/90 p-2 rounded-2xl border border-slate-200 no-scrollbar">
            <span className="text-[10px] font-extrabold text-amber-800 uppercase px-2 shrink-0 flex items-center gap-1">
              <Gem size={12} className="text-amber-500" /> Tones:
            </span>
            {["á", "à", "ẹ́", "ẹ̀", "ọ́", "ọ̀", "ṣ", "ń", "ǹ"].map((char) => (
              <button
                key={char}
                onClick={() => handleInsertDiacritic(char)}
                className="w-8 h-8 rounded-xl bg-white hover:bg-amber-400 hover:text-slate-950 font-black text-xs transition-all shrink-0 flex items-center justify-center border border-slate-200 shadow-sm active:scale-95 text-slate-800"
                title={`Insert ${char}`}
              >
                {char}
              </button>
            ))}
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleCustomSubmit} className="flex items-center gap-3">
            <input
              type="text"
              value={customInputText}
              onChange={(e) => setCustomInputText(e.target.value)}
              placeholder="Type any Yorùbá word or phrase to practice with Pàrà..."
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-amber-400 focus:bg-white transition-all shadow-sm"
            />

            <button
              type="submit"
              disabled={!customInputText.trim() || evaluating}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-yellow-300 text-slate-950 font-black text-xs md:text-sm flex items-center gap-2 transition-all disabled:opacity-50 shadow-md hover:scale-105 active:scale-95 shrink-0 border border-amber-300"
            >
              <span>Analyze Tone</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      </main>

      {/* PRACTICE SCORES HISTORY SIDEBAR SLIDING SHEET */}
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            {/* BACKDROP OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[150]"
            />

            {/* SLIDING SIDEBAR SHEET */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-96 bg-white border-l border-slate-200 text-slate-900 z-[160] flex flex-col p-5 shadow-2xl"
            >
              {/* SIDEBAR HEADER */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-400 flex items-center justify-center border border-amber-300 text-slate-950 font-black">
                    <Award size={20} />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-900">Pronunciation History</h2>
                    <p className="text-[11px] text-slate-500">Saved Pàrà assessments</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsHistoryOpen(false)}
                  className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-950 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* RECORDINGS HISTORY LIST */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-4">
                {history.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No past pronunciation assessments yet. Practice a phrase above!
                  </div>
                ) : (
                  history.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">
                            {rec.phrase}
                          </h4>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Clock size={10} /> {rec.date}
                          </span>
                        </div>

                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black shrink-0">
                          {rec.score}% Accuracy
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600 line-clamp-3 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
                        {rec.feedback}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* FOOTER CLEAR ACTION */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <button
                  onClick={clearHistory}
                  disabled={history.length === 0}
                  className="text-xs text-slate-600 hover:text-rose-600 font-semibold transition-colors flex items-center gap-1 disabled:opacity-40"
                >
                  <Trash2 size={13} />
                  <span>Clear History</span>
                </button>

                <span className="text-[10px] text-slate-600 font-bold">
                  {history.length} Record{history.length === 1 ? "" : "s"}
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
