"use client";

import { Check, Plus } from "lucide-react";
import { FeedbackReason } from "@/lib/types";
import { FEEDBACK_REASONS } from "@/lib/constants";

interface FeedbackReasonsProps {
  selected: FeedbackReason[];
  onChange: (selected: FeedbackReason[]) => void;
  rating: number;
}

export default function FeedbackReasons({
  selected,
  onChange,
  rating,
}: FeedbackReasonsProps) {
  const toggleReason = (reason: FeedbackReason) => {
    if (selected.includes(reason)) {
      onChange(selected.filter((r) => r !== reason));
    } else {
      onChange([...selected, reason]);
    }
  };

  return (
    <div className="w-full space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {rating <= 2
            ? "What was not satisfactory? (Select all that apply)"
            : rating === 3
            ? "What areas can be improved?"
            : "What did you love most? (Select multiple)"}
        </label>
        {selected.length > 0 && (
          <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
            {selected.length} selected
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {FEEDBACK_REASONS.map((reason) => {
          const isSelected = selected.includes(reason);

          // Highlight specific tags with icons/colors
          const isRice = reason === "Rice quality";
          const isTaste = reason === "Biryani taste";

          return (
            <button
              key={reason}
              type="button"
              onClick={() => toggleReason(reason)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border cursor-pointer select-none active:scale-95 ${
                isSelected
                  ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/30"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-750"
              }`}
            >
              {isSelected ? (
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              ) : (
                <Plus className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span>{reason}</span>
              {isTaste && !isSelected && <span className="text-xs">🍗</span>}
              {isRice && !isSelected && <span className="text-xs">🍚</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
