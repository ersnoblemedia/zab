export function processSparkEngine(input: any) {
  return {
    success: true,
    data: input,
  };
}

export function buildSparkJourneyState(stateOrSlug: any, data?: any): any {
  if (typeof stateOrSlug === "object") {
    const { sparks = [], completedSparkIds = [], currentSparkId } = stateOrSlug || {};
    const processedSparks = Array.isArray(sparks)
      ? sparks.map((spark: any, idx: number) => ({
          ...spark,
          status: completedSparkIds.includes(spark.id)
            ? "completed"
            : spark.id === currentSparkId || idx === 0
            ? "active"
            : "locked",
        }))
      : [];

    const nextSpark = processedSparks.find((s: any) => s.status === "active") || null;

    return {
      sparks: processedSparks,
      nextSpark,
      stats: {
        completedCount: completedSparkIds.length,
        totalCount: processedSparks.length,
      },
      completedSparkIds,
      currentSparkId: currentSparkId || sparks?.[0]?.id || null,
    };
  }

  return {
    id: stateOrSlug,
    title: data?.title || "Yorùbá Journey",
    steps: data?.steps || [],
    sparks: [],
    nextSpark: null,
    stats: { completedCount: 0, totalCount: 0 },
  };
}
