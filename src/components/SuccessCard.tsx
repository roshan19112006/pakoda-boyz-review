"use client";

import { useState } from "react";
import { CheckIcon, GoogleStarIcon, GoogleEmblem, ExternalLinkIcon } from "./GoogleReviewIcons";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { RATING_LABELS } from "./StarRating";
import { Phone, Copy, Check } from "lucide-react";

interface SuccessCardProps {
  data: {
    feedback: string;
    rating: number;
    submissionDate: string;
    submissionTime: string;
    whatsappStatus: string;
    whatsappUrl?: string;
    whatsappMessage?: string;
  };
  onReset: () => void;
}

export default function SuccessCard({ data, onReset }: SuccessCardProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    if (data.whatsappMessage) {
      try {
        await navigator.clipboard.writeText(data.whatsappMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (e) {
        console.error("Clipboard copy error:", e);
      }
    }
  };

  const whatsappDirectUrl =
    data.whatsappUrl ||
    `https://wa.me/919489447111?text=${encodeURIComponent(
      `*NEW CUSTOMER FEEDBACK*\n\nRestaurant: Pakoda Boyz Biryani\nRating: ${
        data.rating === 1 ? "1 Star" : `${data.rating} Stars`
      }\nFeedback: ${data.feedback}\nDate: ${data.submissionDate}\nTime: ${
        data.submissionTime
      }`
    )}`;

  return (
    <div className="px-4 py-8 space-y-5 animate-fade-slide text-left">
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

      {/* WhatsApp Message Preview Box */}
      <div className="bg-[#292D3A] rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#25D366]" />
            <h3 className="text-[15px] font-medium text-[#E8EAED]">WhatsApp Notification</h3>
          </div>
          <span className="text-[11px] text-[#25D366] bg-[#25D366]/15 px-2.5 py-0.5 rounded-full font-medium">
            To: 9489447111
          </span>
        </div>

        <p className="text-[13px] text-[#9AA0A6] leading-relaxed">
          Your feedback is directed straight to management WhatsApp at{" "}
          <strong className="text-[#E8EAED] font-mono">+91 94894 47111</strong>.
        </p>

        {/* Pre-formatted Message Card */}
        {data.whatsappMessage && (
          <div className="bg-[#1F1F1F] border border-[#3C4043] rounded-xl p-3 text-[12px] text-[#E8EAED] font-mono whitespace-pre-wrap leading-relaxed">
            {data.whatsappMessage}
          </div>
        )}

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[160px] h-10 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 fill-black text-black" />
            <span>Send on WhatsApp</span>
            <ExternalLinkIcon className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="px-4 h-10 rounded-full border border-[#80868B] text-[#E8EAED] hover:bg-white/5 text-[13px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#8AB4F8]" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Confirmation & Database Receipt */}
      <div className="bg-[#292D3A]/60 border border-[#3C4043] rounded-2xl p-4 space-y-2 text-xs text-[#9AA0A6]">
        <div className="flex justify-between">
          <span>Restaurant:</span>
          <span className="text-[#E8EAED] font-medium">{BUSINESS_CONFIG.name}</span>
        </div>
        <div className="flex justify-between">
          <span>Database Record:</span>
          <span className="text-[#8AB4F8]">Saved</span>
        </div>
        <div className="flex justify-between">
          <span>Logged Time:</span>
          <span className="text-[#E8EAED]">{data.submissionDate} • {data.submissionTime}</span>
        </div>
      </div>

      {/* Submit Another Button */}
      <button
        type="button"
        onClick={onReset}
        className="w-full h-10 rounded-full border border-[#80868B] text-[#E8EAED] hover:bg-white/5 text-[14px] font-medium transition-colors cursor-pointer text-center"
      >
        Submit another response
      </button>
    </div>
  );
}
