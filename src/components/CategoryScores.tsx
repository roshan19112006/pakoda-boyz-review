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
    <section className="px-4 md:px-8 pb-5" aria-label="Category ratings">
      <div className="space-y-3.5 md:space-y-0 md:grid md:grid-cols-3 md:gap-4">
        {CATEGORIES.map(({ key, label }) => {
          const currentScore = scores[key];
          return (
            <div
              key={key}
              className="flex items-center justify-between min-h-[34px] md:min-h-0 md:flex-col md:items-start md:bg-[#292D3A]/60 md:p-4 md:rounded-2xl md:border md:border-[#3C4043]/50 md:gap-2.5"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[15px] md:text-[15px] font-normal md:font-medium text-[#E8EAED]">
                  {label}
                </span>
                {currentScore > 0 && (
                  <span className="hidden md:inline-block text-xs font-semibold text-[#8AB4F8]">
                    {currentScore}/5
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3" role="radiogroup" aria-label={`${label} rating`}>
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
                      className="p-0.5 rounded-full transition-transform duration-150 hover:scale-115 active:scale-90 focus-visible:outline-2 focus-visible:outline-[#8AB4F8] cursor-pointer"
                    >
                      <GoogleStarIcon
                        filled={filled}
                        className="w-[26px] h-[26px] md:w-[28px] md:h-[28px] transition-all duration-150"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
