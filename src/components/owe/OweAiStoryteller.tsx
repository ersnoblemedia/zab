"use client";

import React, { useState } from "react";
import { Bot, BookOpen, Crown, Zap, Send, Layers, CheckCircle2, Wand2, Loader2, HeartHandshake, Feather, ShoppingBag } from "lucide-react";
import { OweStory } from "@/types/owe";
import { playSuccessChime } from "@/lib/oweAudio";

interface OweAiStorytellerProps {
  onStoryCreated: (story: OweStory) => void;
}

export default function OweAiStoryteller({ onStoryCreated }: OweAiStorytellerProps) {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState<"children" | "youth" | "partner">("children");
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const presetStoryPrompts = [
    {
      title: "Tortoise and the Golden Palm Nut",
      topic: "The Tortoise tries to trick the King's guards to steal a golden palm nut, but gets stuck in a tree.",
      audience: "children" as const,
      tag: "Kids Bedtime",
    },
    {
      title: "Meeting the In-Laws for Sunday Dinner",
      topic: "A non-Yorùbá partner arrives at the in-law family house, learns how to prostrate, greets the elders, and tastes spicy Gbegiri soup.",
      audience: "partner" as const,
      tag: "Partner & In-Laws",
    },
    {
      title: "The Drummer Who Spoke to Kings",
      topic: "A young diaspora youth learns the history of the talking drum (Dùndún) and reconnects with ancestral pride.",
      audience: "youth" as const,
      tag: "Youth Heritage",
    },
    {
      title: "Bargaining at Balogun Market",
      topic: "A hilarious dialogue between a spirited cloth seller and a polite buyer negotiating lace fabric.",
      audience: "partner" as const,
      tag: "Daily Culture",
    },
  ];

  const handleGenerate = async (customTopic?: string) => {
    const finalTopic = customTopic || topic;
    if (!finalTopic.trim()) return;

    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/ai/owe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate_story",
          topic: finalTopic.trim(),
          audience: audience,
          difficulty: difficulty,
        }),
      });

      const data = await res.json();
      if (data.success && data.story) {
        playSuccessChime();
        onStoryCreated(data.story);
        setTopic("");
      } else {
        setErrorMsg("Failed to generate story. Please try another topic.");
      }
    } catch (err) {
      console.error("Story generation error:", err);
      setErrorMsg("Connection error. Please check your network and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
            Òwe AI Storyteller
          </span>
          <span className="text-xs text-slate-500">Gemini-Powered Cultural Tale Generator</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Ask Òwe to Weave an Immersive Story
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Generate customized Yorùbá folktales with accurate tone marks, Do-Re-Mi phonetics, English translation, and cultural morals.
        </p>
      </div>

      {/* QUICK PRESET THEMES */}
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <BookOpen size={14} className="text-amber-600" />
          <span>Choose a Popular Story Archetype or Tap to Customize:</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {presetStoryPrompts.map((p, idx) => {
            const promptColors = [
              "bg-gradient-to-br from-amber-100/90 to-yellow-50/60 border-amber-300 hover:border-amber-500",
              "bg-gradient-to-br from-rose-100/90 to-pink-50/60 border-rose-300 hover:border-rose-500",
              "bg-gradient-to-br from-indigo-100/90 to-purple-50/60 border-indigo-300 hover:border-indigo-500",
              "bg-gradient-to-br from-emerald-100/90 to-teal-50/60 border-emerald-300 hover:border-emerald-500",
            ];
            const badgeColors = [
              "bg-amber-200 text-amber-950 border-amber-400",
              "bg-rose-200 text-rose-950 border-rose-400",
              "bg-indigo-200 text-indigo-950 border-indigo-400",
              "bg-emerald-200 text-emerald-950 border-emerald-400",
            ];

            return (
              <div
                key={idx}
                onClick={() => {
                  setTopic(p.topic);
                  setAudience(p.audience);
                }}
                className={`p-4 rounded-3xl border-2 transition-all cursor-pointer space-y-1.5 group shadow-xs hover:shadow-md hover:-translate-y-0.5 ${promptColors[idx % promptColors.length]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-slate-950 group-hover:text-amber-900">
                    {p.title}
                  </span>
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColors[idx % badgeColors.length]}`}>
                    {p.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed font-medium">
                  {p.topic}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* GENERATION CONTROLS FORM */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-amber-200/90 shadow-xl space-y-6">
        {/* CUSTOM PROMPT INPUT */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-wider text-slate-800">
            Custom Story Topic, Characters or Cultural Setting:
          </label>
          <textarea
            rows={3}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. A bedtime tale about a curious squirrel asking the wise Owl about Yorùbá greeting customs, or preparing a traditional wedding feast..."
            className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-amber-400 transition-colors shadow-inner"
          />
        </div>

        {/* AUDIENCE & DIFFICULTY SELECTORS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800">
              Target Audience:
            </label>
            <div className="flex gap-2">
              {[
                { id: "children", label: "Children" },
                { id: "youth", label: "Youth" },
                { id: "partner", label: "Family" },
              ].map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAudience(a.id as any)}
                  className={`flex-1 p-3 rounded-2xl text-xs font-black transition-all border-2 text-center shadow-xs ${
                    audience === a.id
                      ? "bg-amber-400 text-slate-950 border-amber-500 shadow-md scale-105"
                      : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-wider text-slate-800">
              Difficulty Level:
            </label>
            <div className="flex gap-2">
              {[
                { id: "beginner", label: "Beginner" },
                { id: "intermediate", label: "Intermediate" },
                { id: "advanced", label: "Advanced" },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDifficulty(d.id as any)}
                  className={`flex-1 p-3 rounded-2xl text-xs font-black transition-all border-2 text-center capitalize shadow-xs ${
                    difficulty === d.id
                      ? "bg-sky-500 text-white border-sky-600 shadow-md scale-105"
                      : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-950 text-xs font-bold shadow-xs">
            {errorMsg}
          </div>
        )}

        {/* GENERATE BUTTON */}
        <button
          onClick={() => handleGenerate()}
          disabled={isGenerating || !topic.trim()}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg border-2 border-amber-400 flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Òwe is Weaving Your Yorùbá Story with Audio & Tone Guides...</span>
            </>
          ) : (
            <>
              <Wand2 size={18} />
              <span>Weave Story & Open in Story Reader</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
