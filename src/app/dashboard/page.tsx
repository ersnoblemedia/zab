import { db } from "@/lib/db";
import { ContentStatus } from "@prisma/client";
import DashboardTopHeader from "@/components/dashboard/DashboardTopHeader";
import CelestialSkyBackground from "@/components/dashboard/CelestialSkyBackground";
import DashboardLayoutWrapper from "@/components/dashboard/DashboardLayoutWrapper";
import WordOfTheDayCard from "@/components/dashboard/right/WordOfTheDayCard";
import FlashCardsCard from "@/components/dashboard/right/FlashCardsCard";
import LeaderboardCard from "@/components/dashboard/right/LeaderboardCard";
import AchievementsBadgeWidget from "@/components/dashboard/right/AchievementsBadgeWidget";
import DailyActivityGraph from "@/components/dashboard/right/DailyActivityGraph";
import DailySparksSection from "@/components/dashboard/DailySparksSection";
import LearningJourneysSection from "@/components/dashboard/LearningJourneysSection";
import InteractiveFeaturesGrid from "@/components/dashboard/InteractiveFeaturesGrid";
import GamificationDashboardWidget from "@/components/dashboard/GamificationDashboardWidget";
import DashboardSummaryStatsAndFooter from "@/components/dashboard/DashboardSummaryStatsAndFooter";
import ContinueLearningCard from "@/components/dashboard/ui/ContinueLearningCard";
import QuickActionRail from "@/components/dashboard/ui/QuickActionRail";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function fetchDashboardData() {
  try {
    const [sparksRaw, journeysRaw, wordRaw] = await Promise.all([
      db.spark.findMany({
        where: { status: ContentStatus.ACTIVE },
        orderBy: { createdAt: "asc" },
        take: 6,
      }),
      db.journey.findMany({
        where: { status: ContentStatus.ACTIVE },
        take: 4,
        include: {
          sparks: {
            where: { status: ContentStatus.ACTIVE },
          },
        },
      }),
      db.todaysWord.findFirst({
        orderBy: { displayDate: "desc" },
      }),
    ]);

    const formattedSparks =
      sparksRaw.length > 0
        ? sparksRaw.map((s, idx) => ({
            id: s.id,
            title: s.title,
            description: s.description || "Learn Yorùbá culture and communication.",
            duration: `${s.timeEstimate || 10} min`,
            sparksCount: s.xpReward ? Math.ceil(s.xpReward / 10) : 3,
            imageUrl:
              s.imageThumbnail ||
              "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800&auto=format&fit=crop",
            isComingSoon: idx === 2,
          }))
        : undefined;

    const formattedJourneys =
      journeysRaw.length > 0
        ? journeysRaw.map((j, idx) => ({
            id: j.id,
            title: j.title,
            duration: idx === 0 ? "120 min" : "20 min",
            stepsCount: j.sparks?.length || 10,
            imageUrl:
              j.imageThumbnail ||
              "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
          }))
        : undefined;

    const word = wordRaw
      ? {
          word: wordRaw.word,
          phonetic: wordRaw.phonetic || "(Re Mi)",
          meaning: wordRaw.meaning,
        }
      : null;

    return { sparks: formattedSparks, journeys: formattedJourneys, word };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.warn("Using default dashboard data (DB connection optional):", errorMsg);
    return { sparks: undefined, journeys: undefined, word: null };
  }
}

export default async function DashboardPage() {
  await getServerSession(authOptions);
  const { sparks, journeys, word } = await fetchDashboardData();

  return (
    <DashboardLayoutWrapper
      header={
        <CelestialSkyBackground>
          <DashboardTopHeader />
        </CelestialSkyBackground>
      }
    >
      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-[1500px] mx-auto px-4 md:px-8 py-6 space-y-8">
        {/* PRIMARY LEARNING ANCHOR (CONTINUE LEARNING HERO) */}
        <ContinueLearningCard journey={journeys?.[0]} />

        {/* QUICK PRACTICE SHORTCUTS RAIL */}
        <QuickActionRail firstSparkId={sparks?.[0]?.id} />

        {/* MAIN DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* PRIMARY CONTENT COLUMN (8 cols) */}
          <section className="lg:col-span-8 space-y-8">
            <GamificationDashboardWidget />
            <DailySparksSection sparks={sparks} />
            <LearningJourneysSection journeys={journeys} />
            <InteractiveFeaturesGrid />
          </section>

          {/* SECONDARY SIDEBAR COLUMN (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <WordOfTheDayCard word={word} />
            <DailyActivityGraph />
            <AchievementsBadgeWidget />
            <FlashCardsCard />
            <LeaderboardCard />
          </aside>
        </div>

        {/* SUMMARY STATS & FOOTER */}
        <DashboardSummaryStatsAndFooter />
      </main>
    </DashboardLayoutWrapper>
  );
}

