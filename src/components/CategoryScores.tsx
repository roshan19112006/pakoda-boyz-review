"use client";

import { GoogleStarIcon } from "./GoogleReviewIcons";

interface CategoryScoresProps {
  scores: {
    food: number;
    service: number;
    atmosphere: number;
  };
  onChange: (key: "food" | "service" | "atmosphere", score: number) => void;
}

const CATEGORIES = [
  { key: "food" as const, label: "Food" },
  { key: "service" as const, label: "Service" },
  { key: "atmosphere" as const, label: "Atmosphere" },
];

export default function CategoryScores({ scores, onChange }: CategoryScoresProps) {
  return (
    <section className="px-4 pb-5 space-y-3.5" aria-label="Category ratings">
      {CATEGORIES.map(({ key, label }) => {
        const currentScore = scores[key];
        return (
          <div key={key} className="flex items-center justify-between min-h-[34px]">
            <span className="text-[16px] font-normal text-[#E8EAED]">{label}</span>
            <div className="flex items-center gap-3" role="radiogroup" aria-label={`${label} rating`}>
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= currentScore;
                return (
                  <button
                    key={star}
                    type="button"
                    role="radio"
                    aria-checked={currentScore === star}
                    aria-label={`${label} ${star} ${star === 1 ? "star" : "stars"}`}
                    onClick={() => onChange(key, currentScore === star ? 0 : star)}
                    className="p-0.5 rounded-full transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-2 focus-visible:outline-[#8AB4F8] cursor-pointer"
                  >
                    <GoogleStarIcon
                      filled={filled}
                      className="w-[26px] h-[26px] transition-all duration-150"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
