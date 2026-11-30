"use client";

import { CheckIcon, GoogleStarIcon } from "./GoogleReviewIcons";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { RATING_LABELS } from "./StarRating";
import { CheckCircle2 } from "lucide-react";

interface SuccessCardProps {
  data: {
    feedback: string;
    rating: number;
    submissionDate: string;
    submissionTime: string;
    whatsappStatus: string;
  };
  onReset: () => void;
}

export default function SuccessCard({ data, onReset }: SuccessCardProps) {
  return (
    <div className="px-4 md:px-8 py-8 md:py-12 space-y-6 md:space-y-7 animate-fade-slide text-left max-w-2xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-3.5">
        {/* Blue Circle with Checkmark */}
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#8AB4F8]/15 border border-[#8AB4F8]/40 flex items-center justify-center">
          <CheckIcon className="w-8 h-8 md:w-10 md:h-10 text-[#8AB4F8]" />
        </div>

        <h2 className="text-[22px] md:text-[26px] font-medium text-[#E8EAED]">
          Thank you for your feedback!
        </h2>

        <p className="text-[14px] md:text-[16px] text-[#9AA0A6] max-w-[420px] leading-relaxed">
          We appreciate your time and will work to improve your experience.
        </p>

        {/* Stars display */}
        <div className="flex items-center gap-2 pt-1" aria-label={`Rated ${data.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((star) => (
            <GoogleStarIcon key={star} filled={star <= data.rating} className="w-6 h-6 md:w-7 md:h-7" />
          ))}
        </div>

        <p className="text-[14px] md:text-[15px] text-[#E8EAED] font-medium">
          {RATING_LABELS[data.rating] || `${data.rating} Stars`}
        </p>
      </div>

      {/* Submission Receipt Card */}
      <div className="bg-[#292D3A] rounded-2xl md:rounded-3xl p-5 md:p-6 space-y-4 border border-[#3C4043]/60">
        <div className="flex items-center justify-between pb-3 border-b border-[#3C4043]">
          <span className="text-[14px] text-[#9AA0A6]">Feedback Status</span>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#81C995] bg-[#81C995]/10 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#81C995]" />
            Delivered to Management
          </span>
        </div>

        <div className="space-y-3 text-[13px] md:text-[14px]">
          <div className="flex justify-between items-center text-[#9AA0A6]">
            <span>Restaurant</span>
            <span className="text-[#E8EAED] font-medium">{BUSINESS_CONFIG.name}</span>
          </div>

          <div className="flex justify-between items-center text-[#9AA0A6]">
            <span>Submitted On</span>
            <span className="text-[#E8EAED]">{data.submissionDate} • {data.submissionTime}</span>
          </div>

          {data.feedback && (
            <div className="pt-2">
              <span className="text-[12px] text-[#9AA0A6] block mb-1.5">Submitted Feedback:</span>
              <div className="bg-[#1F1F1F] border border-[#3C4043] rounded-xl p-3.5 text-[13px] text-[#E8EAED] leading-relaxed italic">
                &ldquo;{data.feedback}&rdquo;
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Done / Reset Button */}
      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto px-8 h-11 rounded-full border border-[#80868B] text-[#E8EAED] hover:bg-white/5 text-[14px] font-medium transition-colors cursor-pointer"
        >
          Submit another response
        </button>
      </div>
    </div>
  );
}
