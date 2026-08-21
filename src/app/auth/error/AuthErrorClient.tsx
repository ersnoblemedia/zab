"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthErrorClient() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1739] text-white">
      <div className="text-center space-y-4">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-bold text-slate-300">
          Entering Zabbot Dashboard...
        </p>
      </div>
    </div>
  );
}