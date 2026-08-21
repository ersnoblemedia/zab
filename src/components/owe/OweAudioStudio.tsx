"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Crown,
  History,
  Trash2,
  Copy,
  Check,
  Zap,
  HelpCircle,
  Sliders,
  RotateCcw,
  Music,
  MessageSquare,
  Wand2,
} from "lucide-react";
import { useOweTTS, PRESET_OWE_PHRASES, OweHistoryItem } from "@/hooks/useOweTTS";

export default function OweAudioStudio() {
  const {
    inputText,
    setInputText,
    toneMarkedText,
    setToneMarkedText,
    useToneMarked,
    setUseToneMarked,
    selectedVoice,
    setSelectedVoice,
    speechRate,
    setSpeechRate,
    isProcessingTone,
    isSpeaking,
    phoneticGuide,
    englishTranslation,
    culturalNote,
    history,
    isHydrated,
    handleAddToneMarks,
    handleSpeak,
    handleStop,
    handleSelectPreset,
    clearHistory,
    deleteHistoryItem,
  } = useOweTTS();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const DIACRITIC_KEYS = [
    "á", "à", "é", "è", "ẹ", "ẹ́", "ẹ̀", "í", "ì", "ó", "ò", "ọ", "ọ́", "ọ̀", "ṣ", "ú", "ù", "ń", "ǹ",
  ];

  const handleInsertDiacritic = (char: string) => {
    setInputText((prev) => prev + char);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
              Òwe Speech Lab
            </span>
            <span className="text-xs text-slate-500">Custom Text-to-Speech & Tone Marking</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Synthesize Any Yorùbá Text with Native Tones
          </h2>
        </div>

        <button
          onClick={() => setIsHistoryOpen(!isHistoryOpen)}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-2 self-start sm:self-auto shadow-sm"
        >
          <History size={15} className="text-amber-500" />
          <span>Speech History ({history.length})</span>
        </button>
      </div>

      {/* QUICK PRESETS PILLS */}
      <div className="space-y-2">
        <label className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <MessageSquare size={14} className="text-amber-600" />
          <span>Try Common Everyday Expressions:</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESET_OWE_PHRASES.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectPreset(preset)}
              className="px-3.5 py-2 rounded-2xl bg-white hover:bg-amber-100 text-xs text-slate-900 border-2 border-amber-200 hover:border-amber-400 transition-all text-left shadow-xs flex items-center gap-1.5 font-medium"
            >
              <span className="font-black text-amber-950">{preset.toneMarked}</span>
              <span className="text-[11px] text-slate-600 font-bold">({preset.english})</span>
            </button>
          ))}
        </div>
      </div>

      {/* WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: INPUT & DIACRITIC KEYBOARD (7 COLS) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-amber-200/90 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800">
                Source Text (Type or Paste Yorùbá Text):
              </label>
              <span className="text-xs font-mono font-bold text-slate-500">{inputText.length} chars</span>
            </div>

            <textarea
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Bawo ni o se wa? or E kaabo si ile wa..."
              className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-amber-400 transition-colors shadow-inner"
            />

            {/* DIACRITIC ACCENT KEYBOARD */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-black text-slate-700">
                <span>Yorùbá Diacritic Keyboard:</span>
                <span className="text-amber-900 font-bold bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">Tap to insert diacritic</span>
              </div>
              <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-amber-50/60 border-2 border-amber-200">
                {DIACRITIC_KEYS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleInsertDiacritic(char)}
                    className="w-9 h-9 rounded-xl bg-white hover:bg-amber-400 hover:text-slate-950 text-slate-900 font-mono font-black text-sm transition-all border border-amber-300 flex items-center justify-center shadow-xs hover:scale-105"
                  >
                    {char}
                  </button>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS: AUTO TONE MARKS & SYNTHESIZE */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => handleAddToneMarks()}
                disabled={isProcessingTone || !inputText.trim()}
                className="flex-1 py-4 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-950 font-black text-xs uppercase tracking-wider border-2 border-sky-300 transition-all flex items-center justify-center gap-2 disabled:opacity-40 shadow-xs"
              >
                <Wand2 size={16} className="text-sky-700" />
                <span>{isProcessingTone ? "Marking Tones..." : "AI Auto-Tone Marker"}</span>
              </button>

              <button
                onClick={() => handleSpeak()}
                disabled={!inputText.trim()}
                className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-40 border-2 ${
                  isSpeaking
                    ? "bg-rose-500 text-white animate-pulse border-rose-400"
                    : "bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 border-amber-400"
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Pause size={16} />
                    <span>Stop Speech</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={18} />
                    <span>Synthesize & Speak</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SPEECH CONTROLS & TONAL OUTPUT (5 COLS) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-amber-200/90 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <Sliders size={16} className="text-amber-600" />
                <span>Voice & Speech Controls</span>
              </h3>
              {isSpeaking && (
                <span className="flex items-center gap-1 text-[11px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Active Audio
                </span>
              )}
            </div>

            {/* VOICE SELECTOR */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-800">
                Select Native Yorùbá Voice:
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: "sade", name: "Ṣadé", desc: "Warm Female" },
                  { id: "ayo", name: "Ayọ̀", desc: "Articulate Male" },
                  { id: "bisi", name: "Bísí", desc: "Expressive Tale" },
                  { id: "tunde", name: "Túndé", desc: "Elder Wisdom" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVoice(v.id as any)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all shadow-xs ${
                      selectedVoice === v.id
                        ? "bg-amber-300 text-slate-950 border-amber-500 font-black shadow-md scale-105"
                        : "bg-slate-50 hover:bg-amber-50 text-slate-800 border-slate-200"
                    }`}
                  >
                    <div className="text-xs font-black">
                      {v.name}
                    </div>
                    <div className={`text-[10px] ${selectedVoice === v.id ? "text-slate-950 font-bold" : "text-slate-500 font-medium"}`}>
                      {v.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* SPEED SLIDER */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-black text-slate-800">
                <span>Playback Cadence / Speed:</span>
                <span className="text-amber-900 font-mono bg-amber-100 px-2 py-0.5 rounded-md border border-amber-300">{speechRate}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.1"
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="w-full accent-amber-500 bg-slate-200 rounded-lg cursor-pointer h-2.5"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>0.5x (Slow Learner)</span>
                <span>1.0x (Natural)</span>
                <span>1.5x (Fast)</span>
              </div>
            </div>

            {/* TONE-MARKED OUTPUT BOX */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50/60 border-2 border-amber-300 space-y-2 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                  Tone-Marked Result
                </span>
                <button
                  onClick={() => handleCopy(toneMarkedText || inputText)}
                  className="text-xs text-slate-700 hover:text-slate-950 flex items-center gap-1 font-bold bg-white px-2 py-1 rounded-lg border border-slate-200 shadow-xs"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <p className="text-base sm:text-lg font-black text-slate-950 leading-relaxed">
                {toneMarkedText || inputText || "Type your Yorùbá text to see tone diacritics here..."}
              </p>

              {englishTranslation && (
                <p className="text-xs text-slate-700 font-semibold italic border-t border-amber-200 pt-2">
                  Translation: &quot;{englishTranslation}&quot;
                </p>
              )}

              {phoneticGuide && (
                <p className="text-xs text-emerald-900 font-mono font-black bg-emerald-100/90 p-2 rounded-xl border border-emerald-300 flex items-center gap-1.5">
                  <Music size={13} className="text-emerald-700 shrink-0" />
                  <span>{phoneticGuide}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* RECENT SPEECH HISTORY DRAWER */}
      <AnimatePresence>
        {isHistoryOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <History size={16} className="text-amber-500" />
                  <span>Recent Synthesized History</span>
                </h3>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-xs text-rose-600 hover:text-rose-700 flex items-center gap-1 font-bold"
                  >
                    <Trash2 size={13} />
                    <span>Clear All</span>
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No synthesized items yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                          <span className="capitalize font-bold">{item.voice} Voice</span>
                          <button
                            onClick={() => deleteHistoryItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 text-sm font-bold"
                          >
                            &times;
                          </button>
                        </div>
                        <p className="text-sm font-black text-amber-800">{item.toneMarkedText}</p>
                        {item.englishTranslation && (
                          <p className="text-xs text-slate-600 italic">{item.englishTranslation}</p>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setInputText(item.originalText);
                          setToneMarkedText(item.toneMarkedText);
                        }}
                        className="w-full py-1.5 rounded-lg bg-white hover:bg-amber-400 hover:text-slate-950 text-slate-700 font-bold text-xs transition-colors text-center mt-2 border border-slate-200 shadow-sm"
                      >
                        Load to Studio
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
