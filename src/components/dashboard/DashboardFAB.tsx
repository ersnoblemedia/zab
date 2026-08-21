"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  BookOpen,
  Bot,
  Plus,
  X,
  Zap,
  Volume2,
  RotateCcw,
  CheckCircle2,
  Send,
  MessageSquare,
  Play,
} from "lucide-react";

export function DashboardFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<
    "speaking" | "vocab" | "tutor" | null
  >(null);

  // States for Speaking Practice Modal
  const [isRecording, setIsRecording] = useState(false);
  const [speechResult, setSpeechResult] = useState<string | null>(null);

  // States for Vocabulary Review Modal
  const [currentVocabIndex, setCurrentVocabIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // States for AI Tutor Modal
  const [tutorMessages, setTutorMessages] = useState<
    { sender: "ai" | "user"; text: string }[]
  >([
    {
      sender: "ai",
      text: "Ẹ kàábọ̀! I am your Zabbot AI Yorùbá Tutor. How can I help you practice today?",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const fabRef = useRef<HTMLDivElement>(null);

  // Close FAB menu on outside click or escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (fabRef.current && !fabRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Vocab dataset for quick review
  const vocabList = [
    { yoruba: "Ẹ kú áárọ̀", phonetic: "Eh koo ah-raw", english: "Good morning", audio: "Good morning" },
    { yoruba: "Báwo ni?", phonetic: "Bah-woh nee", english: "How are you?", audio: "How are you?" },
    { yoruba: "Ẹ ṣeún púpọ̀", phonetic: "Eh shay-oon poo-paw", english: "Thank you very much", audio: "Thank you" },
    { yoruba: "O dábọ̀", phonetic: "Oh dah-baw", english: "Goodbye", audio: "Goodbye" },
  ];

  // Handle Recording simulation
  const handleStartRecording = () => {
    setIsRecording(true);
    setSpeechResult(null);
    setTimeout(() => {
      setIsRecording(false);
      setSpeechResult("98% Pronunciation Accuracy! Perfect Pitch & Tone");
    }, 2500);
  };

  // Handle AI Tutor message send
  const handleSendTutorMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    setTutorMessages((prev) => [...prev, { sender: "user", text }]);
    if (!textToSend) setInputMessage("");

    // Simulate AI Tutor response
    setTimeout(() => {
      let aiResponse = "Ẹ ṣeún! That is a fantastic Yorùbá expression. Keep practicing!";
      if (text.toLowerCase().includes("tone")) {
        aiResponse = "Yorùbá uses three main tone marks: High (acute ´), Mid (no mark), and Low (grave `). For example: Ogbó (old age) vs Ọ̀gbọ́ (flax).";
      } else if (text.toLowerCase().includes("market")) {
        aiResponse = "'Where is the market?' in Yorùbá is 'Níbo ni ọjà wà?'. 'Ọjà' means market!";
      } else if (text.toLowerCase().includes("elder") || text.toLowerCase().includes("greet")) {
        aiResponse = "When greeting elders in Yorùbá culture, males prostrate ('Dọ̀bálẹ̀') and females kneel ('Kúnlẹ̀') as a sign of deep respect.";
      }

      setTutorMessages((prev) => [...prev, { sender: "ai", text: aiResponse }]);
    }, 1000);
  };

  return (
    <div ref={fabRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* ================= GLASSMORPHIC EXPANDED FAB MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="mb-4 w-80 bg-[#0D1C3A]/95 backdrop-blur-2xl border border-sky-400/40 p-4 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-white space-y-3 relative overflow-hidden"
          >
            {/* AMBIENT GLOW BG BLOB */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-sky-400/20 rounded-full blur-2xl pointer-events-none" />

            {/* MENU HEADER */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div>
                <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                  <Zap size={15} className="text-[#FACC15] fill-[#FACC15]" />
                  <span>Quick Actions</span>
                </h4>
                <p className="text-[10px] text-slate-300 font-medium">
                  Instant Yorùbá Learning Tools
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-all"
              >
                <X size={14} />
              </button>
            </div>

            {/* ACTION 1: SPEAKING PRACTICE */}
            <motion.button
              whileHover={{ x: 4, backgroundColor: "rgba(255, 255, 255, 0.12)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveModal("speaking");
                setIsOpen(false);
              }}
              className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black shadow-md group-hover:scale-110 transition-transform">
                <Mic size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black text-white group-hover:text-[#FACC15] transition-colors">
                  Start Speaking Practice
                </p>
                <p className="text-[10px] text-slate-300 truncate">
                  Pronunciation & speech analyzer
                </p>
              </div>
            </motion.button>

            {/* ACTION 2: QUICK VOCABULARY REVIEW */}
            <motion.button
              whileHover={{ x: 4, backgroundColor: "rgba(255, 255, 255, 0.12)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveModal("vocab");
                setIsOpen(false);
              }}
              className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white flex items-center justify-center font-black shadow-md group-hover:scale-110 transition-transform">
                <BookOpen size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black text-white group-hover:text-sky-300 transition-colors">
                  Quick Vocabulary Review
                </p>
                <p className="text-[10px] text-slate-300 truncate">
                  3-minute flashcard drill
                </p>
              </div>
            </motion.button>

            {/* ACTION 3: VIEW AI TUTOR */}
            <motion.button
              whileHover={{ x: 4, backgroundColor: "rgba(255, 255, 255, 0.12)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveModal("tutor");
                setIsOpen(false);
              }}
              className="w-full text-left p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white flex items-center justify-center font-black shadow-md group-hover:scale-110 transition-transform">
                <Bot size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black text-white group-hover:text-emerald-300 transition-colors">
                  View AI Tutor
                </p>
                <p className="text-[10px] text-slate-300 truncate">
                  Real-time grammar & culture guide
                </p>
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MAIN FLOATING ACTION BUTTON (FAB) ================= */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative group w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1A366F] via-[#162C5B] to-[#0D1C3A] text-white border border-sky-400/50 shadow-[0_10px_30px_rgba(2,132,199,0.4)] flex items-center justify-center overflow-hidden"
        title="Quick Access Learning Menu"
      >
        {/* PULSING AMBIENT RING */}
        <span className="absolute inset-0 rounded-2xl bg-sky-400/20 animate-ping pointer-events-none" />

        <motion.div
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {isOpen ? (
            <X size={26} className="text-[#FACC15]" />
          ) : (
            <Plus size={26} className="text-[#FACC15]" />
          )}
        </motion.div>
      </motion.button>

      {/* ================= MODAL 1: SPEAKING PRACTICE ================= */}
      <AnimatePresence>
        {activeModal === "speaking" && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0D1C3A] border border-sky-400/40 rounded-3xl p-6 max-w-md w-full text-white shadow-2xl space-y-5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-black">
                    <Mic size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black">Speaking Practice</h3>
                    <p className="text-xs text-slate-300">Yorùbá Accent & Tone Verification</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>

              {/* TARGET PHRASE CARD */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-center space-y-2">
                <p className="text-xs text-sky-300 font-extrabold uppercase tracking-wider">
                  Target Phrase
                </p>
                <h2 className="text-2xl font-black text-[#FACC15]">
                  Ẹ kú áárọ̀ o!
                </h2>
                <p className="text-xs text-slate-300 font-medium">
                  Phonetic: <span className="italic text-white">Eh koo ah-raw oh</span> • (Good morning!)
                </p>
              </div>

              {/* RECORDING / WAVEFORM AREA */}
              <div className="flex flex-col items-center justify-center space-y-4 py-2">
                <motion.button
                  onClick={handleStartRecording}
                  disabled={isRecording}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all relative ${
                    isRecording
                      ? "bg-rose-500 text-white animate-pulse"
                      : "bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950"
                  }`}
                >
                  {isRecording && (
                    <span className="absolute inset-0 rounded-full border-4 border-rose-400 animate-ping" />
                  )}
                  <Mic size={32} />
                </motion.button>
                <p className="text-xs font-bold text-slate-300">
                  {isRecording ? "Listening & Analyzing Tone..." : "Tap microphone to record voice"}
                </p>
              </div>

              {/* RESULT DISPLAY */}
              {speechResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-emerald-500/20 border border-emerald-400/40 p-3 rounded-2xl text-center space-y-1"
                >
                  <p className="text-xs font-black text-emerald-300 flex items-center justify-center gap-1.5">
                    <CheckCircle2 size={16} />
                    <span>{speechResult}</span>
                  </p>
                </motion.div>
              )}

              <button
                onClick={() => setActiveModal(null)}
                className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 font-black text-xs text-white shadow-lg transition-all"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL 2: QUICK VOCABULARY REVIEW ================= */}
      <AnimatePresence>
        {activeModal === "vocab" && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0D1C3A] border border-sky-400/40 rounded-3xl p-6 max-w-md w-full text-white shadow-2xl space-y-5 relative"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center font-black">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black">Vocabulary Review</h3>
                    <p className="text-xs text-slate-300">
                      Card {currentVocabIndex + 1} of {vocabList.length}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>

              {/* FLASHCARD CONTAINER */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer h-48 bg-gradient-to-br from-[#1A366F] to-[#12244A] border border-sky-400/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-inner relative transition-transform"
              >
                {!isFlipped ? (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-sky-300 bg-sky-400/20 px-2.5 py-0.5 rounded-full">
                      Yorùbá
                    </span>
                    <h2 className="text-3xl font-black text-[#FACC15]">
                      {vocabList[currentVocabIndex].yoruba}
                    </h2>
                    <p className="text-xs text-slate-300 italic">
                      {vocabList[currentVocabIndex].phonetic}
                    </p>
                    <p className="text-[10px] text-slate-400 pt-2">
                      (Tap to flip card)
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-emerald-300 bg-emerald-400/20 px-2.5 py-0.5 rounded-full">
                      English Meaning
                    </span>
                    <h2 className="text-2xl font-black text-white">
                      {vocabList[currentVocabIndex].english}
                    </h2>
                    <p className="text-[10px] text-slate-400 pt-2">
                      (Tap to see Yorùbá)
                    </p>
                  </div>
                )}
              </div>

              {/* CARD CONTROLS */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentVocabIndex(
                      (prev) => (prev - 1 + vocabList.length) % vocabList.length
                    );
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-xs"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentVocabIndex(
                      (prev) => (prev + 1) % vocabList.length
                    );
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#FACC15] text-[#1A366F] font-black text-xs shadow-md"
                >
                  Next Card
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL 3: VIEW AI TUTOR ================= */}
      <AnimatePresence>
        {activeModal === "tutor" && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0D1C3A] border border-sky-400/40 rounded-3xl p-6 max-w-lg w-full text-white shadow-2xl space-y-4 relative flex flex-col h-[520px]"
            >
              {/* TUTOR HEADER */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white flex items-center justify-center font-black shadow-md">
                    <Bot size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-black flex items-center gap-1.5">
                      <span>Zabbot AI Yorùbá Tutor</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </h3>
                    <p className="text-xs text-slate-300">
                      Real-time grammar, tones & cultural assistance
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X size={16} />
                </button>
              </div>

              {/* MESSAGES LIST */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {tutorMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-sky-500 text-white font-medium rounded-br-none"
                          : "bg-white/10 border border-white/15 text-slate-100 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* QUICK PROMPT CHIPS */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
                <button
                  onClick={() => handleSendTutorMessage("Explain Yorùbá tone marks")}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 whitespace-nowrap border border-white/10"
                >
                  Explain Tone Marks
                </button>
                <button
                  onClick={() => handleSendTutorMessage("Where is the market in Yorùbá?")}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 whitespace-nowrap border border-white/10"
                >
                  Market Expression
                </button>
                <button
                  onClick={() => handleSendTutorMessage("Cultural elder greeting rule")}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 whitespace-nowrap border border-white/10"
                >
                  Elder Etiquette
                </button>
              </div>

              {/* INPUT ROW */}
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendTutorMessage()}
                  placeholder="Ask your AI Tutor anything about Yorùbá..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-400"
                />
                <button
                  onClick={() => handleSendTutorMessage()}
                  className="w-10 h-10 rounded-2xl bg-[#FACC15] text-[#1A366F] font-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md"
                >
                  <Send size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DashboardFAB;
