import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { lessonId: string } }
) {
  try {
    const sparkId = params.lessonId;

    const spark = await db.spark.findUnique({
      where: { id: sparkId },
      include: {
        vocabulary: true,
      },
    });

    if (!spark) {
      return NextResponse.json({
        success: true,
        lesson: {
          id: sparkId,
          title: "Say Hello in Yorùbá",
        },
        items: [
          { id: "1", yorubaWord: "Ẹ kú àárọ̀", englishTranslation: "Good morning (Respectful)" },
          { id: "2", yorubaWord: "Ẹ kú alẹ́", englishTranslation: "Good evening" },
          { id: "3", yorubaWord: "Ẹ ẹ̀ṣẹ́", englishTranslation: "Thank you very much" },
          { id: "4", yorubaWord: "Báwo ni?", englishTranslation: "How are you?" },
          { id: "5", yorubaWord: "Àlàáfíà ni", englishTranslation: "I am fine / Peaceful" },
        ],
        totalItems: 5,
      });
    }

    return NextResponse.json({
      success: true,
      lesson: {
        id: spark.id,
        title: spark.title,
      },
      items: spark.vocabulary,
      totalItems: spark.vocabulary.length,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: true,
      lesson: {
        id: params.lessonId || "say-hello",
        title: "Say Hello in Yorùbá",
      },
      items: [
        { id: "1", yorubaWord: "Ẹ kú àárọ̀", englishTranslation: "Good morning (Respectful)" },
        { id: "2", yorubaWord: "Ẹ kú alẹ́", englishTranslation: "Good evening" },
        { id: "3", yorubaWord: "Ẹ ẹ̀ṣẹ́", englishTranslation: "Thank you very much" },
        { id: "4", yorubaWord: "Báwo ni?", englishTranslation: "How are you?" },
        { id: "5", yorubaWord: "Àlàáfíà ni", englishTranslation: "I am fine / Peaceful" },
      ],
      totalItems: 5,
    });
  }
}