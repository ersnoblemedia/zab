"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import JourneyPath, { JourneyPathStep } from "@/components/dashboard/JourneyPath";
import { useContentSync } from "@/hooks/useContentSync";
import SparkFeedbackModal from "@/components/dashboard/SparkFeedbackModal";
import {
  MessageSquarePlus,
  Star,
  ArrowLeft,
  Compass,
  Clock,
  Zap,
  Award,
  Play,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

interface Props {
  params: Promise<{ id: string }> | { id: string };
}

export default function JourneyClientPage({ params }: Props) {
  const [journeyId, setJourneyId] = useState<string>("");
  const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);

  useEffect(() => {
    Promise.resolve(params).then((resolvedParams) => {
      if (resolvedParams?.id) {
        setJourneyId(resolvedParams.id);
      }
    });
  }, [params]);

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  /**
   * 🔁 Fetch journey data
   */
  const fetchJourney = useCallback(async () => {
    if (!journeyId) return;
    try {
      setLoading(true);

      const res = await fetch(`/api/dashboard/journey/${journeyId}`, {
        cache: "no-store",
      });

      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Failed to fetch journey:", err);
    } finally {
      setLoading(false);
    }
  }, [journeyId]);

  /**
   * 📡 Initial load
   */
  useEffect(() => {
    fetchJourney();
  }, [fetchJourney]);

  /**
   * 🔥 REALTIME SYNC (SSE)
   * Re-fetches journey whenever backend emits update
   */
  useContentSync(fetchJourney);

  const journey = data?.journey || data?.data?.journey || {
    title: "Introduction to Yorùbá & Cultural Basics",
    description:
      "Master essential Yorùbá greetings, cultural etiquette, and tonal fundamentals with interactive speech drills.",
  };

  const initialSparks: JourneyPathStep[] = data?.sparks || data?.data?.sparks || [
    { id: "say-hello", title: "Say Hello (Ẹ kú àárọ̀)", status: "completed", duration: "10 min", xp: 50 },
    { id: "show-you-care", title: "Show You Care (Ẹ ẹ̀ṣẹ́)", status: "active", duration: "10 min", xp: 100 },
    { id: "introductions", title: "Introductions (Orúkọ mi ni...)", status: "locked", duration: "10 min", xp: 150 },
    { id: "numbers-1-10", title: "Numbers 1-10 (Ọ̀kan, Èjì...)", status: "locked", duration: "15 min", xp: 200 },
  ];

  const [steps, setSteps] = useState<JourneyPathStep[]>(initialSparks);

  useEffect(() => {
    if (data?.sparks || data?.data?.sparks) {
      const sp = data?.sparks || data?.data?.sparks;
      setSteps(sp);
    }
  }, [data]);

  const completedCount = steps.filter(
    (s) => s.status === "completed" || s.status === "COMPLETED"
  ).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);
  const activeStep = steps.find(
    (s) => s.status === "active" || s.status === "CURRENT"
  ) || steps[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B1528] via-[#0D1B36] to-[#081020] text-white pt-24 sm:pt-28 md:pt-32 pb-36 sm:pb-40 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
        
        {/* TOP BREADCRUMB & BACK ACTION BAR */}
        <div className="flex items-center justify-between gap-3 text-xs">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-bold transition-all active:scale-95 shadow-sm"
          >
            <ArrowLeft size={14} className="text-amber-400" />
            <span>Back to Dashboard</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-slate-400 font-semibold">
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Hub
            </Link>
            <span>/</span>
            <span>Journeys</span>
            <span>/</span>
            <span className="text-amber-300 truncate max-w-[200px]">
              {journey.title}
            </span>
          </div>
        </div>

        {/* TOP HERO HEADER CARD */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#12234B]/95 via-[#182E63]/90 to-[#101F42]/95 border border-white/15 p-6 sm:p-8 rounded-[28px] backdrop-blur-2xl shadow-2xl space-y-5">
          {/* AMBIENT GLOW */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-black text-amber-300">
                  <Star size={12} className="fill-amber-300" />
                  <span>Curriculum Verified Track</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold text-slate-300">
                  <Clock size={12} />
                  <span>45 mins total</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[11px] font-bold text-emerald-300">
                  <ShieldCheck size={12} />
                  <span>Beginner Friendly</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
                {journey.title}
              </h1>

              {journey.description && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                  {journey.description}
                </p>
              )}
            </div>

            {/* REVIEW / FEEDBACK BUTTON */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setIsFeedbackOpen(true)}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
              >
                <MessageSquarePlus size={15} className="text-amber-400" />
                <span>Rate & Review Lesson</span>
              </button>
            </div>
          </div>

          {/* PROGRESS BAR STRIP */}
          <div className="relative z-10 pt-2 border-t border-white/10 space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-slate-300">
                Track Completion: {completedCount} of {steps.length} Steps
              </span>
              <span className="text-amber-400 font-bold">{progressPercent}% Mastered</span>
            </div>
            <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(progressPercent, 5)}%` }}
              />
            </div>
          </div>
        </div>

        {/* JOURNEY PATH MODULE */}
        <div className="bg-[#12234B]/60 border border-white/10 rounded-[28px] p-5 sm:p-8 backdrop-blur-xl shadow-xl">
          <JourneyPath
            steps={steps}
            onStepComplete={(stepId) => {
              setSteps((prev) =>
                prev.map((s, idx) => {
                  if (s.id === stepId) {
                    return { ...s, status: "completed" };
                  }
                  const currentIdx = prev.findIndex((item) => item.id === stepId);
                  if (idx === currentIdx + 1 && (s.status === "locked" || s.status === "LOCKED")) {
                    return { ...s, status: "active" };
                  }
                  return s;
                })
              );
            }}
          />
        </div>
      </div>

      {/* =========================================================================
          STICKY BOTTOM ACTION BAR (FOOTER CONTROLS)
         ========================================================================= */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-[#0A162B]/95 backdrop-blur-2xl border-t border-white/15 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              <Compass size={16} className="text-amber-400" />
              <span>Dashboard Hub</span>
            </Link>

            <span className="text-slate-500 hidden sm:inline">•</span>

            <span className="text-xs text-slate-400 font-medium">
              Active: <strong className="text-amber-300">{activeStep?.title || "Step 1"}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              Exit Journey
            </Link>

            <button
              type="button"
              onClick={() => {
                // Trigger the active step in view
                const stepEl = document.querySelector(`[data-step-id="${activeStep?.id}"]`);
                if (stepEl) {
                  (stepEl as HTMLElement).click();
                } else {
                  // Scroll smoothly to top of steps
                  window.scrollTo({ top: 300, behavior: "smooth" });
                }
              }}
              className="flex-1 sm:flex-none py-2.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Play size={14} className="fill-current" />
              <span>Resume Objective ({activeStep?.title || "Step 1"})</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* SPARK FEEDBACK MODAL */}
      <SparkFeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        sparkTitle={journey.title}
        sparkId={journeyId}
        onSubmitted={(fb) => {
          console.log("Feedback submitted:", fb);
        }}
      />
    </div>
  );
}

