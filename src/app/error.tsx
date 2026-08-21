"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Safely log error string without circular DOM/Fiber structure
    const msg = error?.message || (typeof error === "string" ? error : "Unknown application error");
    console.error("Zabbot App Error:", msg);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0B1739] text-white">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/15 p-8 rounded-3xl shadow-2xl text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-rose-400 flex items-center justify-center mx-auto shadow-inner">
          <AlertCircle size={28} />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-black tracking-tight text-white">
            Something went wrong
          </h2>
          <p className="text-xs font-medium text-slate-300 leading-relaxed">
            {error?.message || "An unexpected issue occurred while loading this view."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="flex-1 py-3 px-4 rounded-xl bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] font-black text-xs transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
          >
            <RefreshCw size={14} />
            <span>Try Again</span>
          </button>

          <Link
            href="/dashboard"
            className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 border border-white/15 active:scale-95"
          >
            <Home size={14} />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
