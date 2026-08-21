"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Send,
  Mic,
  MicOff,
  Volume2,
  Bot,
  User,
  Zap,
  BookOpen,
  Globe,
  Copy,
  Check,
  RotateCcw,
  MessageSquare,
  HelpCircle,
  Gem,
  History,
  Plus,
  Trash2,
  X,
  ChevronRight,
  Clock,
  Compass,
} from "lucide-react";
import AiPlayfulLightBackground from "@/components/dashboard/AiPlayfulLightBackground";
import OreGamifiedVisualBar from "@/components/ore/OreGamifiedVisualBar";
import { useOreChat } from "@/hooks/useOreChat";

export default function OreChatPage() {
  const {
    sessions,
    activeSessionId,
    activeSession,
    messages,
    isLoading,
    loadingStatusText,
    selectedTopic,
    setSelectedTopic,
    createNewSession,
    selectSession,
    deleteSession,
    sendMessage,
    clearCurrentSession,
    isHydrated,
  } = useOreChat();

  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Smooth auto-scroll to bottom whenever messages or loading state update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Diacritic character insertion into input field
  const handleInsertDiacritic = (char: string) => {
    setInputText((prev) => prev + char);
  };

  // Handle sending user input
  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || inputText;
    if (!textToSend.trim() || isLoading) return;

    if (!textOverride) setInputText("");
    await sendMessage(textToSend);
  };

  // Speech Synthesis for Yorùbá audio feedback
  const handleSpeakText = (id: string, text: string) => {
    if (speakingId === id) {
      window.speechSynthesis?.cancel();
      setSpeakingId(null);
      return;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onend = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Copy message text to clipboard
  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Voice recording simulation
  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      handleSend("Ẹ kú áárọ̀, báwo ni?");
    } else {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        handleSend("Báwo ni o ṣe wà?");
      }, 3000);
    }
  };

  const topicBadges = {
    conversation: { label: "Conversation", color: "bg-sky-100 text-sky-800 border-sky-300", icon: MessageSquare },
    grammar: { label: "Grammar & Tones", color: "bg-amber-100 text-amber-900 border-amber-300", icon: BookOpen },
    lore: { label: "Òwe Cultural Lore", color: "bg-emerald-100 text-emerald-800 border-emerald-300", icon: Globe },
  };

  return (
    <div className="relative min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col font-sans overflow-hidden pt-20 md:pt-24 pb-4">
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
                src="/mascots/Ore.png"
                alt="Ọ̀rẹ́ Mascot"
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
                  Ọ̀rẹ́ AI Tutor
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-extrabold uppercase">
                  Active
                </span>
              </div>
              <p className="text-[11px] md:text-xs text-slate-500 truncate max-w-[200px] sm:max-w-none">
                Yorùbá Speech, Tonemarks & Cultural Lore Engine
              </p>
            </div>
          </div>
        </div>

        {/* TOPIC MODE SELECTOR & HISTORY SIDEBAR TOGGLE */}
        <div className="flex items-center gap-2">
          {/* TOPIC SELECTOR DESKTOP */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
            <button
              onClick={() => setSelectedTopic("conversation")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedTopic === "conversation"
                  ? "bg-amber-400 text-slate-950 shadow-sm border border-amber-300"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <MessageSquare size={13} />
              <span>Conversation</span>
            </button>
            <button
              onClick={() => setSelectedTopic("grammar")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedTopic === "grammar"
                  ? "bg-amber-400 text-slate-950 shadow-sm border border-amber-300"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen size={13} />
              <span>Grammar & Tones</span>
            </button>
            <button
              onClick={() => setSelectedTopic("lore")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedTopic === "lore"
                  ? "bg-amber-400 text-slate-950 shadow-sm border border-amber-300"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe size={13} />
              <span>Òwe Lore</span>
            </button>
          </div>

          {/* PAST SESSIONS HISTORY BUTTON */}
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="px-3 md:px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-sm group active:scale-95"
            title="View Past Chat Sessions"
          >
            <History size={16} className="text-amber-500 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">History</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
              {sessions.length}
            </span>
          </button>
        </div>
      </header>

      {/* TOPIC SELECTOR FOR MOBILE / SMALL SCREENS */}
      <div className="lg:hidden max-w-7xl mx-auto w-full px-4 mt-3">
        <div className="flex items-center gap-1 bg-white/90 p-1.5 rounded-2xl border border-slate-200 text-xs overflow-x-auto shadow-sm">
          <button
            onClick={() => setSelectedTopic("conversation")}
            className={`flex-1 py-1.5 px-2 rounded-xl font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-all ${
              selectedTopic === "conversation"
                ? "bg-amber-400 text-slate-950 border border-amber-300 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <MessageSquare size={12} />
            <span>Conversation</span>
          </button>
          <button
            onClick={() => setSelectedTopic("grammar")}
            className={`flex-1 py-1.5 px-2 rounded-xl font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-all ${
              selectedTopic === "grammar"
                ? "bg-amber-400 text-slate-950 border border-amber-300 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <BookOpen size={12} />
            <span>Grammar</span>
          </button>
          <button
            onClick={() => setSelectedTopic("lore")}
            className={`flex-1 py-1.5 px-2 rounded-xl font-bold whitespace-nowrap flex items-center justify-center gap-1 transition-all ${
              selectedTopic === "lore"
                ? "bg-amber-400 text-slate-950 border border-amber-300 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Globe size={12} />
            <span>Lore</span>
          </button>
        </div>
      </div>

      {/* ANIMATED TYPING INDICATOR BUBBLE ABOVE MESSAGE AREA */}
      <AnimatePresence>
        {isLoading && (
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
                    Ọ̀rẹ́ AI is typing
                  </span>

                  {/* ANIMATED TYPING DOTS BUBBLE */}
                  <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.32s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.16s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                  </div>

                  <span className="hidden sm:inline text-xs text-slate-600 font-medium truncate max-w-xs">
                    {loadingStatusText || "Formulating Yorùbá response..."}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black uppercase tracking-wider hidden md:inline">
                  Processing
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black uppercase tracking-wider">
                  {selectedTopic}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CHAT MESSAGES AREA */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 md:px-12 py-6 max-w-5xl mx-auto w-full space-y-5">
        {/* GAMIFIED FLUENCY LEVEL & DAILY CONVERSATION QUEST BAR */}
        <OreGamifiedVisualBar onSelectPrompt={(prompt) => handleSend(prompt)} />

        {!isHydrated ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 text-sm gap-3">
            <Compass className="w-8 h-8 text-amber-500 animate-spin" />
            <p>Loading your Yorùbá chat sessions...</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`flex gap-3 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {/* AI BOT AVATAR */}
                {msg.sender === "ai" && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-400 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0 mt-1 border border-amber-300">
                    <Bot size={20} />
                  </div>
                )}

                {/* BUBBLE CONTENT */}
                <div
                  className={`max-w-[88%] md:max-w-[78%] rounded-3xl p-4 md:p-5 text-sm leading-relaxed shadow-sm border relative ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-br-none border-blue-500 shadow-md"
                      : "bg-white border-slate-200/90 text-slate-800 rounded-bl-none shadow-sm"
                  }`}
                >
                  <div className="whitespace-pre-wrap font-medium">{msg.text}</div>

                  {/* ACTION BAR FOR AI MESSAGES */}
                  {msg.sender === "ai" && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-slate-400">
                          {msg.timestamp}
                        </span>
                        {msg.category && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] uppercase font-bold text-amber-700 border border-slate-200">
                            {msg.category}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSpeakText(msg.id, msg.text)}
                          className={`p-1.5 rounded-xl transition-all ${
                            speakingId === msg.id
                              ? "bg-amber-400 text-slate-950 font-bold"
                              : "hover:bg-slate-100 text-slate-500 hover:text-slate-900"
                          }`}
                          title="Listen with Speech Synthesis"
                        >
                          <Volume2 size={15} />
                        </button>
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-all"
                          title="Copy text"
                        >
                          {copiedId === msg.id ? (
                            <Check size={15} className="text-emerald-600" />
                          ) : (
                            <Copy size={15} />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* USER AVATAR */}
                {msg.sender === "user" && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-black shadow-md shrink-0 mt-1">
                    <User size={18} />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {/* ENHANCED DESCRIPTIVE TYPING INDICATOR */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 justify-start"
          >
            <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center font-black shrink-0 animate-pulse">
              <Bot size={20} />
            </div>

            <div className="bg-white border border-amber-300 rounded-3xl px-5 py-3.5 text-xs text-slate-700 flex flex-col md:flex-row items-start md:items-center gap-2.5 shadow-md">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-bounce" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]" />
              </div>

              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-800">
                  {loadingStatusText || "Ọ̀rẹ́ is formulating Yorùbá response..."}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black uppercase tracking-wider shrink-0">
                  {selectedTopic}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* FOOTER & INPUT CONTROLS */}
      <footer className="relative z-20 bg-white/95 backdrop-blur-2xl border border-slate-200/90 px-4 md:px-12 py-3.5 space-y-3 max-w-5xl mx-auto w-full rounded-2xl md:rounded-3xl shadow-lg">
        {/* SUGGESTED QUICK PROMPT CHIPS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="text-slate-500 font-bold shrink-0 flex items-center gap-1 text-[11px]">
            <HelpCircle size={13} className="text-amber-500" /> Prompts:
          </span>
          <button
            onClick={() =>
              handleSend("How do I say 'Nice to meet you' in Yorùbá?")
            }
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-slate-700 hover:text-slate-950 whitespace-nowrap transition-all text-xs font-semibold"
          >
            &quot;Nice to meet you&quot; in Yorùbá
          </button>
          <button
            onClick={() =>
              handleSend("Explain the 3 Yorùbá tone marks (High, Mid, Low)")
            }
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-slate-700 hover:text-slate-950 whitespace-nowrap transition-all text-xs font-semibold"
          >
            Explain Tone Marks
          </button>
          <button
            onClick={() =>
              handleSend("Teach me a Yorùbá proverb with its lore")
            }
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-slate-700 hover:text-slate-950 whitespace-nowrap transition-all text-xs font-semibold"
          >
            Teach Yorùbá Proverb
          </button>
          <button
            onClick={() =>
              handleSend("Common Ọjà (Market) bargaining phrases")
            }
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-slate-700 hover:text-slate-950 whitespace-nowrap transition-all text-xs font-semibold"
          >
            Market Bargaining Phrases
          </button>
        </div>

        {/* YORÙBÁ DIACRITIC TONE TOOLBAR */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 no-scrollbar">
          <span className="text-[10px] font-extrabold text-amber-800 uppercase px-2 shrink-0 flex items-center gap-1">
            <Gem size={11} className="text-amber-500" /> Tones:
          </span>
          {["á", "à", "ẹ́", "ẹ̀", "ọ́", "ọ̀", "ṣ", "ń", "ǹ"].map((char) => (
            <button
              key={char}
              onClick={() => handleInsertDiacritic(char)}
              className="w-8 h-8 rounded-xl bg-white hover:bg-amber-400 hover:text-slate-950 text-slate-800 font-black text-xs transition-all shrink-0 flex items-center justify-center border border-slate-200 shadow-sm active:scale-95"
              title={`Insert ${char}`}
            >
              {char}
            </button>
          ))}
        </div>

        {/* INPUT BAR */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleToggleRecord}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm shrink-0 ${
              isRecording
                ? "bg-rose-500 text-white animate-pulse"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 border border-slate-200"
            }`}
            title={isRecording ? "Stop Recording" : "Voice Input Simulation"}
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your question or practice phrase in Yorùbá..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-amber-400 focus:bg-white transition-all shadow-sm"
          />

          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim() || isLoading}
            className="w-12 h-12 rounded-2xl bg-amber-400 hover:bg-yellow-300 text-slate-950 font-black flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md shrink-0 hover:scale-105 active:scale-95 border border-amber-300"
            title="Send Message"
          >
            <Send size={20} />
          </button>
        </div>
      </footer>

      {/* PAST CHAT SESSIONS SIDEBAR SLIDING SHEET */}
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
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-400 flex items-center justify-center border border-amber-300">
                    <History size={18} className="text-slate-950" />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-900">Ọ̀rẹ́ Chat History</h2>
                    <p className="text-[11px] text-slate-500">Saved sessions in local storage</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsHistoryOpen(false)}
                  className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-950 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* NEW SESSION BUTTON */}
              <div className="py-4">
                <button
                  onClick={() => {
                    createNewSession();
                    setIsHistoryOpen(false);
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition-all active:scale-98 border border-amber-300"
                >
                  <Plus size={18} />
                  <span>Start New Ọ̀rẹ́ Session</span>
                </button>
              </div>

              {/* SESSIONS LIST */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-2">
                {sessions.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No past chat sessions found. Start a new conversation!
                  </div>
                ) : (
                  sessions.map((sess) => {
                    const isActive = sess.id === activeSessionId;
                    const BadgeIcon = topicBadges[sess.topic || "conversation"].icon;

                    return (
                      <div
                        key={sess.id}
                        onClick={() => {
                          selectSession(sess.id);
                          setIsHistoryOpen(false);
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative group ${
                          isActive
                            ? "bg-amber-50/80 border-amber-400 shadow-sm ring-1 ring-amber-400/40"
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100/80"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xs font-bold text-slate-900 truncate group-hover:text-amber-800 transition-colors">
                              {sess.title}
                            </h3>

                            <div className="flex items-center gap-2 mt-2">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase border flex items-center gap-1 ${
                                  topicBadges[sess.topic || "conversation"].color
                                }`}
                              >
                                <BadgeIcon size={10} />
                                {topicBadges[sess.topic || "conversation"].label}
                              </span>

                              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                <Clock size={10} />
                                {sess.createdAt}
                              </span>
                            </div>
                          </div>

                          {/* DELETE SESSION BUTTON */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteSession(sess.id);
                            }}
                            className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-500 text-rose-600 hover:text-white transition-all opacity-70 group-hover:opacity-100"
                            title="Delete Session"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* FOOTER ACTIONS */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <button
                  onClick={clearCurrentSession}
                  className="text-xs text-slate-600 hover:text-rose-600 font-semibold transition-colors flex items-center gap-1"
                >
                  <RotateCcw size={12} />
                  <span>Clear Current Session</span>
                </button>

                <span className="text-[10px] text-slate-600 font-bold">
                  {sessions.length} Session{sessions.length === 1 ? "" : "s"}
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
