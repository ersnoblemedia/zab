"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export interface OweHistoryItem {
  id: string;
  timestamp: string;
  originalText: string;
  toneMarkedText: string;
  voice: string;
  englishTranslation?: string;
  phonetic?: string;
}

export interface PresetPhrase {
  id: string;
  title: string;
  category: "proverbs" | "greetings" | "market" | "lore";
  yoruba: string;
  toneMarked: string;
  english: string;
  phonetic: string;
}

export const PRESET_OWE_PHRASES: PresetPhrase[] = [
  {
    id: "owe-1",
    title: "Horse of Speech",
    category: "proverbs",
    yoruba: "Owe lesin oro, boro ba sonu, owe la fi n wa a.",
    toneMarked: "Òwe lẹṣin ọ̀rọ̀, bọ́rọ̀ bá sọnù, òwe la fi ń wá a.",
    english: "Proverbs are the horses of speech; when truth is hidden, proverbs search it out.",
    phonetic: "OH-weh leh-SHIN oh-ROH, boh-ROH bah soh-NOO...",
  },
  {
    id: "owe-2",
    title: "Character at Home",
    category: "proverbs",
    yoruba: "Ile la ti n ko eso rode.",
    toneMarked: "Ilé la ti ń kọ́ ẹ̀ṣọ́ róde.",
    english: "Good character, elegance, and manners begin at home.",
    phonetic: "ee-LEH lah tee n KOH eh-SHOH roh-DEH.",
  },
  {
    id: "owe-3",
    title: "Warm Morning Greeting",
    category: "greetings",
    yoruba: "E ku aro o, bawo ni gbogbo nkan?",
    toneMarked: "Ẹ kú àárọ̀ o, báwo ni gbogbo nǹkan?",
    english: "Good morning! How is everything going with you?",
    phonetic: "eh KOO ah-AH-roh oh, BAH-woh nee gboh-GBOH n-NKAN?",
  },
  {
    id: "owe-4",
    title: "Gratitude & Honor",
    category: "greetings",
    yoruba: "E seun pupo fun gbogbo iranlowo yin.",
    toneMarked: "Ẹ ṣeun púpọ̀ fún gbogbo ìranlọ́wọ́ yín.",
    english: "Thank you very much for all your kind help and support.",
    phonetic: "eh SHEH-oon POO-poh foon gboh-GBOH ee-rahn-LOH-woh YEEN.",
  },
  {
    id: "owe-5",
    title: "Market Haggling",
    category: "market",
    yoruba: "Eelo ni eyi? Din ie ku fun mi omo dada.",
    toneMarked: "Éèló ni ẹ̀yí? Dín iẹ́ kù fún mi, ọmọ dáadáa.",
    english: "How much is this? Please discount it for me, good child.",
    phonetic: "eh-EH-loh nee eh-YEE? DEEN yeh KOO foon mee...",
  },
  {
    id: "owe-6",
    title: "Safe Journey",
    category: "lore",
    yoruba: "E ku ajale, Olorun a sho yin de ile.",
    toneMarked: "Ẹ kú àjàlẹ̀, Ọlọ́run á ṣọ́ yín dé ilé.",
    english: "Safe travels; may God protect you all the way home.",
    phonetic: "eh KOO ah-JAH-leh, oh-LOH-roon ah SHOH yeen DEH ee-LEH.",
  },
];

