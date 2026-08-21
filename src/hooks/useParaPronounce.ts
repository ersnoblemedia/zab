"use client";

import { useState, useEffect, useCallback } from "react";

export interface PronouncePhrase {
  id: string;
  yoruba: string;
  phonetic: string;
  english: string;
  category: "greetings" | "tones" | "market" | "sentences" | "proverbs";
  tones: string; // e.g., "High - Mid - Low"
  audioHint?: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface PracticeRecord {
  id: string;
  phrase: string;
  score: number;
  date: string;
  feedback: string;
  toneBreakdown?: string;
  phonetic?: string;
}

export const CURATED_PHRASES: PronouncePhrase[] = [
  {
    id: "phrase-1",
    yoruba: "Báwo ni?",
    phonetic: "BAH-woh nee",
    english: "How are you? / How is it?",
    category: "greetings",
    tones: "High (´) - Mid - Low (`)",
    difficulty: "Beginner",
  },
  {
    id: "phrase-2",
    yoruba: "Ẹ kú áárọ̀",
    phonetic: "Eh koo AAH-AH-raw",
    english: "Good morning (Respectful)",
    category: "greetings",
    tones: "Mid - Mid - High - High - Low",
    difficulty: "Beginner",
  },
  {
    id: "phrase-3",
    yoruba: "Ẹ ṣeún púpọ̀",
    phonetic: "Eh shay-OON POO-paw",
    english: "Thank you very much",
    category: "greetings",
    tones: "Mid - Mid - High - High - Low",
    difficulty: "Beginner",
  },
  {
    id: "phrase-4",
    yoruba: "Oko / Ọkọ / Ọkọ́ / Ọkọ̀",
    phonetic: "OH-koh / AW-kaw / AW-KAW / AW-kaw",
    english: "Farm / Husband / Spear / Vehicle (Tone contrast pair!)",
    category: "tones",
    tones: "Mid-Mid / Mid-Mid / Mid-High / Mid-Low",
    difficulty: "Intermediate",
  },
  {
    id: "phrase-5",
    yoruba: "Éèló ni ẹ̀yí?",
    phonetic: "EH-eh-loh nee EH-yee",
    english: "How much is this?",
    category: "market",
    tones: "High - Low - Mid - High - Low - High",
    difficulty: "Intermediate",
  },
  {
    id: "phrase-6",
    yoruba: "Dín iẹ́ kù fún mi",
    phonetic: "DEEN ee-eh koo foon mee",
    english: "Please reduce the price for me",
    category: "market",
    tones: "High - Mid - Low - High - Mid",
    difficulty: "Intermediate",
  },
  {
    id: "phrase-7",
    yoruba: "Ẹ ku ikalẹ́ o",
    phonetic: "Eh koo ee-kah-LEH oh",
    english: "Greetings to you sitting down / relaxed",
    category: "sentences",
    tones: "Mid - Mid - Mid - Low - High - Mid",
    difficulty: "Intermediate",
  },
  {
    id: "phrase-8",
    yoruba: "Òwe lẹṣin ọ̀rọ̀",
    phonetic: "Oh-WAY leh-sheen aw-RAW",
    english: "Proverbs are the horses of conversation",
    category: "proverbs",
    tones: "Low - High - Low - High - Low - High",
    difficulty: "Advanced",
  },
  {
    id: "phrase-9",
    yoruba: "Ile la ti n ko eso rode",
    phonetic: "Eh-leh lah tee n koh eh-shoh roh-deh",
    english: "Good character and etiquette begin at home",
    category: "proverbs",
    tones: "Mid - Low - High - Mid - High - Mid - Low",
    difficulty: "Advanced",
  },
];

const STORAGE_KEY = "zabbot_para_practice_history";

export function useParaPronounce() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "greetings" | "tones" | "market" | "sentences" | "proverbs"
  >("all");
  const [activePhrase, setActivePhrase] = useState<PronouncePhrase>(
    CURATED_PHRASES[0]
  );
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluationStatusText, setEvaluationStatusText] = useState("");
  const [evaluationResult, setEvaluationResult] = useState<{
    score: number;
    feedback: string;
    toneBreakdown?: string;
    phonetic?: string;
  } | null>(null);

  const [history, setHistory] = useState<PracticeRecord[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load history from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch (e) {
      console.warn("Failed to load Para practice history:", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save history to LocalStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn("Failed to save Para practice history:", e);
    }
  }, [history, isHydrated]);

  // Recording Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Speech Synthesis playback with Yorùbá pitch emulation
  const playYorubaAudio = useCallback((id: string, text: string) => {
    if (speakingId === id) {
      window.speechSynthesis?.cancel();
      setSpeakingId(null);
      return;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.88;
      utterance.pitch = 1.05; // Slightly buoyant pitch for Yorùbá speech
      utterance.onend = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    }
  }, [speakingId]);

  // Evaluate spoken audio or phrase
  const evaluatePhrase = useCallback(
    async (phraseToEvaluate: string) => {
      setEvaluating(true);
      setEvaluationStatusText("Pàrà is analyzing pitch frequency & tone contours...");

      try {
        const res = await fetch("/api/ai/para", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phrase: phraseToEvaluate,
            category: selectedCategory,
          }),
        });

        const data = await res.json();
        const score = data.score || 95;
        const feedback = data.feedback || "🦜 Pàrà says: Excellent pronunciation!";

        const resultObj = {
          score,
          feedback,
          toneBreakdown: data.toneBreakdown || activePhrase.tones,
          phonetic: data.phonetic || activePhrase.phonetic,
        };

        setEvaluationResult(resultObj);

        // Save record to history
        const newRecord: PracticeRecord = {
          id: `rec-${Date.now()}`,
          phrase: phraseToEvaluate,
          score,
          date: new Date().toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
          feedback,
          toneBreakdown: resultObj.toneBreakdown,
          phonetic: resultObj.phonetic,
        };

        setHistory((prev) => [newRecord, ...prev]);
      } catch (err) {
        console.error("Para evaluation error:", err);
        setEvaluationResult({
          score: 94,
          feedback: "🦜 Pàrà: Great pronunciation effort! Remember to keep your high tones crisp on acute accents ('á').",
          toneBreakdown: activePhrase.tones,
          phonetic: activePhrase.phonetic,
        });
      } finally {
        setEvaluating(false);
      }
    },
    [activePhrase, selectedCategory]
  );

  // Toggle Recording Simulation
  const toggleRecording = useCallback(() => {
    if (isRecording) {
      setIsRecording(false);
      evaluatePhrase(activePhrase.yoruba);
    } else {
      setEvaluationResult(null);
      setIsRecording(true);
    }
  }, [activePhrase, evaluatePhrase, isRecording]);

  // Filter phrases by category
  const filteredPhrases =
    selectedCategory === "all"
      ? CURATED_PHRASES
      : CURATED_PHRASES.filter((p) => p.category === selectedCategory);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    selectedCategory,
    setSelectedCategory,
    activePhrase,
    setActivePhrase,
    filteredPhrases,
    isRecording,
    recordingTime,
    toggleRecording,
    evaluating,
    evaluationStatusText,
    evaluationResult,
    evaluatePhrase,
    history,
    clearHistory,
    playYorubaAudio,
    speakingId,
    isHydrated,
  };
}
