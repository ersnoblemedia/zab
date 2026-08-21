"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  BookOpen,
  Award,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Zap,
  Info,
  Crown,
  Layers,
  Check,
  Music,
  HeartHandshake,
  UserCheck,
  Feather,
  Mic,
  Compass,
} from "lucide-react";
import { PremiumScrollControls } from "@/components/ui/PremiumScrollControls";
import { OweStory, OweStorySentence, OweVocabWord } from "@/types/owe";
import { OWE_STORIES } from "@/data/oweStories";
import { playTonePitch, playSuccessChime } from "@/lib/oweAudio";

interface OweStoryVaultProps {
  customStories?: OweStory[];
  onSelectSentenceForStudio?: (text: string) => void;
}

export default function OweStoryVault({ customStories = [], onSelectSentenceForStudio }: OweStoryVaultProps) {
  const allStories = [...customStories, ...OWE_STORIES];
  const [selectedStory, setSelectedStory] = useState<OweStory>(allStories[0]);
  const [selectedAudience, setSelectedAudience] = useState<string>("all");
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [isPlayingFullStory, setIsPlayingFullStory] = useState(false);
  const [isSpeakingSentence, setIsSpeakingSentence] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<"sade" | "ayo" | "bisi" | "tunde">("sade");
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [viewMode, setViewMode] = useState<"bilingual" | "yoruba_only" | "phonetic">("bilingual");
  const [showVocab, setShowVocab] = useState(false);
  
  // Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [earnedXp, setEarnedXp] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const playTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) synthRef.current.cancel();
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
    };
  }, []);

  // When story changes, reset index and quiz
  const handleSelectStory = (story: OweStory) => {
    if (synthRef.current) synthRef.current.cancel();
    if (playTimerRef.current) clearTimeout(playTimerRef.current);
    setIsPlayingFullStory(false);
    setIsSpeakingSentence(null);
    setSelectedStory(story);
    setActiveSentenceIndex(0);
    setSelectedQuizAnswer(null);
    setQuizSubmitted(false);
    setEarnedXp(false);
  };

  // Speak single sentence
  const speakSentence = (sentence: OweStorySentence, onFinish?: () => void) => {
    if (!synthRef.current) {
      if (onFinish) onFinish();
      return;
    }

    synthRef.current.cancel();
    setIsSpeakingSentence(sentence.id);

    const utterance = new SpeechSynthesisUtterance(sentence.toneMarked || sentence.yoruba);
    utterance.rate = playbackSpeed;

    // Character voice personality
    if (sentence.speaker === "ijapa") {
      utterance.pitch = 1.4; // Squeaky, witty
    } else if (sentence.speaker === "elder" || selectedVoice === "tunde") {
      utterance.pitch = 0.8; // Deep, slow
    } else if (selectedVoice === "sade") {
      utterance.pitch = 1.15; // Warm female
    } else if (selectedVoice === "bisi") {
      utterance.pitch = 1.3; // Expressive
    } else {
      utterance.pitch = 1.0;
    }

    // Try finding African/Yoruba accent if available in browser
    const voices = synthRef.current.getVoices();
    const yrVoice = voices.find(
      (v) => v.lang.includes("yo") || v.lang.includes("ng") || v.name.toLowerCase().includes("africa")
    );
    if (yrVoice) utterance.voice = yrVoice;

    utterance.onend = () => {
      setIsSpeakingSentence(null);
      if (onFinish) onFinish();
    };

    utterance.onerror = () => {
      setIsSpeakingSentence(null);
      if (onFinish) onFinish();
    };

    synthRef.current.speak(utterance);
  };

  // Play full story sequentially
  const handlePlayFullStory = () => {
    if (isPlayingFullStory) {
      if (synthRef.current) synthRef.current.cancel();
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
      setIsPlayingFullStory(false);
      setIsSpeakingSentence(null);
      return;
    }

    setIsPlayingFullStory(true);
    playFromIndex(activeSentenceIndex);
  };

  const playFromIndex = (index: number) => {
    if (index >= selectedStory.sentences.length) {
      setIsPlayingFullStory(false);
      setIsSpeakingSentence(null);
      setActiveSentenceIndex(0);
      return;
    }

    setActiveSentenceIndex(index);
    const sentence = selectedStory.sentences[index];

    speakSentence(sentence, () => {
      // Pause between sentences for natural story breathing
      playTimerRef.current = setTimeout(() => {
        playFromIndex(index + 1);
      }, 1000);
    });
  };

  const handleQuizSubmit = () => {
    if (selectedQuizAnswer === null) return;
    setQuizSubmitted(true);
    if (selectedQuizAnswer === selectedStory.quiz.correctIndex) {
      playSuccessChime();
      setEarnedXp(true);
    }
  };

  const filteredStories = allStories.filter((s) => {
    if (selectedAudience === "all") return true;
    if (selectedAudience === "children") return s.targetAudience === "children" || s.category === "kids";
    if (selectedAudience === "youth") return s.targetAudience === "youth" || s.category === "lore";
    if (selectedAudience === "partner") return s.targetAudience === "partner" || s.category === "family";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* AUDIENCE SELECTOR PILLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
              Story-Based Learning
            </span>
            <span className="text-xs text-slate-500">Àlọ́ Ìtàn & Folktales</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Listen, Absorb & Immerse in Yorùbá Folktales
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Stories" },
            { id: "children", label: "Kids & Bedtime" },
            { id: "youth", label: "Heritage & Wisdom" },
            { id: "partner", label: "Family & In-Laws" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedAudience(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all border shadow-sm ${
                selectedAudience === tab.id
                  ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md"
                  : "bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-950 border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* STORY CAROUSEL PICKER WITH CONTRASTING THEMED CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStories.map((story, index) => {
          const isSelected = selectedStory.id === story.id;
          
          // Thematic color variations per story archetype
          const themes = [
            { 
              bg: isSelected ? "bg-amber-100/90 border-amber-400 ring-2 ring-amber-400/30" : "bg-white hover:bg-amber-50/70 border-amber-200 hover:border-amber-400",
              badge: "bg-amber-200 text-amber-950 border-amber-400",
              icon: BookOpen,
              titleColor: isSelected ? "text-amber-950" : "text-slate-900 group-hover:text-amber-800"
            },
            { 
              bg: isSelected ? "bg-indigo-100/90 border-indigo-400 ring-2 ring-indigo-400/30" : "bg-white hover:bg-indigo-50/70 border-indigo-200 hover:border-indigo-400",
              badge: "bg-indigo-200 text-indigo-950 border-indigo-400",
              icon: Crown,
              titleColor: isSelected ? "text-indigo-950" : "text-slate-900 group-hover:text-indigo-800"
            },
            { 
              bg: isSelected ? "bg-rose-100/90 border-rose-400 ring-2 ring-rose-400/30" : "bg-white hover:bg-rose-50/70 border-rose-200 hover:border-rose-400",
              badge: "bg-rose-200 text-rose-950 border-rose-400",
              icon: HeartHandshake,
              titleColor: isSelected ? "text-rose-950" : "text-slate-900 group-hover:text-rose-800"
            },
            { 
              bg: isSelected ? "bg-emerald-100/90 border-emerald-400 ring-2 ring-emerald-400/30" : "bg-white hover:bg-emerald-50/70 border-emerald-200 hover:border-emerald-400",
              badge: "bg-emerald-200 text-emerald-950 border-emerald-400",
              icon: Compass,
              titleColor: isSelected ? "text-emerald-950" : "text-slate-900 group-hover:text-emerald-800"
            }
          ];
          const theme = themes[index % themes.length];
          const ThemeIcon = theme.icon;

          return (
            <div
              key={story.id}
              onClick={() => handleSelectStory(story)}
              className={`group p-5 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 ${theme.bg}`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-xs flex items-center gap-1.5 ${theme.badge}`}>
                    <ThemeIcon size={11} className="shrink-0" />
                    <span>{story.tag}</span>
                  </span>
                  <span className="text-[10px] font-black text-amber-900 bg-amber-100/90 px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                    <Zap size={10} className="text-amber-600 fill-amber-600" />
                    +{story.xpReward} XP
                  </span>
                </div>

                <h3 className={`text-base font-black tracking-tight leading-snug ${theme.titleColor}`}>
                  {story.titleYoruba}
                </h3>
                <p className="text-xs text-slate-600 font-bold italic">
                  {story.titleEnglish}
                </p>
                <p className="text-[11px] text-slate-700 line-clamp-2 leading-relaxed font-medium">
                  {story.synopsis}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs font-black text-slate-900">
                <span className="flex items-center gap-1 text-[11px] text-slate-600">
                  <BookOpen size={13} className="text-amber-600" />
                  {story.sentences.length} lines
                </span>
                <span className="flex items-center gap-1 text-[11px] font-black text-amber-800 group-hover:translate-x-0.5 transition-transform">
                  {isSelected ? "Now Reading" : "Read & Listen"} &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ACTIVE STORY IMMERSION THEATER */}
      <div className="rounded-3xl bg-white border-2 border-amber-200/90 p-5 sm:p-8 shadow-lg space-y-6 relative overflow-hidden">
        {/* TOP GLOW */}
        <div className="absolute top-0 right-1/4 w-96 h-32 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

        {/* CALL AND RESPONSE STORY BANNER */}
        {selectedStory.callAndResponse && (
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 border-2 border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-lg shrink-0 shadow-md border-2 border-amber-500">
                Àlọ́!
              </div>
              <div>
                <div className="text-xs font-black text-amber-950 uppercase tracking-wider">
                  Story Call & Response (Traditional Opening Chorus)
                </div>
                <div className="text-sm sm:text-base font-black text-slate-950">
                  Storyteller: <span className="text-amber-900 underline decoration-amber-400">{selectedStory.callAndResponse.call}</span> &bull; Listeners: <span className="text-amber-950 underline decoration-amber-400">{selectedStory.callAndResponse.response}</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-amber-950 max-w-xs italic font-bold bg-white/70 p-2 rounded-xl border border-amber-300">
              &quot;{selectedStory.callAndResponse.meaning}&quot;
            </p>
          </div>
        )}

        {/* STORY HEADER & MASTER AUDIO CONTROLS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b-2 border-amber-100">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-amber-950 bg-amber-200/80 px-3 py-1 rounded-full border border-amber-400 shadow-xs">
                {selectedStory.tag}
              </span>
              <span className="text-xs text-slate-700 font-bold bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                Level: <span className="capitalize font-black text-slate-950">{selectedStory.difficulty}</span> &bull; ~{selectedStory.durationMinutes} mins
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {selectedStory.titleYoruba}
            </h1>
            <p className="text-sm font-bold text-amber-800 italic">
              {selectedStory.titleEnglish}
            </p>
          </div>

          {/* MASTER AUDIO CONTROLS */}
          <div className="flex flex-wrap items-center gap-3 bg-amber-50/80 p-3 rounded-2xl border-2 border-amber-200 shadow-sm">
            {/* PLAY FULL STORY BUTTON */}
            <button
              onClick={handlePlayFullStory}
              className={`px-5 py-3 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-md border-2 ${
                isPlayingFullStory
                  ? "bg-rose-500 hover:bg-rose-600 text-white animate-pulse border-rose-400"
                  : "bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 border-amber-400"
              }`}
            >
              {isPlayingFullStory ? (
                <>
                  <Pause size={16} />
                  <span>Pause Story</span>
                </>
              ) : (
                <>
                  <Play size={16} className="fill-slate-950" />
                  <span>Play Entire Story</span>
                </>
              )}
            </button>

            {/* PREV / NEXT SENTENCE */}
            <PremiumScrollControls
              onScrollLeft={() => {
                const prev = Math.max(0, activeSentenceIndex - 1);
                setActiveSentenceIndex(prev);
                speakSentence(selectedStory.sentences[prev]);
              }}
              onScrollRight={() => {
                const next = Math.min(selectedStory.sentences.length - 1, activeSentenceIndex + 1);
                setActiveSentenceIndex(next);
                speakSentence(selectedStory.sentences[next]);
              }}
              canScrollLeft={activeSentenceIndex > 0}
              canScrollRight={activeSentenceIndex < selectedStory.sentences.length - 1}
              variant="light"
              size="md"
              counter={`${activeSentenceIndex + 1}/${selectedStory.sentences.length}`}
              leftAriaLabel="Previous Sentence"
              rightAriaLabel="Next Sentence"
            />

            {/* SPEED SELECTOR */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-amber-200 shadow-sm">
              {[0.75, 1.0, 1.25].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all ${
                    playbackSpeed === speed
                      ? "bg-amber-400 text-slate-950 shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            {/* VIEW MODE TOGGLE */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-amber-200 shadow-sm">
              <button
                onClick={() => setViewMode("bilingual")}
                className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                  viewMode === "bilingual" ? "bg-sky-500 text-white shadow-xs" : "text-slate-700"
                }`}
              >
                Dual
              </button>
              <button
                onClick={() => setViewMode("yoruba_only")}
                className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                  viewMode === "yoruba_only" ? "bg-amber-400 text-slate-950 shadow-xs" : "text-slate-700"
                }`}
                title="Immersion Mode: Yorùbá Only"
              >
                Immersion
              </button>
              <button
                onClick={() => setViewMode("phonetic")}
                className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                  viewMode === "phonetic" ? "bg-emerald-500 text-white shadow-xs" : "text-slate-700"
                }`}
                title="Phonetic Do-Re-Mi Guide"
              >
                Phonetic
              </button>
            </div>
          </div>
        </div>

        {/* SENTENCES STORY READER (KARAOKE-STYLE INTERACTIVE HIGHLIGHT WITH SPEAKER CARDS) */}
        <div className="space-y-4">
          {selectedStory.sentences.map((sentence, idx) => {
            const isActive = activeSentenceIndex === idx;
            const isSpeaking = isSpeakingSentence === sentence.id;

            // Speaker color identity
            const getSpeakerBadge = (speaker?: string) => {
              switch (speaker) {
                case "ijapa":
                  return { name: "Ìjàpá (Tortoise)", icon: Feather, color: "bg-orange-100 text-orange-950 border-orange-300" };
                case "elder":
                  return { name: "Agbà (Elder)", icon: UserCheck, color: "bg-emerald-100 text-emerald-950 border-emerald-300" };
                case "king":
                  return { name: "Ọba (King)", icon: Crown, color: "bg-purple-100 text-purple-950 border-purple-300" };
                case "akande":
                  return { name: "Àkàndé (Groom)", icon: HeartHandshake, color: "bg-teal-100 text-teal-950 border-teal-300" };
                default:
                  return { name: "Akéwì (Narrator)", icon: Mic, color: "bg-amber-100 text-amber-950 border-amber-300" };
              }
            };
            const speakerInfo = getSpeakerBadge(sentence.speaker);
            const SpeakerIcon = speakerInfo.icon;

            return (
              <motion.div
                key={sentence.id}
                onClick={() => {
                  setActiveSentenceIndex(idx);
                  speakSentence(sentence);
                }}
                whileHover={{ scale: 1.005 }}
                className={`p-5 rounded-3xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                  isActive
                    ? "bg-amber-100/80 border-amber-400 shadow-md ring-2 ring-amber-300"
                    : "bg-white hover:bg-amber-50/40 border-slate-200 hover:border-amber-300 shadow-xs"
                }`}
              >
                {/* PLAY / LINE NUMBER BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSentenceIndex(idx);
                    speakSentence(sentence);
                  }}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-black text-xs transition-all shadow-sm mt-0.5 border-2 ${
                    isSpeaking
                      ? "bg-amber-400 text-slate-950 animate-bounce border-amber-500 scale-110"
                      : isActive
                      ? "bg-amber-400 text-slate-950 border-amber-400"
                      : "bg-slate-100 text-slate-700 hover:bg-amber-300 hover:text-slate-950 border-slate-200"
                  }`}
                  title="Click to speak this sentence"
                >
                  {isSpeaking ? <Volume2 size={18} /> : <Play size={15} className={isActive ? "fill-slate-950" : ""} />}
                </button>

                {/* TEXT CONTENT */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${speakerInfo.color}`}>
                      <SpeakerIcon size={11} className="shrink-0" />
                      <span>{speakerInfo.name}</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      Line {idx + 1}
                    </span>
                  </div>

                  {/* YORUBA TONE MARKED TEXT */}
                  <div className={`text-base sm:text-xl font-black tracking-tight leading-relaxed ${
                    isActive ? "text-amber-950" : "text-slate-900"
                  }`}>
                    {sentence.toneMarked || sentence.yoruba}
                  </div>

                  {/* ENGLISH TRANSLATION */}
                  {viewMode === "bilingual" && (
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed italic bg-white/70 p-2 rounded-xl border border-slate-200/80">
                      &quot;{sentence.english}&quot;
                    </p>
                  )}

                  {/* PHONETIC GUIDE */}
                  {viewMode === "phonetic" && (
                    <p className="text-xs text-emerald-900 font-mono font-bold bg-emerald-50 p-2 rounded-xl border border-emerald-200 flex items-center gap-1.5">
                      <Music size={13} className="text-emerald-700 shrink-0" />
                      <span>{sentence.phonetic}</span>
                    </p>
                  )}

                  {/* CULTURAL CONTEXT / SPEAKER BADGE */}
                  {sentence.culturalNote && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-sky-950 font-bold bg-sky-100/90 px-3 py-1 rounded-xl border border-sky-300 mt-1">
                      <Info size={13} className="shrink-0 text-sky-700" />
                      <span>{sentence.culturalNote}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MORAL & CULTURAL WISDOM BOX - HIGH CONTRAST GOLDEN EMBOSSED CARD */}
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-100 via-yellow-100 to-amber-200 border-2 border-amber-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-950">
              <Crown size={18} className="text-amber-700" />
              <span>Òwe&apos;s Cultural Wisdom & Moral (Ẹ̀kọ́ Ìtàn)</span>
            </div>
            <p className="text-xs sm:text-base text-slate-950 font-black leading-relaxed">
              {selectedStory.culturalMoral}
            </p>
          </div>

          <button
            onClick={() => setShowVocab(!showVocab)}
            className="px-4 py-2.5 rounded-2xl bg-white hover:bg-amber-50 text-amber-950 font-black text-xs border-2 border-amber-300 transition-all shrink-0 flex items-center gap-2 shadow-sm"
          >
            <BookOpen size={15} className="text-amber-700" />
            <span>{showVocab ? "Hide" : "View"} Key Words ({selectedStory.vocabulary.length})</span>
          </button>
        </div>

        {/* VOCABULARY DRAWER */}
        <AnimatePresence>
          {showVocab && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-6 rounded-3xl bg-gradient-to-br from-white to-amber-50/50 border-2 border-amber-200 space-y-4 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <BookOpen size={16} className="text-amber-600" />
                  <span>Key Story Vocabulary & Do-Re-Mi Tone Melodies</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {selectedStory.vocabulary.map((vocab, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-white border-2 border-amber-200/80 hover:border-amber-400 transition-all space-y-1.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-amber-950 text-base">{vocab.yoruba}</span>
                        <button
                          onClick={() => {
                            if (synthRef.current) {
                              synthRef.current.cancel();
                              const u = new SpeechSynthesisUtterance(vocab.yoruba);
                              synthRef.current.speak(u);
                            }
                          }}
                          className="p-1.5 rounded-xl bg-amber-200 text-amber-950 hover:bg-amber-400 transition-colors shadow-xs"
                          title="Listen to word"
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                      <p className="text-xs font-bold text-slate-800">{vocab.english}</p>
                      <span className="text-[11px] font-mono font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1 w-fit">
                        <Music size={11} className="text-emerald-700" />
                        <span>{vocab.toneMelody}</span>
                      </span>
                      <p className="text-[11px] text-slate-600 italic font-medium">{vocab.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* INTERACTIVE COMPREHENSION QUIZ - VIBRANT ARCADE CARD */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-sky-50 via-indigo-50/40 to-amber-50/50 border-2 border-indigo-200/90 space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-black text-sm shadow-sm">
                ?
              </div>
              <h4 className="text-sm font-black text-slate-950">
                Comprehension Check: Test Your Listening Ear
              </h4>
            </div>
            <span className="text-xs font-black text-indigo-950 bg-indigo-200 px-3 py-1 rounded-full border border-indigo-300">
              +{selectedStory.xpReward} XP Reward
            </span>
          </div>

          <p className="text-base font-black text-slate-900">
            {selectedStory.quiz.question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedStory.quiz.options.map((opt, optIdx) => {
              const isSelected = selectedQuizAnswer === optIdx;
              const isCorrect = optIdx === selectedStory.quiz.correctIndex;

              let btnStyle = "bg-white hover:bg-indigo-50/60 border-slate-200 hover:border-indigo-300 text-slate-800 font-bold";
              if (quizSubmitted) {
                if (isCorrect) {
                  btnStyle = "bg-emerald-200 border-emerald-400 text-emerald-950 font-black shadow-md ring-2 ring-emerald-300";
                } else if (isSelected && !isCorrect) {
                  btnStyle = "bg-rose-200 border-rose-400 text-rose-950 font-black shadow-md ring-2 ring-rose-300";
                }
              } else if (isSelected) {
                btnStyle = "bg-amber-200 border-amber-400 text-amber-950 font-black shadow-md ring-2 ring-amber-300";
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => {
                    if (!quizSubmitted) setSelectedQuizAnswer(optIdx);
                  }}
                  className={`p-4 rounded-2xl border-2 text-left text-xs sm:text-sm transition-all flex items-center justify-between shadow-xs ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {quizSubmitted && isCorrect && <CheckCircle2 size={18} className="text-emerald-700 shrink-0" />}
                  {quizSubmitted && isSelected && !isCorrect && <XCircle size={18} className="text-rose-700 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* SUBMIT OR FEEDBACK */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            {!quizSubmitted ? (
              <button
                onClick={handleQuizSubmit}
                disabled={selectedQuizAnswer === null}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-md border-2 border-amber-400"
              >
                Submit Answer
              </button>
            ) : (
              <div className="w-full space-y-3">
                <div className={`p-4 rounded-2xl text-xs font-semibold border-2 ${
                  earnedXp ? "bg-emerald-100 border-emerald-400 text-emerald-950 shadow-sm" : "bg-rose-100 border-rose-400 text-rose-950 shadow-sm"
                }`}>
                  <p className="font-black text-sm mb-1 flex items-center gap-1.5">
                    {earnedXp && <CheckCircle2 size={16} className="text-emerald-700" />}
                    <span>{earnedXp ? "Ẹ kú iṣẹ́! Perfect Listening Comprehension!" : "Almost! Review the story moral:"}</span>
                  </p>
                  <p className="text-slate-800 font-medium">{selectedStory.quiz.explanation}</p>
                </div>

                <button
                  onClick={() => {
                    setQuizSubmitted(false);
                    setSelectedQuizAnswer(null);
                    setEarnedXp(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-black transition-all flex items-center gap-1.5 border border-slate-300 shadow-sm"
                >
                  <RotateCcw size={14} />
                  <span>Try Again</span>
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
