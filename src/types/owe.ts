export interface OweStorySentence {
  id: string;
  yoruba: string;
  toneMarked: string;
  english: string;
  phonetic: string;
  culturalNote?: string;
  speaker?: "narrator" | "ijapa" | "bird" | "king" | "elder" | "inlaw" | "child";
}

export interface OweVocabWord {
  yoruba: string;
  english: string;
  toneMelody: string; // e.g. "Do-Re-Mi (Low-Mid-High)"
  meaning: string;
}

export interface OweStory {
  id: string;
  titleYoruba: string;
  titleEnglish: string;
  category: "kids" | "heritage" | "family" | "market" | "lore";
  targetAudience: "children" | "youth" | "partner" | "all";
  difficulty: "beginner" | "intermediate" | "advanced";
  durationMinutes: number;
  xpReward: number;
  synopsis: string;
  culturalMoral: string;
  coverImage?: string;
  iconBg: string;
  tag: string;
  callAndResponse?: {
    call: string;
    response: string;
    meaning: string;
  };
  sentences: OweStorySentence[];
  vocabulary: OweVocabWord[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface OweProverb {
  id: string;
  yoruba: string;
  toneMarked: string;
  literalEnglish: string;
  deepCulturalMeaning: string;
  category: "wisdom" | "character" | "family" | "patience" | "humor";
  audienceBenefit: string; // Why this matters to child / youth / partner
  realLifeScenario: string;
  toneContour: "H-M-L" | "M-H-L" | "L-H-M" | "H-L-H" | "M-M-H" | "L-M-H";
  tonePhonetic: string;
  recommendedVoice: "sade" | "ayo" | "bisi" | "tunde";
}

export interface OweEarGymChallenge {
  id: string;
  type: "tone_distinction" | "proverb_complete" | "cultural_meaning";
  title: string;
  yorubaAudioText: string;
  toneMarked: string;
  question: string;
  options: {
    label: string;
    subtext?: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  hint: string;
}
