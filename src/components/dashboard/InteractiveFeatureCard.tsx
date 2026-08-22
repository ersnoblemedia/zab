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
  descriptionClass?: string;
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
  textClass = "text-[#0A162B]",
  descriptionClass,
  onClick,
}: FeatureCardData) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={`${bgClass} rounded-[28px] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.6)] ${textClass} flex flex-col justify-between relative overflow-hidden min-h-[280px] w-full border border-white/50 group transition-all duration-300`}
    >
      {/* AMBIENT LIGHTING OVERLAYS */}
      <div className="absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-white/30 via-white/10 to-transparent pointer-events-none rounded-t-[28px]" />
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/5 rounded-full blur-2xl pointer-events-none" />

      {/* TOP CONTENT AREA */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* HEADER BADGE ROW */}
        <div className="h-10 flex items-center gap-2 mb-3">
          {icon && (
            <div className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md border border-white/80 flex items-center justify-center text-[#0A162B] shadow-[0_2px_8px_rgba(0,0,0,0.06)] shrink-0 transition-transform duration-300 group-hover:scale-105">
              {icon}
            </div>
          )}
          {badge && (
            <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-white/80 px-3.5 py-1.5 rounded-full text-xs font-black shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-[#0A162B] whitespace-nowrap shrink-0">
              <Zap size={13} className="text-amber-500 fill-amber-400 shrink-0" />
              <span>{badge}</span>
            </div>
          )}
        </div>

        {/* TITLE */}
        <div className="min-h-[3rem] flex items-center mb-1.5">
          <h3 className={`text-[1.4rem] font-black tracking-tight leading-tight line-clamp-2 ${textClass}`}>
            {title}
          </h3>
        </div>

        {/* DESCRIPTION */}
        {description && (
          <p className={`text-xs font-semibold leading-relaxed max-w-[170px] sm:max-w-[200px] line-clamp-2 ${descriptionClass || (textClass.includes("text-white") ? "text-white/85" : "text-[#0A162B]/80")}`}>
            {description}
          </p>
        )}
      </div>

      {/* CIRCULAR WHITE MASCOT AVATAR (MATCHING SCREENSHOT) */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute right-2.5 bottom-2.5 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/95 border-2 border-white shadow-[0_10px_24px_rgba(0,0,0,0.12)] flex items-center justify-center p-2.5 z-10 group-hover:scale-105 transition-transform duration-300"
      >
        <div className="relative w-full h-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = fallbackImageSrc;
            }}
          />
        </div>
      </motion.div>

      {/* BOTTOM ACTION BUTTON */}
      <div className="mt-auto pt-4 z-20">
        {href ? (
          <Link href={href} className="inline-block">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`${buttonBgClass} font-black py-2.5 px-6 rounded-full text-xs shadow-[0_4px_16px_rgba(0,0,0,0.18)] border border-white/20 backdrop-blur-md transition-all tracking-tight`}
            >
              {buttonText}
            </motion.button>
          </Link>
        ) : (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onClick}
            className={`${buttonBgClass} font-black py-2.5 px-6 rounded-full text-xs shadow-[0_4px_16px_rgba(0,0,0,0.18)] border border-white/20 backdrop-blur-md transition-all tracking-tight`}
          >
            {buttonText}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}