export function useOweTTS() {
  const [inputText, setInputText] = useState("Owe lesin oro, boro ba sonu, owe la fi n wa a.");
  const [toneMarkedText, setToneMarkedText] = useState("Òwe lẹṣin ọ̀rọ̀, bọ́rọ̀ bá sọnù, òwe la fi ń wá a.");
  const [useToneMarked, setUseToneMarked] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState<"sade" | "ayo" | "bisi" | "tunde">("sade");
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [isProcessingTone, setIsProcessingTone] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [phoneticGuide, setPhoneticGuide] = useState<string>("OH-weh leh-SHIN oh-ROH...");
  const [englishTranslation, setEnglishTranslation] = useState<string>(
    "Proverbs are the horses of speech; when truth is hidden, proverbs search it out."
  );
  const [culturalNote, setCulturalNote] = useState<string>(
    "In Yorùbá culture, Òwe (Proverbs) encapsulate ancient philosophy and social harmony."
  );
  const [history, setHistory] = useState<OweHistoryItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize client side speech & history
  useEffect(() => {
    setIsHydrated(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }

    try {
      const saved = localStorage.getItem("zabbot_owe_tts_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not load Òwe history:", e);
    }
  }, []);

  // Save history helper
  const saveHistory = useCallback((item: OweHistoryItem) => {
    setHistory((prev) => {
      const updated = [item, ...prev.filter((i) => i.originalText !== item.originalText)].slice(0, 20);
      try {
        localStorage.setItem("zabbot_owe_tts_history", JSON.stringify(updated));
      } catch (e) {
        console.warn("Could not save Òwe history:", e);
      }
      return updated;
    });
  }, []);

  // Add Tone Marks via AI Route
  const handleAddToneMarks = async (textToProcess?: string) => {
    const text = textToProcess || inputText;
    if (!text.trim()) return;

    setIsProcessingTone(true);
    try {
      const res = await fetch("/api/ai/owe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          action: "add_tone_marks",
          voice: selectedVoice,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setToneMarkedText(data.toneMarkedText);
        if (data.phonetic) setPhoneticGuide(data.phonetic);
        if (data.english) setEnglishTranslation(data.english);
        if (data.culturalNote) setCulturalNote(data.culturalNote);
      }
    } catch (err) {
      console.warn("Error adding tone marks:", err);
    } finally {
      setIsProcessingTone(false);
    }
  };

  // Speak synthesized speech
  const handleSpeak = useCallback(() => {
    const targetText = useToneMarked ? toneMarkedText : inputText;
    if (!targetText.trim()) return;

    // Stop ongoing speech
    if (synthRef.current) {
      synthRef.current.cancel();
    }

    setIsSpeaking(true);

    if (synthRef.current) {
      const utterance = new SpeechSynthesisUtterance(targetText);
      utterance.rate = speechRate;

      // Adjust pitch based on voice avatar personality
      if (selectedVoice === "sade") {
        utterance.pitch = 1.2;
      } else if (selectedVoice === "bisi") {
        utterance.pitch = 1.35;
      } else if (selectedVoice === "ayo") {
        utterance.pitch = 0.95;
      } else if (selectedVoice === "tunde") {
        utterance.pitch = 0.8;
      }

      // Try selecting appropriate browser voice
      const voices = synthRef.current.getVoices();
      const yrVoice = voices.find(
        (v) => v.lang.includes("yo") || v.lang.includes("ng") || v.name.toLowerCase().includes("africa")
      );
      if (yrVoice) {
        utterance.voice = yrVoice;
      }

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthRef.current.speak(utterance);
    } else {
      // Fallback timer if speech synth unavailable
      setTimeout(() => {
        setIsSpeaking(false);
      }, 3500);
    }

    // Save item to history
    const newItem: OweHistoryItem = {
      id: `owe-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      originalText: inputText,
      toneMarkedText: toneMarkedText,
      voice: selectedVoice,
      englishTranslation,
      phonetic: phoneticGuide,
    };
    saveHistory(newItem);
  }, [
    useToneMarked,
    toneMarkedText,
    inputText,
    speechRate,
    selectedVoice,
    englishTranslation,
    phoneticGuide,
    saveHistory,
  ]);

  const handleStop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const handleSelectPreset = (preset: PresetPhrase) => {
    setInputText(preset.yoruba);
    setToneMarkedText(preset.toneMarked);
    setEnglishTranslation(preset.english);
    setPhoneticGuide(preset.phonetic);
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem("zabbot_owe_tts_history");
    } catch (e) {
      console.warn("Error clearing history:", e);
    }
  };

  const deleteHistoryItem = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem("zabbot_owe_tts_history", JSON.stringify(updated));
      } catch (e) {
        console.warn("Error updating history:", e);
      }
      return updated;
    });
  };

  return {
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
  };
}
