"use client";

import React, { useEffect, useState, useCallback } from "react";
import JourneyPath from "@/components/dashboard/JourneyPath";
import { useContentSync } from "@/hooks/useContentSync";
import SparkFeedbackModal from "@/components/dashboard/SparkFeedbackModal";
import { MessageSquarePlus, Star } from "lucide-react";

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

      const res = await fetch(
        `/api/dashboard/journey/${journeyId}`,
        {
          cache: "no-store",
        }
      );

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
    description: "Master essential Yorùbá greetings, cultural etiquette, and tonal fundamentals.",
  };

  const sparks = data?.sparks || data?.data?.sparks || [
    { id: "say-hello", title: "Say Hello (Ẹ kú àárọ̀)", status: "COMPLETED", duration: "10 min" },
    { id: "show-you-care", title: "Show You Care (Ẹ ẹ̀ṣẹ́)", status: "CURRENT", duration: "10 min" },
    { id: "introductions", title: "Introductions (Orúkọ mi ni...)", status: "LOCKED", duration: "10 min" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 text-white min-h-screen bg-[#0B1739] max-w-5xl mx-auto space-y-6">
      {/* TOP HEADER & FEEDBACK TRIGGER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#14224A]/80 border border-white/15 p-6 rounded-3xl backdrop-blur-xl shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-bold text-amber-300">
            <Star size={12} className="fill-amber-300" />
            <span>Interactive Learning Module</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {journey.title}
          </h1>
          {journey.description && (
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {journey.description}
            </p>
          )}
        </div>

        <button
          onClick={() => setIsFeedbackOpen(true)}
          className="self-start sm:self-auto py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white flex items-center gap-2 transition-all active:scale-95 shadow-md"
        >
          <MessageSquarePlus size={16} className="text-amber-400" />
          <span>Rate & Review Lesson</span>
        </button>
      </div>

      {/* JOURNEY PATH */}
      <div className="bg-[#14224A]/60 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-xl">
        <JourneyPath sparks={sparks} />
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
