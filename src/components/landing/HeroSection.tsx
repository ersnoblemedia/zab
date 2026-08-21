"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QuickSparkModal } from "./QuickSparkModal";
import {
  Play,
  Crown,
  Zap,
  Target,
  Heart,
  X,
} from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/i18n/language-context";

/**
 * NEURAL WORLD MAP COMPONENT
 */
function NeuralWorldMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const continentNodes = [
      { x: 15, y: 25 },
      { x: 25, y: 20 },
      { x: 20, y: 35 },
      { x: 30, y: 65 },
      { x: 35, y: 80 },
      { x: 32, y: 55 },
      { x: 50, y: 25 },
      { x: 55, y: 20 },
      { x: 52, y: 30 },
      { x: 50, y: 50 },
      { x: 55, y: 65 },
      { x: 60, y: 45 },
      { x: 52, y: 40 },
      { x: 75, y: 30 },
      { x: 85, y: 25 },
      { x: 70, y: 40 },
      { x: 80, y: 50 },
      { x: 85, y: 75 },
      { x: 90, y: 85 },
    ];

    let particles: any[] = [];
    const connectionDistance = 110;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      particles = [];
      continentNodes.forEach((node) => {
        for (let i = 0; i < 4; i++) {
          const tx = (node.x / 100) * canvas.width;
          const ty = (node.y / 100) * canvas.height;

          particles.push({
            x: tx + (Math.random() - 0.5) * 100,
            y: ty + (Math.random() - 0.5) * 100,
            tx,
            ty,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 1.2 + 0.8,
          });
        }
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
      ctx.fillStyle = "rgba(250, 204, 21, 0.3)";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        const distFromTarget = Math.sqrt(
          Math.pow(p.x - p.tx, 2) + Math.pow(p.y - p.ty, 2)
        );

        if (distFromTarget > 60) {
          p.vx += (p.tx - p.x) * 0.001;
          p.vy += (p.ty - p.y) * 0.001;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.lineWidth = (1 - dist / connectionDistance) * 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    init();
    draw();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      className="absolute inset-0 z-0 pointer-events-none opacity-50"
      ref={canvasRef}
    />
  );
}

export default function HeroSection() {
  const [isSparkOpen, setIsSparkOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // 🌍 I18N HOOK
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 pt-10 pb-16 bg-gradient-to-b from-[#e0f2fe]/90 via-[#f0f9ff] to-[#f8fafc] text-[#1A366F]">
      {/* BACKGROUND CANVAS & BLOBS */}
      <div className="absolute inset-0 z-0">
        <NeuralWorldMap />

        <motion.div
          animate={{ x: [0, 40, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[65%] h-[65%] rounded-full bg-[#FACC15]/15 blur-[120px] -z-10 pointer-events-none"
        />

        <motion.div
          animate={{ x: [0, -30, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-5%] w-[55%] h-[55%] rounded-full bg-[#6CCEEA]/20 blur-[120px] -z-10 pointer-events-none"
        />
      </div>

      <div className="container max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10 relative">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left space-y-7"
        >
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FACC15]/15 border border-[#FACC15]/30 shadow-sm text-[#1A366F] text-xs font-black uppercase tracking-widest backdrop-blur-md">
            <Crown size={14} className="animate-pulse text-[#FACC15]" />
            <span>{t("hero.badge")}</span>
          </div>

          {/* TITLE */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tight leading-[1.08] text-[#1A366F]">
            {t("hero.title")}
          </h1>

          {/* SUBTITLE */}
          <p className="text-[#5D6D8C] text-base md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            {t("hero.subtitle")}
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start pt-2">
            <motion.button
              onClick={() => setIsSparkOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-4 bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 shadow-[0_8px_25px_rgba(250,204,21,0.35)] active:scale-95 transition-all"
            >
              <Zap size={16} className="text-[#1A366F] fill-[#1A366F]" />
              <span>Quick Heritage Quiz</span>
            </motion.button>

            <motion.button
              onClick={() => setIsVideoOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-4 bg-white/80 hover:bg-white text-[#1A366F] border border-[#D9E1EE] rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm active:scale-95 transition-all"
            >
              <div className="bg-[#1A366F] p-1 rounded-full text-white">
                <Play size={12} fill="#ffffff" className="ml-0.5" />
              </div>
              <span>{t("hero.ctaSecondary")}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (VISUAL MASCOT & PULSE STATS) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative flex justify-center items-center"
        >
          {/* FLOATING DASHBOARD PULSE METRICS */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 -right-2 md:right-2 p-4 rounded-3xl bg-white/90 backdrop-blur-2xl border border-[#D9E1EE] shadow-xl z-30 hidden sm:block"
          >
            <div className="space-y-3">
              <p className="text-[10px] text-[#1A366F] uppercase font-black tracking-[0.2em] text-center">
                Dashboard Pulse
              </p>

              <div className="flex items-center gap-3">
                <DashboardMetric
                  icon={Target}
                  color="text-[#FACC15]"
                  value="3 / 5"
                  label="Lessons"
                />
                <DashboardMetric
                  icon={Zap}
                  color="text-[#FACC15]"
                  value="1.2k"
                  label="XP"
                />
                <DashboardMetric
                  icon={Heart}
                  color="text-rose-500"
                  value="4"
                  label="Hearts"
                />
              </div>
            </div>
          </motion.div>

          {/* MASCOT GRAPHIC */}
          <div className="relative w-full max-w-[460px] z-10">
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square w-full"
            >
              <Image
                src="/mascots/parrot_map.png"
                alt="Zabbot Mascot"
                fill
                className="object-contain drop-shadow-[0_20px_50px_rgba(56,189,248,0.3)]"
                priority
              />
            </motion.div>

            {/* FLAGS SVG IMAGE */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-2 -left-2 sm:left-4 z-30"
            >
              <Image
                src="/flags.svg"
                alt="Heritage Flags"
                width={380}
                height={50}
                className="w-auto h-10 sm:h-12 object-contain drop-shadow-md"
              />
            </motion.div>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-sky-500/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>

      {/* MODALS */}
      <QuickSparkModal
        isOpen={isSparkOpen}
        onClose={() => setIsSparkOpen(false)}
      />
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
}

/* DASHBOARD METRIC */
function DashboardMetric({
  icon: Icon,
  color,
  value,
  label,
}: {
  icon: any;
  color: string;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-[#F7F1E6]/80 border border-[#D9E1EE] shadow-sm min-w-[64px]">
      <Icon size={18} className={color} strokeWidth={2.5} />
      <p className="text-sm font-black text-[#1A366F]">{value}</p>
      <p className="text-[8px] font-bold text-[#5D6D8C] uppercase tracking-tight">
        {label}
      </p>
    </div>
  );
}

/* VIDEO MODAL */
function VideoModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-[32px] overflow-hidden shadow-2xl border border-sky-400/30 z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-all active:scale-95"
            >
              <X size={20} />
            </button>

            <iframe
              src="https://www.youtube.com/embed/mWBvbeLHVYs?autoplay=1"
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
