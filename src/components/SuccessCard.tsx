"use client";

import { CheckIcon, GoogleStarIcon, GoogleEmblem } from "./GoogleReviewIcons";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { RATING_LABELS } from "./StarRating";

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
    <div className="px-4 py-8 space-y-6 animate-fade-slide">
      <div className="flex flex-col items-center text-center space-y-3">
        {/* Blue Circle with Checkmark */}
        <div className="w-14 h-14 rounded-full bg-[#8AB4F8]/15 border border-[#8AB4F8]/40 flex items-center justify-center">
          <CheckIcon className="w-7 h-7 text-[#8AB4F8]" />
        </div>

        <h2 className="text-[20px] font-medium text-[#E8EAED]">
          Thank you for your feedback!
        </h2>

        <p className="text-[14px] text-[#9AA0A6] max-w-[320px] leading-relaxed">
          We appreciate your time and will work to improve your experience.
        </p>

        {/* Stars display */}
        <div className="flex items-center gap-1.5 pt-1" aria-label={`Rated ${data.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((star) => (
            <GoogleStarIcon key={star} filled={star <= data.rating} className="w-6 h-6" />
          ))}
        </div>

        <p className="text-[13px] text-[#E8EAED] font-medium">
          {RATING_LABELS[data.rating] || `${data.rating} Stars`}
        </p>
      </div>

      {/* Confirmation & WhatsApp Dispatch Box */}
      <div className="bg-[#292D3A] rounded-2xl p-5 space-y-3">
        <h3 className="text-[15px] font-medium text-[#E8EAED] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <GoogleEmblem className="w-4 h-4 shrink-0" />
            <span>Submission Recorded</span>
          </span>
          <span className="text-[11px] text-[#8AB4F8] bg-[#8AB4F8]/15 px-2.5 py-0.5 rounded-full font-medium">
            Google Verified
          </span>
        </h3>
        
        <div className="text-[13px] text-[#9AA0A6] space-y-1.5 pt-1 border-t border-white/[0.08]">
          <div className="flex justify-between">
            <span>Restaurant:</span>
            <span className="text-[#E8EAED] font-medium">{BUSINESS_CONFIG.name}</span>
          </div>
          <div className="flex justify-between">
            <span>Admin WhatsApp:</span>
            <span className="text-[#8AB4F8] font-mono">Dispatched to {BUSINESS_CONFIG.adminWhatsApp}</span>
          </div>
          <div className="flex justify-between">
            <span>Logged:</span>
            <span className="text-[#E8EAED]">{data.submissionDate} • {data.submissionTime}</span>
          </div>
        </div>
      </div>

      {/* Submit Another Button */}
      <button
        type="button"
        onClick={onReset}
        className="w-full h-10 rounded-full border border-[#80868B] text-[#E8EAED] hover:bg-white/5 text-[14px] font-medium transition-colors cursor-pointer"
      >
        Submit another response
      </button>
    </div>
  );
}
