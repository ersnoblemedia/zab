"use client";

import React from "react";
import { motion } from "framer-motion";
import { Linkedin, UsersRound } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/i18n/language-context";

const team = [
  {
    name: "Bola Agbonile",
    role: "Founder & Product Lead",
    bio: "Visionary leader bridging heritage and future technology.",
    img: "https://res.cloudinary.com/dgotesgcy/image/upload/l2geidnazjmijfbsovzz.svg",
    linkedin: "https://linkedin.com/in/bolaagbonile/",
  },
  {
    name: "Erete Charles",
    role: "Software Engineer",
    bio: "Architecting high-performance systems and seamless integrations.",
    img: "https://res.cloudinary.com/dgotesgcy/image/upload/jlxuq2lx8nn3zqtlrtpx.jpg",
    linkedin: "https://linkedin.com/in/eretecharles/",
  },
  {
    name: "Kemi Sobande",
    role: "Cultural & Content Consultant",
    bio: "Ensuring cultural and tonal authenticity across experiences.",
    img: "https://res.cloudinary.com/dgotesgcy/image/upload/t39hjuirrhn3uocieib5.jpg",
    linkedin: "#",
  },
];

export default function TeamSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-[#faf9f5] text-[#1A366F]">
      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#1A366F] text-xs font-black uppercase tracking-widest bg-[#FACC15]/20 px-3.5 py-1.5 rounded-full border border-[#FACC15]/40 shadow-sm">
            <UsersRound size={14} className="text-[#FACC15]" />
            <span>{t("team.header")}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-[#1A366F]">
            {t("team.title")}
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              {/* IMAGE CARD */}
              <div className="relative aspect-[4/5] rounded-[26px] overflow-hidden bg-black/40 border border-white/15 transition-all duration-300 group-hover:border-[#FACC15]/50 group-hover:shadow-2xl">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="
                    object-cover
                    grayscale-[30%] brightness-[0.85]
                    group-hover:grayscale-0 group-hover:brightness-100
                    transition-all duration-500 ease-out
                  "
                  unoptimized
                />

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#FACC15] hover:text-[#1A366F] transition-all duration-300"
                >
                  <Linkedin size={14} />
                </a>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1739] via-black/20 to-transparent opacity-90" />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 space-y-0.5">
                  <h3 className="text-white font-black text-sm md:text-base leading-tight">
                    {member.name}
                  </h3>

                  <p className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-[#FACC15]">
                    {member.role}
                  </p>
                </div>

                {/* HOVER BIO OVERLAY */}
                <div className="absolute inset-0 bg-[#0B1739]/90 backdrop-blur-md flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
