"use client";

import { CheckIcon, GoogleEmblem, GoogleStarIcon } from "./GoogleReviewIcons";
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
    details?: string[];
  };
  onReset: () => void;
}

export default function SuccessCard({ data, onReset }: SuccessCardProps) {
  return (
    <div className="px-4 md:px-8 py-8 md:py-12 space-y-6 md:space-y-8 animate-fade-slide text-left max-w-2xl mx-auto w-full flex-1 flex flex-col justify-between">
      <div className="space-y-6 md:space-y-7">
        {/* Google-style Top Confirmation Hero */}
        <div className="flex flex-col items-center text-center space-y-3.5 pt-2">
          <div className="relative flex items-center justify-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#8AB4F8]/15 border border-[#8AB4F8]/40 flex items-center justify-center shadow-sm">
              <CheckIcon className="w-8 h-8 md:w-10 md:h-10 text-[#8AB4F8]" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 md:w-8 md:h-8 rounded-full bg-white shadow-md flex items-center justify-center p-1.5 border border-[#3C4043]/30">
              <GoogleEmblem className="w-full h-full" />
            </div>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-[22px] md:text-[26px] font-medium text-[#E8EAED] tracking-tight">
              Feedback submitted
            </h2>
            <p className="text-[14px] md:text-[15px] text-[#9AA0A6] max-w-[420px] leading-relaxed">
              Thank you for your feedback! We appreciate your time and will work to improve your experience.
            </p>
          </div>
        </div>

        {/* Google-style Posted Feedback Preview Card */}
        <div className="bg-[#292D3A] rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-6 space-y-4 border border-[#3C4043]/70 shadow-sm">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#3C4043]/80">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center shrink-0 p-1.5 shadow-sm">
                <GoogleEmblem className="w-full h-full" />
              </div>
              <div className="min-w-0">
                <p className="text-[14px] md:text-[15px] font-medium text-[#E8EAED] truncate">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="text-[12px] text-[#9AA0A6]">
                  Submitted • Just now ({data.submissionTime})
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] md:text-[12px] font-medium text-[#81C995] bg-[#81C995]/15 px-2.5 py-1 rounded-full shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#81C995]" />
              Submitted
            </span>
          </div>

          {/* Star Rating Display */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" aria-label={`Rated ${data.rating} out of 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <GoogleStarIcon key={star} filled={star <= data.rating} className="w-5 h-5 md:w-6 md:h-6" />
              ))}
            </div>
            <span className="text-[13px] md:text-[14px] font-medium text-[#E8EAED]">
              {RATING_LABELS[data.rating] || `${data.rating} Stars`}
            </span>
          </div>

          {/* Selected Details Chips (Food / Service / Atmosphere / Visit Type) */}
          {data.details && data.details.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.details.map((detail, idx) => (
                <span
                  key={idx}
                  className="text-[12px] text-[#D2E3FC] bg-[#8AB4F8]/10 border border-[#8AB4F8]/25 px-2.5 py-1 rounded-lg"
                >
                  {detail}
                </span>
              ))}
            </div>
          )}

          {/* Optional Comment Display */}
          {data.feedback ? (
            <div className="bg-[#1F1F1F] border border-[#3C4043] rounded-xl p-3.5 text-[13px] md:text-[14px] text-[#E8EAED] leading-relaxed">
              &ldquo;{data.feedback}&rdquo;
            </div>
          ) : (
            <p className="text-[12px] md:text-[13px] text-[#9AA0A6]">
              Rated {data.rating} {data.rating === 1 ? "star" : "stars"} • Submitted on {data.submissionDate}
            </p>
          )}
        </div>
      </div>

      {/* Google-style Primary Blue Pill "Done" Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto sm:min-w-[200px] h-11 md:h-12 px-8 rounded-full bg-[#8AB4F8] hover:bg-[#9CC0F9] active:bg-[#7AA7F5] text-[#062E6F] font-semibold text-[15px] transition-all cursor-pointer shadow-sm"
        >
          Done
        </button>
      </div>
    </div>
  );
}
