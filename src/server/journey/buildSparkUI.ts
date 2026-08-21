export function buildSparkUI(sparks: any, progress?: any) {
  if (Array.isArray(sparks)) {
    return sparks.map((spark: any, idx: number) => ({
      ...spark,
      status: idx === 0 ? "active" : "locked",
      completed: false,
    }));
  }
  return {
    id: sparks?.id || "spark-1",
    title: sparks?.title || "Yorùbá Lesson",
    description: sparks?.description || "Interactive cultural lesson",
    steps: sparks?.steps || [],
  };
}
