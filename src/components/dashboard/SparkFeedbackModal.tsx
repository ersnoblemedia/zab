"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, AlertTriangle, Send, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react";

interface SparkFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  sparkTitle?: string;
  sparkId?: string;
  onSubmitted?: (feedback: { rating: number; issues: string[]; comment: string }) => void;
}

const ISSUE_TAGS = [
  { id: "audio_unclear", label: "Pronunciation audio unclear" },
  { id: "translation_error", label: "Translation inaccuracy" },
  { id: "pacing", label: "Pacing too fast / slow" },
  { id: "typo", label: "Typo or spelling error" },
  { id: "other", label: "Other feedback" },
];

export function SparkFeedbackModal({
  isOpen,
  onClose,
  sparkTitle = "Yorùbá Daily Spark",
  sparkId = "spark-lesson",
  onSubmitted,
}: SparkFeedbackModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleIssueTag = (id: string) => {
    setSelectedIssues((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API submission
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (onSubmitted) {
        onSubmitted({ rating, issues: selectedIssues, comment });
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setIsSubmitting(false);
        onClose();
      }, 1500);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="relative w-full max-w-md bg-gradient-to-br from-[#0B1528] via-[#0F1E3D] to-[#162D5A] border border-white/25 rounded-[28px] p-6 sm:p-7 text-white shadow-[0_24px_64px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden"
        >
          {/* TOP DECORATIVE GLOW */}
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-white/10 via-transparent to-transparent pointer-events-none rounded-t-[28px]" />
          <div className="absolute -top-16 -right-16 w-40 h-40 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-slate-300 hover:text-white flex items-center justify-center transition-all z-20"
          >
            <X size={15} />
          </button>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              {/* HEADER */}
              <div className="space-y-1 pr-8">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                  <ShieldCheck size={12} />
                  <span>Module Quality Review</span>
                </div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  Rate This Spark Lesson
                </h3>
                <p className="text-xs text-slate-300 font-medium line-clamp-1">
                  {sparkTitle}
                </p>
              </div>

              {/* STAR RATING */}
              <div className="bg-black/30 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2">
                <span className="text-xs font-semibold text-slate-300">
                  How helpful was this micro-lesson?
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-110 active:scale-95 focus:outline-hidden"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        size={28}
                        className={`transition-colors ${
                          (hoverRating || rating) >= star
                            ? "text-[#FACC15] fill-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                            : "text-slate-600 fill-slate-800"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-bold text-amber-300">
                  {rating === 5
                    ? "Exceptional & Clear"
                    : rating === 4
                    ? "Very Good"
                    : rating === 3
                    ? "Good"
                    : rating === 2
                    ? "Needs Improvement"
                    : "Poor Quality"}
                </span>
              </div>

              {/* REPORT ISSUES CHECKBOXES */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <AlertTriangle size={13} className="text-amber-400" />
                  <span>Report any issues (optional):</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ISSUE_TAGS.map((tag) => {
                    const isSelected = selectedIssues.includes(tag.id);
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => toggleIssueTag(tag.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${
                          isSelected
                            ? "bg-amber-400/25 border-amber-400 text-amber-200 shadow-xs"
                            : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {tag.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ADDITIONAL COMMENTS */}
              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-comment"
                  className="text-xs font-bold text-slate-200 flex items-center gap-1.5"
                >
                  <MessageSquare size={13} className="text-sky-400" />
                  <span>Additional Feedback</span>
                </label>
                <textarea
                  id="feedback-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share suggestions on pronunciation, cultural context, or clarity..."
                  className="w-full bg-black/40 border border-white/15 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-400 transition-colors resize-none"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-[#FACC15] hover:bg-[#eab308] text-[#0A162B] font-extrabold rounded-xl text-sm flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(250,204,21,0.3)] active:scale-95 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-[#0A162B] border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={15} />
                    <span>Submit Lesson Feedback</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4 relative z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(52,211,153,0.3)]">
                <CheckCircle2 size={36} />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-black text-white">Thank You!</h4>
                <p className="text-xs text-slate-300 max-w-xs mx-auto">
                  Your feedback helps improve the quality of Yorùbá learning modules for all learners.
                </p>
              </div>
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
                <span>+15 XP Community Contributor Bonus</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default SparkFeedbackModal;
