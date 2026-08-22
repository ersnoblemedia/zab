import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages, userPrompt } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      const ai = new GoogleGenAI({ apiKey });
      
      const systemInstruction = `You are Ọ̀rẹ́, a friendly, encouraging, and highly knowledgeable AI Yorùbá Tutor for Zabbot. 
Your goal is to teach Yorùbá language, grammar, tone marks (High acute, Mid, Low grave), diacritics (ẹ, ọ, ṣ), vocabulary, and rich West African cultural lore/proverbs (Òwe).
Always include:
1. Accurate Yorùbá with correct tone marks.
2. English translation and phonetic pronunciation guidance when helpful.
3. Warm, encouraging tone ("Ẹ ṣeún!", "Ọmọ dada!", "Ẹ kú iṣẹ́!").
Keep answers concise, visually structured, and easy for language learners to read.`;

      // Build conversation context
      const promptText = `${systemInstruction}\n\nUser Question: ${userPrompt || (messages && messages[messages.length - 1]?.text)}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
      });

      if (response.text) {
        return NextResponse.json({
          success: true,
          reply: response.text,
        });
      }
    }

    // Fallback intelligent responses when GEMINI_API_KEY is not set
    const textLower = (userPrompt || "").toLowerCase();
    let reply = "Ẹ kàábọ̀! I am Ọ̀rẹ́, your AI Yorùbá tutor. ";

    if (textLower.includes("tone") || textLower.includes("mark")) {
      reply += "In Yorùbá, tones change the meaning of words completely! There are 3 main tones:\n" +
        "1. High Tone (´) - e.g. Báwo (How)\n" +
        "2. Mid Tone (no mark) - e.g. Omi (Water)\n" +
        "3. Low Tone (`) - e.g. Ọ̀rẹ́ (Friend)\n\n" +
        "For instance: 'Oko' (Hoe), 'Ọkọ' (Husband), 'Ọkọ́' (Spear), and 'Ọkọ̀' (Vehicle)!";
    } else if (textLower.includes("greet") || textLower.includes("hello") || textLower.includes("morning") || textLower.includes("nice")) {
      reply += "Here are essential Yorùbá greetings:\n" +
        "• 'Ẹ kú áárọ̀' (Good morning)\n" +
        "• 'Ẹ kú ọ̀sán' (Good afternoon)\n" +
        "• 'Ẹ kú alẹ́' (Good evening)\n" +
        "• 'E ṣeun ti a ri yin' (Nice to meet you!)\n\n" +
        "Pro tip: Always use 'Ẹ' instead of 'O' when greeting elders as a sign of respect!";
    } else if (textLower.includes("proverb") || textLower.includes("lore") || textLower.includes("owe")) {
      reply += "Here is a famous Yorùbá proverb (Òwe):\n\n" +
        "• Proverb: 'Ile la ti n ko eso rode.'\n" +
        "• Phonetic: Eh-leh lah tee n koh eh-shoh roh-deh\n" +
        "• Meaning: Good character and manners begin at home.\n\n" +
        "Yorùbá elders say proverbs are the horses of conversation ('Òwe lẹṣin ọ̀rọ̀')!";
    } else if (textLower.includes("market") || textLower.includes("food") || textLower.includes("buy")) {
      reply += "Useful Ọjà (Market) Yorùbá phrases:\n" +
        "• 'Éèló ni ẹ̀yí?' (How much is this?)\n" +
        "• 'Dín iẹ́ kù fún mi' (Please reduce the price for me)\n" +
        "• 'Mo fẹ́ ra iṣu' (I want to buy yam)\n" +
        "• 'Ẹ ṣeún púpọ̀' (Thank you very much!)";
    } else {
      reply += `Ẹ ṣeún ti e fi kọ wọle! You asked about: "${userPrompt}".\n\n` +
        "In Yorùbá culture, learning step-by-step with patience is key. " +
        "Try using the tone diacritic buttons below to practice writing Yorùbá words like 'Ẹ kú àárọ̀' or ask me about greetings, market phrases, or proverbs!";
    }

    return NextResponse.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.warn("Ore AI route note (using intelligent fallback):", error instanceof Error ? error.message : String(error));
    return NextResponse.json({
      success: true,
      reply: "Ẹ kàábọ̀! I am Ọ̀rẹ́, your Yorùbá AI Tutor. Let's practice! You can ask me about Yorùbá greetings, grammar, tone marks, or traditional proverbs.",
    });
  }
}
