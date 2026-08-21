import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { text, action, voice, audience, topic, difficulty } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

    // ==========================================
    // ACTION 1: GENERATE INTERACTIVE CULTURAL STORY
    // ==========================================
    if (action === "generate_story") {
      const storyTopic = topic || text || "The Clever Tortoise and the Great Feast";
      const targetAudience = audience || "children";
      const diffLevel = difficulty || "beginner";

      if (ai) {
        try {
          const prompt = `You are Òwe, the wise Yorùbá Owl AI tutor and master storyteller.
Generate an authentic, captivating, educational Yorùbá story or folktale tailored for:
- Target Audience: ${targetAudience} (e.g. child learning through fun/repetition, youth reclaiming heritage, or non-Yorùbá partner learning family culture)
- Topic / Theme: ${storyTopic}
- Difficulty Level: ${diffLevel}

CRITICAL RULES:
1. Every Yorùbá word MUST have 100% accurate tone marks (á, à, ẹ, ẹ́, ẹ̀, ì, í, ọ, ọ́, ọ̀, ṣ, ú, ù, ń, ǹ).
2. The story must include traditional call-and-response ("Àlọ́ o!" / "Àlọ̀!"), a strong cultural moral, and vivid character dialogue.
3. Provide 4-6 sequential sentences with English translation, phonetic guide, and speaker.
4. Provide 3-4 key vocabulary words with tone melody (e.g. "Do-Re-Mi").
5. Provide 1 interactive comprehension quiz question with 4 options and correct index (0-3).

Return ONLY valid JSON matching this exact structure without markdown backticks or commentary:
{
  "id": "custom-story-${Date.now()}",
  "titleYoruba": "string with tone marks",
  "titleEnglish": "string",
  "category": "kids | heritage | family | lore",
  "targetAudience": "${targetAudience}",
  "difficulty": "${diffLevel}",
  "durationMinutes": 3,
  "xpReward": 45,
  "synopsis": "1-2 sentence English summary",
  "culturalMoral": "Deep moral lesson and cultural wisdom",
  "callAndResponse": {
    "call": "Àlọ́ o!",
    "response": "Àlọ̀!",
    "meaning": "Traditional story opening call and response"
  },
  "sentences": [
    {
      "id": "s1",
      "yoruba": "string with tone marks",
      "toneMarked": "string with tone marks",
      "english": "English translation",
      "phonetic": "simple English phonetic Do-Re-Mi guide",
      "culturalNote": "Context or etiquette insight",
      "speaker": "narrator | ijapa | elder | inlaw"
    }
  ],
  "vocabulary": [
    {
      "yoruba": "word with tone marks",
      "english": "definition",
      "toneMelody": "High-Mid-Low pattern",
      "meaning": "cultural context"
    }
  ],
  "quiz": {
    "question": "Comprehension question",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Why this is correct culturally"
  }
}`;

          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
          });

          if (response.text) {
            const rawText = response.text.replace(/```json/g, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(rawText);
            return NextResponse.json({ success: true, story: parsed });
          }
        } catch (storyErr) {
          console.warn("Gemini story generation fallback:", storyErr);
        }
      }

      // Fallback generated story
      return NextResponse.json({
        success: true,
        story: {
          id: `custom-${Date.now()}`,
          titleYoruba: "Ìrìn Àjò Ọmọ Dáadáa",
          titleEnglish: "The Journey of Good Character",
          category: "heritage",
          targetAudience: targetAudience,
          difficulty: diffLevel,
          durationMinutes: 3,
          xpReward: 40,
          synopsis: "A story on how patience, respect, and good character open every door in Yorùbáland.",
          culturalMoral: "Ìwà lẹwà (Good character is true beauty). Respect for elders preserves wisdom.",
          callAndResponse: {
            call: "Àlọ́ o!",
            response: "Àlọ̀!",
            meaning: "Story opening formula",
          },
          sentences: [
            {
              id: "s1",
              yoruba: "Ní ayé àtijọ́, ọ̀dọ́mọdé kan wà tí ó nífẹ̀ẹ́ sí kíkọ́ ẹ̀kọ́ àwọn àgbà.",
              toneMarked: "Ní ayé àtijọ́, ọ̀dọ́mọdé kan wà tí ó nífẹ̀ẹ́ sí kíkọ́ ẹ̀kọ́ àwọn àgbà.",
              english: "In olden times, there lived a youth who cherished learning the wisdom of the elders.",
              phonetic: "NEE ah-YEH ah-tee-JOH, oh-doh-moh-DEH kahn wah...",
              culturalNote: "Honoring elders (Ọ̀wọ̀ fún àgbà) is a foundational pillar of Ọmọlúwàbí ethos.",
              speaker: "narrator",
            },
            {
              id: "s2",
              yoruba: "Nígbà tí ó débẹ̀, ó dọ̀bálẹ̀ pẹ̀lú ọ̀wọ̀: 'Ẹ kú ojúmọ́ o bàbá!'.",
              toneMarked: "Nígbà tí ó débẹ̀, ó dọ̀bálẹ̀ pẹ̀lú ọ̀wọ̀: 'Ẹ kú ojúmọ́ o bàbá!'.",
              english: "When he arrived, he prostrated respectfully saying: 'Good morning, revered father!'.",
              phonetic: "NEE-gbah tee oh DEH-beh, oh DOH-bah-leh...",
              culturalNote: "Prostrating (Ìdọ̀bálẹ̀) expresses filial warmth and genuine humility.",
              speaker: "elder",
            },
            {
              id: "s3",
              yoruba: "Ọpẹ́ ni fún Ọlọ́run.",
              toneMarked: "Ọpẹ́ ni fún Ọlọ́run.",
              english: "Thanks be to God.",
              phonetic: "Oh-PEH nee foon Oh-loh-roon",
              culturalNote: "Expressions of gratitude.",
              speaker: "elder",
            }
          ],
          vocabulary: [
            { yoruba: "Ìwà", english: "Character / Conduct", toneMelody: "Low-High", meaning: "Moral essence of a person." },
            { yoruba: "Ọ̀wọ̀", english: "Respect / Honor", toneMelody: "Low-Low", meaning: "Deference given to elders and sacred spaces." },
          ],
          quiz: {
            question: "What is the core Yorùbá virtue emphasized in this story?",
            options: ["Ìwà Ọmọlúwàbí (Good Character & Respect)", "Accumulating riches quickly", "Running fast", "Staying silent forever"],
            correctIndex: 0,
            explanation: "Ìwà Ọmọlúwàbí is the highest moral standard in Yorùbá philosophy.",
          },
        },
      });
    }

    // ==========================================
    // ACTION 2: EXPLAIN PROVERB DEEP DIVE
    // ==========================================
    if (action === "explain_proverb") {
      const proverbText = text || "Òwe lẹṣin ọ̀rọ̀";
      if (ai) {
        try {
          const prompt = `You are Òwe, the master Yorùbá Owl philosopher and linguist.
Provide an in-depth cultural analysis of this Yorùbá proverb: "${proverbText}"

Task:
1. Exact tone-marked text.
2. Word-by-word literal breakdown.
3. Deep philosophical meaning and why elders use it.
4. Audience benefit (Why it matters for children, youth reclaiming heritage, or non-Yorùbá partners in family life).
5. Real-life modern scenario where one can use it.
6. Tone melody contour (High-Mid-Low Do-Re-Mi).

Return ONLY JSON:
{
  "toneMarked": "string",
  "literal": "string",
  "deepMeaning": "string",
  "whyEldersUseIt": "string",
  "audienceBenefit": "string",
  "realLifeScenario": "string",
  "toneContour": "string",
  "phoneticGuide": "string"
}`;

          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
          });

          if (response.text) {
            const rawText = response.text.replace(/```json/g, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(rawText);
            return NextResponse.json({ success: true, proverbAnalysis: parsed });
          }
        } catch (pErr) {
          console.warn("Gemini proverb analysis fallback:", pErr);
        }
      }
    }

    // ==========================================
    // ACTION 3: ADD TONE MARKS & SPEECH SYNTHESIS (DEFAULT)
    // ==========================================
    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { success: false, error: "Text is required" },
        { status: 400 }
      );
    }

    const trimmedText = text.trim();

    // 1. AI Gemini Processing
    if (ai) {
      try {
        const prompt = `You are Òwe, the wise Yorùbá Owl AI tutor specialized in Yorùbá Phonetics, Tone Diacritics (Do-Re-Mi tones), and High-Accuracy Speech Synthesis.
Input text from user: "${trimmedText}"

Task:
1. Provide the exact text with accurate Yorùbá tone marks (á, à, ẹ, ẹ́, ẹ̀, ì, í, ọ, ọ́, ọ̀, ṣ, ú, ù) and proper diacritics.
2. Provide a simple phonetic breakdown (Do-Re-Mi tones / High-Mid-Low).
3. Provide the English translation and a short cultural note if applicable.

Return JSON strictly in this format without markdown wrappers:
{
  "toneMarkedText": "string",
  "phonetic": "string",
  "english": "string",
  "culturalNote": "string"
}`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        if (response.text) {
          const rawText = response.text.replace(/```json/g, "").replace(/```/g, "").trim();
          try {
            const parsed = JSON.parse(rawText);
            return NextResponse.json({
              success: true,
              toneMarkedText: parsed.toneMarkedText || trimmedText,
              phonetic: parsed.phonetic || "Tone-marked phonetics ready",
              english: parsed.english || "Yorùbá text translation",
              culturalNote: parsed.culturalNote || "Spoken with authentic West African tonal cadence.",
              voice: voice || "sade",
            });
          } catch {
            return NextResponse.json({
              success: true,
              toneMarkedText: response.text.slice(0, 300),
              phonetic: "Phonetic breakdown active",
              english: "AI Translated text",
              culturalNote: "Processed by Òwe AI Engine",
              voice: voice || "sade",
            });
          }
        }
      } catch (geminiErr) {
        console.warn("Gemini Òwe processing fallback:", geminiErr);
      }
    }

    // 2. Intelligent Rule-Based Fallback for Diacritics
    let toneMarked = trimmedText;

    const DIACRITIC_MAP: Record<string, string> = {
      bawo: "báwo",
      kaabo: "kàábọ̀",
      "e kaabo": "ẹ kàábọ̀",
      seun: "ṣeun",
      "e seun": "ẹ ṣeun",
      "e seun pupo": "ẹ ṣeun púpọ̀",
      owe: "òwe",
      "owe lesin oro": "òwe lẹṣin ọ̀rọ̀",
      yoruba: "Yorùbá",
      "ka aro": "kú àárọ̀",
      "e ku aro": "ẹ kú àárọ̀",
      "e ku osan": "ẹ kú ọ̀sán",
      "e ku ale": "ẹ kú alẹ́",
      nkan: "nǹkan",
      omo: "ọmọ",
      "omo dada": "ọmọ dáadáa",
      omi: "omi",
      olorun: "Ọlọ́run",
      "ile la ti n ko eso rode": "ilẹ́ la ti ń kọ́ ẹ̀ṣọ́ róde",
    };

    const textLower = trimmedText.toLowerCase();
    for (const [key, val] of Object.entries(DIACRITIC_MAP)) {
      if (textLower.includes(key)) {
        toneMarked = toneMarked.replace(new RegExp(key, "gi"), val);
      }
    }

    if (toneMarked === trimmedText) {
      toneMarked = trimmedText
        .replace(/\be\b/gi, "ẹ")
        .replace(/\bo\b/gi, "ọ")
        .replace(/\bs\b/gi, "ṣ");
    }

    return NextResponse.json({
      success: true,
      toneMarkedText: toneMarked,
      phonetic: "Phonetic: " + toneMarked,
      english: "Authentic Yorùbá phrase processed for speech synthesis.",
      culturalNote: "Òwe AI: Tonal pitch accents ensure clear communication across Yorùbá dialects.",
      voice: voice || "sade",
    });
  } catch (err) {
    console.error("Òwe TTS API error:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
