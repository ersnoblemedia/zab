"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";

export interface FeatureCardData {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  icon?: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  fallbackImageSrc?: string;
  href?: string;
  buttonText: string;
  buttonBgClass: string;
  bgClass: string;
  textClass?: string;
  onClick?: () => void;
}

export default function InteractiveFeatureCard({
  title,
  description,
  badge,
  icon,
  imageSrc,
  imageAlt,
  fallbackImageSrc = "/mascots/Owe.png",
  href,
  buttonText,
  buttonBgClass,
  bgClass,
  textClass = "text-[#0B1739]",
  onClick,
}: FeatureCardData) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={`${bgClass} rounded-[28px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.6)] ${textClass} flex flex-col justify-between relative overflow-hidden h-[270px] w-full border border-white/50 group transition-all duration-300`}
    >
      {/* APPLE SPECULAR AMBIENT LIGHTING OVERLAYS */}
      <div className="absolute top-0 inset-x-0 h-[45%] bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none rounded-t-[28px]" />
      <div className="absolute -top-12 -left-12 w-44 h-44 bg-white/20 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-black/5 rounded-full blur-2xl pointer-events-none" />

      {/* TOP CONTENT AREA */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* HEADER BADGE ROW (STANDARDIZED HEIGHT) */}
        <div className="h-9 flex items-center gap-2 mb-3">
          {icon && (
            <div className="w-9 h-9 rounded-[14px] bg-white/85 backdrop-blur-xl border border-white/70 flex items-center justify-center text-[#0B1739] shadow-[0_2px_8px_rgba(0,0,0,0.06)] shrink-0 transition-transform duration-300 group-hover:scale-105">
              {icon}
            </div>
          )}
          {badge && (
            <div className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-xl border border-white/70 px-3 py-1.5 rounded-full text-[11px] font-extrabold shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-[#0A2540] whitespace-nowrap shrink-0">
              <Zap size={11} className="text-amber-500 fill-amber-400 shrink-0" />
              <span>{badge}</span>
            </div>
          )}
        </div>

        {/* TITLE (UNIFORM HEIGHT TO ALIGN SUBTITLES ACROSS 1 & 2-LINE TITLES) */}
        <div className="min-h-[3.25rem] flex items-center mb-1">
          <h3 className={`text-[1.35rem] font-extrabold tracking-[-0.02em] leading-tight line-clamp-2 ${textClass}`}>
            {title}
          </h3>
        </div>

        {/* DESCRIPTION (UNIFORM PADDING & LINE CLAMP) */}
        {description && (
          <p className={`text-xs font-semibold opacity-85 max-w-[175px] line-clamp-2 leading-relaxed ${textClass}`}>
            {description}
          </p>
        )}
      </div>

      {/* 3D FLOATING MASCOT IMAGE */}
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [0, 1.5, -1.5, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        className="absolute right-1 bottom-1 w-32 h-32 pointer-events-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)] z-10"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-contain transform group-hover:scale-108 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImageSrc;
          }}
        />
      </motion.div>

      {/* BOTTOM BUTTON (PINNED TO BOTTOM ROW) */}
      <div className="mt-auto pt-3 z-20">
        {href ? (
          <Link href={href} className="inline-block">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`${buttonBgClass} font-extrabold py-2.5 px-6 rounded-full text-xs shadow-[0_4px_16px_rgba(0,0,0,0.15)] border border-white/30 backdrop-blur-md transition-all tracking-tight`}
            >
              {buttonText}
            </motion.button>
          </Link>
        ) : (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onClick}
            className={`${buttonBgClass} font-extrabold py-2.5 px-6 rounded-full text-xs shadow-[0_4px_16px_rgba(0,0,0,0.15)] border border-white/30 backdrop-blur-md transition-all tracking-tight`}
          >
            {buttonText}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}


