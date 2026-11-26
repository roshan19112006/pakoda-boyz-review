"use client";

import { useState } from "react";
import { Send, User, Phone, CheckCircle2, AlertCircle, Copy, Check, MessageSquare } from "lucide-react";
import { FeedbackReason } from "@/lib/types";
import { submitCustomerFeedback } from "@/lib/db";
import confetti from "canvas-confetti";
import GoogleReviewButton from "./GoogleReviewButton";

interface CustomerFormProps {
  rating: number;
  reasons: FeedbackReason[];
  onSuccess: (submittedData: {
    rating: number;
    reasons: FeedbackReason[];
    comments: string;
    customer_name: string;
  }) => void;
}

export default function CustomerForm({
  rating,
  reasons,
  onSuccess,
}: CustomerFormProps) {
  const [comments, setComments] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerContact, setCustomerContact] = useState<string>("");
  // Honeypot for spam bots
  const [honeypot, setHoneypot] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Adaptive placeholder based on rating
  const getPlaceholder = () => {
    if (rating === 1) {
      return "Please tell us what went wrong (e.g. cold food, missing item, wait time). Our management reads this directly.";
    }
    if (rating === 2) {
      return "How can we improve? Let us know what didn't meet your expectations today.";
    }
    if (rating === 3) {
      return "Tell us how we can turn your 3-star visit into a 5-star experience next time!";
    }
    if (rating === 4) {
      return "What did you enjoy most about the biryani and starters today?";
    }
    return "Tell us why you loved PAKODA BOYZ BIRYANI! Mention your favourite dish, rice aroma, or staff experience!";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      // Spam bot detected silently
      return;
    }

    if (rating < 1 || rating > 5) {
      setErrorMsg("Please select a star rating first.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await submitCustomerFeedback({
        rating,
        reasons,
        comments,
        customer_name: customerName.trim() || "Valued Guest",
        customer_contact: customerContact.trim() || undefined,
        source: "nfc_qr_landing",
      });

      if (res.success) {
        // Trigger celebratory confetti for 4 and 5 stars
        if (rating >= 4) {
          try {
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.65 },
              colors: ["#f59e0b", "#ef4444", "#10b981", "#3b82f6"],
            });
          } catch {
            // Ignore if canvas is disabled
          }
        }

        onSuccess({
          rating,
          reasons,
          comments,
          customer_name: customerName.trim() || "Valued Guest",
        });
      } else {
        setErrorMsg(res.error || "Failed to submit. Please try again.");
      }
    } catch (err: any) {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      {/* Honeypot field for bot protection */}
      <input
        type="text"
        name="website_url"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        autoComplete="off"
        tabIndex={-1}
      />

      {/* Comment text area */}
      <div className="space-y-1.5">
        <label
          htmlFor="comments"
          className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between"
        >
          <span>Tell us why you selected this rating:</span>
          <span className="text-[11px] text-slate-400 font-normal">
            {comments.length}/500
          </span>
        </label>
        <div className="relative">
          <textarea
            id="comments"
            rows={3}
            maxLength={500}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder={getPlaceholder()}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 resize-none shadow-inner"
          />
        </div>
      </div>

      {/* Optional Contact info fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="relative">
          <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your Name (Optional)"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-200"
          />
        </div>
        <div className="relative">
          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="tel"
            value={customerContact}
            onChange={(e) => setCustomerContact(e.target.value)}
            placeholder="Phone / WhatsApp (Optional)"
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-200"
          />
        </div>
      </div>

      {/* Error alert */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs sm:text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-200 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Feedback</span>
          </>
        )}
      </button>
    </form>
  );
}
