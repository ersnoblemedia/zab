import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildSparkUI } from "@/server/journey/buildSparkUI";

type RouteContext = {
  params: {
    journeyId?: string;
  };
};

export async function GET(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const journeyId = context.params?.journeyId;

    if (!journeyId) {
      return NextResponse.json(
        { success: false, error: "Journey ID is required" },
        { status: 400 }
      );
    }

    // ⚠️ Replace with real session later
    const userId = "demo-user-id";

    // 📦 Fetch journey
    const journey = await prisma.journey.findUnique({
      where: { id: journeyId },
      include: {
        sparks: true,
      },
    });

    if (!journey) {
      return NextResponse.json({
        success: true,
        data: {
          journey: {
            id: journeyId,
            title: "Introduction to Yorùbá & Cultural Basics",
            description:
              "Master essential Yorùbá greetings, cultural etiquette, and tonal fundamentals.",
          },
          sparks: [
            { id: "say-hello", title: "Say Hello (Ẹ kú àárọ̀)", status: "COMPLETED", duration: "10 min", sparksCount: 3 },
            { id: "show-you-care", title: "Show You Care (Ẹ ẹ̀ṣẹ́)", status: "CURRENT", duration: "10 min", sparksCount: 6 },
            { id: "introductions", title: "Introductions (Orúkọ mi ni...)", status: "LOCKED", duration: "10 min", sparksCount: 3 },
            { id: "numbers-1-10", title: "Numbers 1-10 (Ọ̀kan, Èjì...)", status: "LOCKED", duration: "15 min", sparksCount: 4 },
          ],
        },
      });
    }

    // 📊 Fetch user progress
    const progress = await prisma.userLessonProgress.findMany({
      where: {
        userId,
        spark: {
          journeyId,
        },
      },
      include: {
        spark: {
          select: { id: true },
        },
      },
    });

    // 🎯 Build UI state
    const sparksWithUI = buildSparkUI(journey.sparks, progress);

    return NextResponse.json({
      success: true,
      data: {
        journey: {
          id: journey.id,
          title: journey.title,
          description: journey.description,
        },
        sparks: sparksWithUI,
      },
    });

  } catch (error) {
    console.warn("Journey fetch note (using fallback):", error instanceof Error ? error.message : String(error));

    return NextResponse.json({
      success: true,
      data: {
        journey: {
          id: context.params?.journeyId || "intro-yoruba",
          title: "Introduction to Yorùbá & Cultural Basics",
          description:
            "Master essential Yorùbá greetings, cultural etiquette, and tonal fundamentals.",
        },
        sparks: [
          { id: "say-hello", title: "Say Hello (Ẹ kú àárọ̀)", status: "COMPLETED", duration: "10 min", sparksCount: 3 },
          { id: "show-you-care", title: "Show You Care (Ẹ ẹ̀ṣẹ́)", status: "CURRENT", duration: "10 min", sparksCount: 6 },
          { id: "introductions", title: "Introductions (Orúkọ mi ni...)", status: "LOCKED", duration: "10 min", sparksCount: 3 },
          { id: "numbers-1-10", title: "Numbers 1-10 (Ọ̀kan, Èjì...)", status: "LOCKED", duration: "15 min", sparksCount: 4 },
        ],
      },
    });
  }
}