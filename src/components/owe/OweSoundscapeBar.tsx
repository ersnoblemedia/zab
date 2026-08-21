"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Moon, Drum, Music, CloudRain, Radio } from "lucide-react";
import { startSoundscape, stopSoundscape, getCurrentSoundscape } from "@/lib/oweAudio";

export default function OweSoundscapeBar() {
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.12);

  useEffect(() => {
    return () => {
      stopSoundscape();
    };
  }, []);

  const handleToggleSound = (type: "village" | "kalimba" | "drum" | "rain") => {
    if (activeSound === type) {
      stopSoundscape();
      setActiveSound(null);
    } else {
      startSoundscape(type, volume);
      setActiveSound(type);
    }
  };

  const soundscapes = [
    { 
      id: "village", 
      name: "Village Hearth", 
      icon: Moon, 
      desc: "Crickets & Night Ambience",
      activeBg: "bg-indigo-600 text-white border-indigo-400 ring-2 ring-indigo-300",
      idleBorder: "border-indigo-200 hover:border-indigo-300 bg-indigo-50/70 text-indigo-950",
      iconColor: "text-indigo-600"
    },
    { 
      id: "kalimba", 
      name: "Kalimba Lullaby", 
      icon: Music, 
      desc: "African Thumb Piano Chimes",
      activeBg: "bg-amber-500 text-slate-950 border-amber-300 ring-2 ring-amber-300",
      idleBorder: "border-amber-200 hover:border-amber-300 bg-amber-50/70 text-amber-950",
      iconColor: "text-amber-600"
    },
    { 
      id: "drum", 
      name: "Dùndún Heartbeat", 
      icon: Drum, 
      desc: "Gentle Talking Drum Pulse",
      activeBg: "bg-rose-600 text-white border-rose-400 ring-2 ring-rose-300",
      idleBorder: "border-rose-200 hover:border-rose-300 bg-rose-50/70 text-rose-950",
      iconColor: "text-rose-600"
    },
    { 
      id: "rain", 
      name: "Tropical Rain", 
      icon: CloudRain, 
      desc: "Calming Rainforest Breeze",
      activeBg: "bg-teal-600 text-white border-teal-400 ring-2 ring-teal-300",
      idleBorder: "border-teal-200 hover:border-teal-300 bg-teal-50/70 text-teal-950",
      iconColor: "text-teal-600"
    },
  ];

  return (
    <div className="relative z-20">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl bg-gradient-to-r from-white via-amber-50/30 to-white border-2 border-amber-200/90 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0 border-2 border-amber-300 shadow-sm">
            <Radio size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-amber-200/90 px-2.5 py-0.5 rounded-full border border-amber-300 shadow-sm">
                Atmosphere Soundscape
              </span>
              {activeSound && (
                <span className="flex items-center gap-1.5 text-xs text-emerald-800 font-black bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-sm animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Active: {activeSound.toUpperCase()}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 font-semibold hidden sm:block">
              Immerse in gentle background acoustic ambience while reading & listening
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {soundscapes.map((s) => {
            const isActive = activeSound === s.id;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => handleToggleSound(s.id as any)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center gap-2 border-2 shadow-sm ${
                  isActive
                    ? `${s.activeBg} shadow-md scale-105`
                    : `${s.idleBorder} hover:scale-102`
                }`}
                title={s.desc}
              >
                <Icon size={15} className={isActive ? "text-current" : s.iconColor} />
                <span>{s.name}</span>
                {isActive && (
                  <span className="flex gap-0.5 items-end h-3">
                    <span className="w-0.5 h-3 bg-current rounded-full animate-bounce" />
                    <span className="w-0.5 h-2 bg-current rounded-full animate-bounce [animation-delay:0.15s]" />
                    <span className="w-0.5 h-3.5 bg-current rounded-full animate-bounce [animation-delay:0.3s]" />
                  </span>
                )}
              </button>
            );
          })}

          {activeSound && (
            <button
              onClick={() => {
                stopSoundscape();
                setActiveSound(null);
              }}
              className="p-2 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-rose-300 transition-all text-xs font-black shadow-sm flex items-center gap-1"
              title="Stop Ambient Sound"
            >
              <VolumeX size={15} />
              <span className="text-[11px]">Stop</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
