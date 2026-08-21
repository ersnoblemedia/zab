"use client";

import React from "react";
import Link from "next/link";
import { UserCheck, Star, ShieldCheck, MessageSquare, ArrowLeft, Award, Crown } from "lucide-react";

export default function MarketplacePage() {
  const coaches = [
    {
      id: "c1",
      name: "Àdùnní Ògúnyẹmí",
      title: "Senior Yorùbá Linguist & Elder Tutor",
      rating: 4.98,
      reviews: 124,
      specialty: "Òwe Proverbs & Tone Mastery",
      hourlyRate: "$35/hr",
      dialect: "Standard Yorùbá (Àyànfẹ́)",
    },
    {
      id: "c2",
      name: "Bámidélé Akíndẹ́lẹ́",
      title: "Cultural Historian & Conversational Coach",
      rating: 4.95,
      reviews: 89,
      specialty: "Historical Lore & Daily Fluency",
      hourlyRate: "$40/hr",
      dialect: "Ẹ̀gbá & Traditional",
    },
    {
      id: "c3",
      name: "Yewándé Adébáyọ̀",
      title: "Youth Accent & Phonetics Specialist",
      rating: 4.92,
      reviews: 67,
      specialty: "Pronunciation & Tone Drills",
      hourlyRate: "$30/hr",
      dialect: "Ìjẹ̀bú Heritage",
    },
  ];

  return (
    <div className="min-h-screen bg-texture-black text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#FACC15]/20 text-[#FACC15] text-xs font-black uppercase tracking-wider border border-[#FACC15]/30 flex items-center gap-1.5">
                <Crown size={12} />
                Human Coaching Network
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Yorùbá Cultural Mentors & Coaches
            </h1>
            <p className="text-sm font-medium text-slate-300 mt-1">
              Connect with native speakers and cultural scholars for 1-on-1 personalized sessions.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="self-start md:self-auto py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all flex items-center gap-2 border border-white/15 active:scale-95 shrink-0"
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </Link>
        </div>

        {/* COACHES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coaches.map((coach) => (
            <div
              key={coach.id}
              className="bg-white/5 border border-white/15 rounded-3xl p-6 backdrop-blur-2xl flex flex-col justify-between space-y-6 hover:border-[#FACC15]/50 transition-all duration-300 group shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FACC15] to-amber-500 p-0.5 shadow-md">
                    <div className="w-full h-full bg-[#121212] rounded-[14px] flex items-center justify-center text-[#FACC15]">
                      <UserCheck size={28} />
                    </div>
                  </div>
                  <span className="text-sm font-black text-[#FACC15] bg-[#FACC15]/10 px-3 py-1 rounded-full border border-[#FACC15]/30">
                    {coach.hourlyRate}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-[#FACC15] transition-colors">
                    {coach.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-300 mt-0.5">{coach.title}</p>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-300 font-semibold pt-1">
                  <div className="flex items-center gap-1 text-[#FACC15]">
                    <Star size={14} className="fill-[#FACC15]" />
                    <span>{coach.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{coach.reviews} sessions</span>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Specialty:</span>
                    <span className="font-bold text-white">{coach.specialty}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Dialect:</span>
                    <span className="font-bold text-white">{coach.dialect}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => alert(`Booking flow for ${coach.name} will open soon!`)}
                className="w-full py-3 rounded-xl bg-[#FACC15] hover:bg-[#eab308] text-[#121212] font-black text-xs transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
              >
                <MessageSquare size={16} />
                <span>Book 1-on-1 Session</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
