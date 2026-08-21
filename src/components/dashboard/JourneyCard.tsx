"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Footprints, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { JourneyItem } from "./LearningJourneysSection";

interface JourneyCardProps {
  journey: JourneyItem;
}

export default function JourneyCard({ journey }: JourneyCardProps) {
  return (
    <Link href={`/journey/${journey.id}`}>
      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group bg-gradient-to-br from-white via-amber-50/20 to-sky-50/30 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-amber-200/80 hover:border-sky-400/80 flex flex-col justify-between h-full relative"
      >
        <div className="relative h-36 w-full bg-slate-200 overflow-hidden">
          <Image
            src={journey.imageUrl}
            alt={journey.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* 3D FLOATING STEP BADGE */}
          <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-xl text-[10px] font-black text-amber-300 flex items-center gap-1 shadow-md whitespace-nowrap shrink-0">
            <Compass size={11} className="text-[#FACC15] shrink-0" />
            <span>Journey</span>
          </div>
        </div>

        <div className="p-4 flex flex-col justify-between flex-1">
          <h3 className="text-sm font-black text-[#0B1739] leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 mb-3">
            {journey.title}
          </h3>

          <div className="flex items-center justify-between text-xs font-bold text-slate-500 pt-2 border-t border-slate-100/80">
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-lg">
              <Clock size={12} className="text-slate-500" />
              {journey.duration}
            </span>
            <span className="flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg border border-blue-100">
              <Footprints size={12} className="text-blue-500" />
              {journey.stepsCount} steps
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

