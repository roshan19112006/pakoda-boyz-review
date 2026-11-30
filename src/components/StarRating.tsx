"use client";

import { useState } from "react";
import { GoogleStarIcon } from "./GoogleReviewIcons";

interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  error?: string | null;
  disabled?: boolean;
}

export const RATING_LABELS: Record<number, string> = {
  1: "1 Star – Poor",
  2: "2 Stars – Needs Improvement",
  3: "3 Stars – Good",
  4: "4 Stars – Very Good",
  5: "5 Stars – Excellent",
};

export default function StarRating({ value, onChange, error, disabled }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number>(0);

  const displayRating = hoverRating || value;

  const handleStarClick = (star: number) => {
    if (disabled) return;
    onChange(star);
  };

  return (
    <section className="flex flex-col items-center px-4 md:px-8 pt-2 pb-5 md:py-6" aria-label="Overall rating">
      <div
        className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6"
        role="radiogroup"
        aria-label="Rate your overall experience"
        onMouseLeave={() => setHoverRating(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= displayRating;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
              onMouseEnter={() => setHoverRating(star)}
              onClick={() => handleStarClick(star)}
              className="p-1 md:p-1.5 rounded-full transition-transform duration-150 ease-out hover:scale-115 active:scale-90 focus-visible:outline-2 focus-visible:outline-[#8AB4F8] cursor-pointer"
            >
              <GoogleStarIcon
                filled={filled}
                className="w-9 h-9 sm:w-11 sm:h-11 md:w-13 md:h-13 transition-all duration-150"
              />
            </button>
          );
        })}
      </div>

      <div className="min-h-6 md:min-h-7 mt-2.5 md:mt-3 flex items-center justify-center">
        {displayRating > 0 ? (
          <p className="text-[14px] sm:text-[15px] md:text-[16px] font-medium text-[#E8EAED] animate-fade-slide tracking-[0.01em]">
            {RATING_LABELS[displayRating]}
          </p>
        ) : error ? (
          <p role="alert" className="text-[13px] md:text-[14px] text-[#F28B82] animate-fade-slide">
            {error}
          </p>
        ) : (
          <p className="text-[13px] md:text-[14px] text-[#9AA0A6]">Tap a star to rate</p>
        )}
      </div>
    </section>
  );
}
