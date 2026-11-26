"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { RATING_PROMPTS } from "@/lib/constants";

interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  disabled?: boolean;
}

export default function StarRating({ value, onChange, disabled }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number>(0);

  const activeRating = hoverRating || value;

  return (
    <div className="w-full flex flex-col items-center">
      {/* 5 Stars row */}
      <div 
        className="flex items-center justify-center gap-2 sm:gap-3 py-2"
        onMouseLeave={() => setHoverRating(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeRating;
          const isCurrentSelected = star === value;

          return (
            <button
              key={star}
              type="button"
              disabled={disabled}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHoverRating(star)}
              className={`p-1.5 sm:p-2.5 rounded-full transition-all duration-200 transform focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 active:scale-90 ${
                isFilled
                  ? "text-amber-400 drop-shadow-[0_2px_8px_rgba(251,188,4,0.45)] hover:scale-115"
                  : "text-slate-300 dark:text-slate-700 hover:text-slate-400 dark:hover:text-slate-600 hover:scale-105"
              } ${isCurrentSelected ? "animate-star-pop scale-110" : ""}`}
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
            >
              <Star
                className="w-10 h-10 sm:w-12 sm:h-12 transition-colors duration-200"
                fill={isFilled ? "currentColor" : "none"}
                strokeWidth={isFilled ? 1.5 : 1.8}
              />
            </button>
          );
        })}
      </div>

      {/* Dynamic Feedback label below stars */}
      <div className="min-h-[2.5rem] mt-1 text-center transition-all duration-300">
        {activeRating > 0 ? (
          <div className="animate-fadeIn">
            <span
              className={`inline-block font-semibold text-base sm:text-lg tracking-tight ${
                activeRating >= 4
                  ? "text-emerald-600 dark:text-emerald-400"
                  : activeRating === 3
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {RATING_PROMPTS[activeRating]?.label}
            </span>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {RATING_PROMPTS[activeRating]?.subtext}
            </p>
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 italic">
            Tap a star to rate your dining experience
          </p>
        )}
      </div>
    </div>
  );
}
