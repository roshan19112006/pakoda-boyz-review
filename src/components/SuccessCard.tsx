"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Check, Star, RotateCcw, HeartHandshake } from "lucide-react";
import GoogleReviewButton from "./GoogleReviewButton";
import { FeedbackReason } from "@/lib/types";

interface SuccessCardProps {
  data: {
    rating: number;
    reasons: FeedbackReason[];
    comments: string;
    customer_name: string;
  };
  onReset: () => void;
}

export default function SuccessCard({ data, onReset }: SuccessCardProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    if (data.comments) {
      navigator.clipboard.writeText(data.comments);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-6 animate-fadeIn">
      {/* Success Badge */}
      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 flex items-center justify-center ring-8 ring-emerald-500/5">
        <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
      </div>

      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Thank you, {data.customer_name || "Valued Guest"}!
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
          Your feedback has been received and forwarded directly to the management of{" "}
          <strong className="text-amber-600 dark:text-amber-400">PAKODA BOYZ BIRYANI</strong>.
        </p>
      </div>

      {/* Submitted Summary Card */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-left space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-amber-500">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-4 h-4"
                fill={star <= data.rating ? "currentColor" : "none"}
                strokeWidth={star <= data.rating ? 1.5 : 2}
              />
            ))}
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-1">
              {data.rating}/5 Stars
            </span>
          </div>
          <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/20">
            Recorded
          </span>
        </div>

        {data.reasons.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {data.reasons.map((r) => (
              <span
                key={r}
                className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 font-medium"
              >
                {r}
              </span>
            ))}
          </div>
        )}

        {data.comments && (
          <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-600 dark:text-slate-400 italic line-clamp-3">
              &quot;{data.comments}&quot;
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-2 text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy your review text to paste on Google</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Prominent Google Review Call To Action */}
      <div className="pt-2 space-y-3">
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
          Would you also like to share your review on Google?
        </p>
        <GoogleReviewButton customerCommentToCopy={data.comments} />
      </div>

      {/* Reset button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center justify-center gap-1.5 mx-auto transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit another feedback</span>
        </button>
      </div>
    </div>
  );
}
