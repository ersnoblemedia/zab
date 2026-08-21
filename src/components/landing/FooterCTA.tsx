"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Linkedin,
  Youtube,
  ShieldCheck,
  LucideProps,
  Crown,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/language-context";

interface SocialLinkProps {
  icon: React.ComponentType<LucideProps>;
  href: string;
  label: string;
}

export default function FooterCTA() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const handleSubscribe = async () => {
    if (!email) return;

    setLoading(true);

    try {
      await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      setEmail("");
      alert("Subscribed successfully!");
    } catch (err) {
      alert("Subscription failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative pt-12 pb-8 overflow-hidden bg-[#faf9f5] text-[#1A366F]">

      <div className="container max-w-5xl mx-auto px-5 relative z-10">

        {/* MAIN CTA CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="py-14 px-6 md:px-16 text-center border border-[#D9E1EE] shadow-xl relative overflow-hidden bg-gradient-to-br from-[#1A366F] via-[#162C5B] to-[#0D1C3A] rounded-[36px] text-white">

            {/* GLOW ORBS */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-[#FACC15]/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-[#6CCEEA]/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center gap-7">

              {/* LOGO */}
              <div className="w-40 h-16 relative">
                <Image
                  src="/zabbot-logo_white.svg"
                  alt="Zabbot Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* HEADLINE */}
              <h2 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight italic">
                {t("footer.stayConnected")} <br />
                <span className="text-[#FACC15] not-italic">
                  {t("footer.stayCultural")}
                </span>
              </h2>

              {/* EMAIL INPUT */}
              <div className="w-full max-w-md flex flex-col gap-3">
                <div className="flex items-center bg-black/30 border border-white/20 rounded-2xl overflow-hidden shadow-xl p-1">
                  <input
                    type="email"
                    placeholder={t("footer.emailPlaceholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 bg-transparent outline-none text-sm text-white placeholder-slate-300"
                  />

                  <button
                    onClick={handleSubscribe}
                    disabled={loading}
                    className="bg-[#FACC15] hover:bg-[#eab308] text-[#1A366F] font-black px-6 py-3.5 rounded-xl transition flex items-center gap-2 shrink-0 active:scale-95 shadow-md"
                  >
                    <span>Join</span>
                    <ArrowRight size={18} />
                  </button>
                </div>

                {/* SUBTITLE */}
                <p className="text-xs text-slate-200 font-medium">
                  {t("footer.subtitle")}
                </p>
              </div>

              {/* TRUST BADGE */}
              <div className="flex items-center gap-2 text-slate-200 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck size={16} className="text-[#6CCEEA]" />
                <span>{t("footer.trust")}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FOOTER LINKS & LEGAL */}
        <div className="mt-14 flex flex-col items-center gap-8">

          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-extrabold text-[#1A366F] uppercase tracking-widest">
            <Link href="/dashboard" className="hover:text-[#FACC15] transition-colors">App Dashboard</Link>
            <Link href="/journey/1" className="hover:text-[#FACC15] transition-colors">Journeys</Link>
            <Link href="/ai/ore" className="hover:text-[#FACC15] transition-colors">AI Tutor</Link>
            <Link href="/marketplace" className="hover:text-[#FACC15] transition-colors">Marketplace</Link>
            <Link href="/terms" className="hover:text-[#FACC15] transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-[#FACC15] transition-colors">Privacy</Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <SocialLink
              icon={Youtube}
              href="https://www.youtube.com/@zabbotlearning"
              label="YouTube"
            />
            <SocialLink
              icon={Linkedin}
              href="https://www.linkedin.com/company/zabbot/"
              label="LinkedIn"
            />
          </div>

          {/* Payment Badges */}
          <div className="flex items-center gap-8 opacity-60 hover:opacity-100 transition-opacity">
            <Image src="/payment/stripe.svg" alt="Stripe" width={50} height={25} />
            <Image src="/payment/paypal.svg" alt="Paypal" width={90} height={22} />
          </div>

          {/* Copyright */}
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-black text-center">
            © {new Date().getFullYear()} Zabbot • {t("footer.legal")}
          </p>
        </div>

      </div>
    </footer>
  );
}

/* SOCIAL LINK */
function SocialLink({ icon: Icon, href, label }: SocialLinkProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.9 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-12 h-12 rounded-2xl bg-[#1A366F] border border-[#1A366F]/20 flex items-center justify-center text-white hover:bg-[#FACC15] hover:text-[#1A366F] transition-all duration-300 shadow-md"
    >
      <Icon size={20} strokeWidth={2.5} />
    </motion.a>
  );
}
