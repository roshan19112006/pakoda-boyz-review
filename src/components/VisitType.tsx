"use client";

import { CheckIcon } from "./GoogleReviewIcons";

interface VisitTypeProps {
  selected: string | null;
  onSelect: (type: string) => void;
}

const VISIT_TYPES = ["Dine in", "Takeaway", "Delivery"];

export default function VisitType({ selected, onSelect }: VisitTypeProps) {
  return (
    <section className="px-4 md:px-8 pb-6" aria-label="Visit type">
      <div className="bg-[#292D3A] rounded-2xl p-4 md:p-5">
        <p className="text-[15px] md:text-[16px] font-normal text-[#E8EAED] leading-snug mb-3.5">
          Did you dine in, take away or get delivery?
        </p>
        <div className="flex flex-wrap gap-2.5 sm:gap-3" role="radiogroup" aria-label="Experience type">
          {VISIT_TYPES.map((type) => {
            const isSelected = selected === type;
            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(type)}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[14px] md:text-[15px] font-medium border transition-all duration-150 cursor-pointer active:scale-95 ${
                  isSelected
                    ? "border-[#8AB4F8] bg-[#8AB4F8]/20 text-[#D2E3FC] shadow-sm"
                    : "border-[#80868B] bg-transparent text-[#E8EAED] hover:bg-white/5"
                }`}
              >
                {isSelected && <CheckIcon className="w-4 h-4 text-[#8AB4F8]" />}
                <span>{type}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
