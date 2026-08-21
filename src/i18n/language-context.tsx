"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "yo";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.dashboard": "Dashboard",
    "nav.settings": "Settings",
    "hero.badge": "Interactive Yorùbá Platform",
    "hero.title": "Master Yorùbá Language & Heritage with AI",
    "hero.subtitle": "Immerse yourself in authentic Yorùbá speech, tonemarks, interactive lore, and personalized cultural guidance.",
    "hero.ctaPrimary": "Explore Dashboard",
    "hero.ctaSecondary": "Watch Overview",
    "features.experience": "Features & Experience",
    "features.title": "Crafted for Deep Cultural & Language Mastery",
    "features.open": "Explore Feature",
    "features.tags.chat": "AI Tutor",
    "features.tags.speak": "Speech Guide",
    "features.tags.stories": "Cultural Lore",
    "features.tags.connect": "Community",
    "comparison.title": "Why Zabbot Stands Alone",
    "comparison.subtitle": "Unlike generic language apps, Zabbot preserves authentic pitch tones, cultural proverbs, and oral traditions.",
    "comparison.genericApps": "Generic Language Apps",
    "comparison.zabbotApproach": "The Zabbot Engine",
    "comparison.generic.1": "Robotic TTS without proper Yorùbá pitch tonemarks",
    "comparison.generic.2": "Literal translations devoid of cultural context & proverbs",
    "comparison.generic.3": "Repetitive linear flashcards without adaptive AI tutors",
    "comparison.generic.4": "Zero engagement with rich West African heritage and folklore",
    "comparison.zabbot.1": "Real-time AI speech analysis tuned to Yorùbá Do-Re-Mi tones",
    "comparison.zabbot.2": "Òwe (Proverb) context engine with cultural roots and etiquette",
    "comparison.zabbot.3": "Interactive Ọ̀rẹ́ AI companion adapted to your learning speed",
    "comparison.zabbot.4": "Gamified heritage journeys with XP streaks and achievements",
    "comparison.footer": "98% of learners report speaking confident Yorùbá within 30 days.",
    "dashboardPeek.inside": "Inside Zabbot",
    "dashboardPeek.title": "Your Daily Yorùbá Journey",
    "dashboardPeek.streakValue": "7 Day Streak",
    "dashboardPeek.xpValue": "1,250 XP",
    "dashboardPeek.sparkLabel": "Daily Cultural Spark",
    "dashboardPeek.sparkTitle": "Àkókò Ẹ̀kọ́: Greetings & Respect",
    "dashboardPeek.sparkSubtitle": "Learn how age, posture, and gender influence Yorùbá honorifics.",
    "dashboardPeek.pronunciation": "Pronunciation Analysis",
    "dashboardPeek.aiFeedback": "96% Tone Mark Accuracy on 'Ẹ ǹ lẹ́ o'",
    "dashboardPeek.start": "Practice Now",
    "pricing.title": "Empowering Your Heritage Journey",
    "pricing.subtitle": "Choose the membership level that fits your goals. Upgrade or cancel anytime.",
    "pricing.badgeBestValue": "Most Popular",
    "pricing.plans.explorer.name": "Explorer",
    "pricing.plans.explorer.features": "Access to Ọ̀rẹ́ AI Tutor|Basic Yorùbá Tonemark Drills|3 Practice Journeys/Week|Standard TTS Voices",
    "pricing.plans.fluentist.name": "Fluentist",
    "pricing.plans.fluentist.features": "Unlimited Ọ̀rẹ́ AI Tutor Chat|Pàrà Speech Pitch Analyzer|All Interactive Cultural Journeys|All AI Voices & Dialects|Progress Tracking & Streaks",
    "pricing.plans.legacy.name": "Legacy",
    "pricing.plans.legacy.features": "Lifetime Full Access|All Future Heritage Modules|VIP Community Circle Access|Priority AI Speech Processing|Heritage Certificate of Honor",
    "pricing.ctaPrefix": "Get Started with",
    "pricing.ctaSuffix": "Now",
    "pricing.loading": "Redirecting...",
    "pricing.footer": "Cancel or change plan anytime • 14-day refund guarantee",
    "team.header": "Engineers & Cultural Custodians",
    "team.title": "Built by Passionate Engineers & Linguists",
    "footer.stayConnected": "Stay Connected with",
    "footer.stayCultural": "Your Cultural Roots",
    "footer.emailPlaceholder": "Enter your email for heritage updates...",
    "footer.subtitle": "Receive weekly Yorùbá cultural proverbs, tonal tips & platform updates.",
    "footer.trust": "Private & Secure • Zero Spam Guarantee",
    "footer.legal": "All Rights Reserved",
  },
  yo: {
    "nav.home": "Agbálá",
    "nav.dashboard": "Agbègbè Ẹ̀kọ́",
    "nav.settings": "Àwọn Ètò",
    "hero.badge": "Agbègbè Ẹ̀kọ́ Èdè Yorùbá",
    "hero.title": "Gba Èdè àti Àṣà Yorùbá Gíga pẹ̀lú AI",
    "hero.subtitle": "Mọ àwọn àmì ohùn, ọ̀rọ̀ àgbà, àti ìṣe Yorùbá pẹ̀lú olùkọ́ AI wa.",
    "hero.ctaPrimary": "Bẹ̀rẹ̀ Nísinsìnyí",
    "hero.ctaSecondary": "Wò Fídíò",
    "features.experience": "Àwọn Ètò & Ìrírí",
    "features.title": "Láti Ṣe Ìrànwọ́ Fún Ẹ̀kọ́ Yorùbá Gíga",
    "features.open": "Wò Ètò Yìí",
    "features.tags.chat": "Olùkọ́ AI",
    "features.tags.speak": "Agbára Ohùn",
    "features.tags.stories": "Ọ̀rọ̀ Àgbà",
    "features.tags.connect": "Agbègbè",
    "comparison.title": "Èéṣe Tí Zabbot Fi Ya Ọ̀tọ̀",
    "comparison.subtitle": "Zabbot ń tọ́jú àmì ohùn gidi, ọ̀rọ̀ àgbà, àti àṣà Yorùbá.",
    "comparison.genericApps": "Àwọn App Miràn",
    "comparison.zabbotApproach": "Ètò Zabbot",
    "comparison.generic.1": "Agbára ohùn láìní àmì ohùn gidi",
    "comparison.generic.2": "Ìyandagbe lédè láìní àṣà àti ọ̀rọ̀ àgbà",
    "comparison.generic.3": "Ẹ̀kọ́ kíkà láìní olùkọ́ AI to ń tọ́ ọ lọ",
    "comparison.generic.4": "Kò sí ìrànwọ́ fún àṣà àti ìṣe Yorùbá",
    "comparison.zabbot.1": "Agbára AI fún àmì ohùn Do-Re-Mi Yorùbá",
    "comparison.zabbot.2": "Ọ̀rọ̀ Àgbà (Òwe) pẹ̀lú ìtumọ̀ gidi",
    "comparison.zabbot.3": "Olùkọ́ Ọ̀rẹ́ AI tó ń fún ọ ní ìsọfúnni ni kiakía",
    "comparison.zabbot.4": "Ẹ̀kọ́ pẹ̀lú XP, àmì-ẹ̀yẹ, àti ìtẹ̀síwájú",
    "comparison.footer": "98% àwọn akẹ́kọ̀ọ́ ń sọ Yorùbá pẹ̀lú ìgboyà láàárín ọjọ́ 30.",
    "dashboardPeek.inside": "Nínú App Zabbot",
    "dashboardPeek.title": "Ẹ̀kọ́ Yorùbá Rẹ Ti Ọjọ́ Òní",
    "dashboardPeek.streakValue": "Ọjọ́ 7 Tele-tẹ́lẹ̀",
    "dashboardPeek.xpValue": "1,250 XP",
    "dashboardPeek.sparkLabel": "Ẹ̀kọ́ Àṣà Ti Ọjọ́ Òní",
    "dashboardPeek.sparkTitle": "Àkókò Ẹ̀kọ́: Ìkíni àti Ìbọ̀wọ̀",
    "dashboardPeek.sparkSubtitle": "Kọ́ bí ọjọ́ orí àti ìbọ̀wọ̀ ṣe rí ní Yorùbá.",
    "dashboardPeek.pronunciation": "Agbára Ohùn",
    "dashboardPeek.aiFeedback": "96% Àmì Ohùn Gíga fún 'Ẹ ǹ lẹ́ o'",
    "dashboardPeek.start": "Bẹ̀rẹ̀ Nísinsìnyí",
    "pricing.title": "Gba Ìfọwọ́sowọ́pọ̀ Àṣà Rẹ",
    "pricing.subtitle": "Sọ àwọn ètò tó bá fẹ́ láti bẹ̀rẹ̀ ẹ̀kọ́ rẹ.",
    "pricing.badgeBestValue": "Gíga Jù Lọ",
    "pricing.plans.explorer.name": "Olùwárí",
    "pricing.plans.explorer.features": "Ìbáraẹnisọ̀rọ̀ pẹ̀lú Ọ̀rẹ́ AI|Àmì ohùn Yorùbá|Àwọn Ẹ̀kọ́ 3 ní Ọ̀ṣẹ̀|Agbára Ohùn Standard",
    "pricing.plans.fluentist.name": "Ogbóṅtarìgì",
    "pricing.plans.fluentist.features": "Ìbáraẹnisọ̀rọ̀ pẹ̀lú Ọ̀rẹ́ AI láìní ààlà|Pàrà Speech Pitch Analyzer|Gbogbo Àwọn Ẹ̀kọ́ Àṣà|Àwọn Ohùn AI pẹ̀lú Àmì|Ìtẹ̀síwájú & Streaks",
    "pricing.plans.legacy.name": "Àjogúnbá",
    "pricing.plans.legacy.features": "Ẹ̀kọ́ Láìní Ààlà Títí Lọ|Gbogbo Ètò Àṣà Ọjọ́ Iwájú|Ìpàdé VIP Agbègbè|Agbára AI Voice Priority|Ṣẹ́tífíkẹ́ètì Ọlá Àṣà",
    "pricing.ctaPrefix": "Bẹ̀rẹ̀ pẹ̀lú",
    "pricing.ctaSuffix": "Nísinsìnyí",
    "pricing.loading": "Ń gbé ọ lọ...",
    "pricing.footer": "Ṣe àyípadà nígbà kùgbà • Àmì Ààbò Ọjọ́ 14",
    "team.header": "Àwọn Oníṣẹ́ àti Olùtọ́jú Àṣà",
    "team.title": "Tó wà lẹ́yìn Zabbot",
    "footer.stayConnected": "Bá Wa Lọ́wọ́ pẹ̀lú",
    "footer.stayCultural": "Àwọn Ìpìlẹ̀ Àṣà Rẹ",
    "footer.emailPlaceholder": "Tẹ i-meelì rẹ síhìn-ín...",
    "footer.subtitle": "Gba ọ̀rọ̀ àgbà, àmì ohùn àti ìsọfúnni ni ọ̀sẹ̀ọ̀sẹ̀.",
    "footer.trust": "Aàbò Gíga • Kò sí Spam",
    "footer.legal": "Gbogbo Ẹ̀tọ́ Wa Ní Àpótí",
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("zabbot_language") as Language;
      if (saved === "en" || saved === "yo") {
        setLanguageState(saved);
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("zabbot_language", lang);
    }
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations["en"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
