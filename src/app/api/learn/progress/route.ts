// GET /api/learn/progress

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ⚠️ Replace this with real auth later
const MOCK_USER_ID = "test-user-id";

export async function GET() {
  try {
    const progress = await prisma.userLessonProgress.findMany({
      where: {
        userId: MOCK_USER_ID,
      },
    });

    return NextResponse.json({
      success: true,
      progress,
    });
  } catch (error) {
    console.warn("Learn progress note (returning empty progress):", error instanceof Error ? error.message : String(error));
    return NextResponse.json({
      success: true,
      progress: [],
    });
  }
}