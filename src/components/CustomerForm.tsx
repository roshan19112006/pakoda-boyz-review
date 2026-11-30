"use client";

import { useState } from "react";
import { Send, Star, AlertCircle, MessageSquare, Phone, User } from "lucide-react";
import { submitCustomerFeedback } from "@/lib/db";
import { FeedbackReason } from "@/lib/types";
import { QUICK_TAGS } from "@/lib/constants";

interface CustomerFormProps {
  rating: number; // 1 or 2
  onSuccess: (data: {
    feedback: string;
    rating: number;
    submissionDate: string;
    submissionTime: string;
    whatsappStatus: string;
  }) => void;
}

export default function CustomerForm({ rating, onSuccess }: CustomerFormProps) {
  const [feedback, setFeedback] = useState<string>("");
  const [selectedTags, setSelectedTags] = useState<FeedbackReason[]>([]);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerContact, setCustomerContact] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const toggleTag = (tag: FeedbackReason) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validate that feedback has been entered
    const trimmed = feedback.trim();
    if (!trimmed) {
      setErrorMessage("Please enter your feedback before submitting.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // 2. Submit to backend API
      const res = await submitCustomerFeedback({
        rating,
        feedback: trimmed,
        reasons: selectedTags,
        customer_name: customerName.trim() || undefined,
        customer_contact: customerContact.trim() || undefined,
        source: "nfc_qr_web",
      });

      if (res.success) {
        const now = new Date();
        onSuccess({
          feedback: trimmed,
          rating,
          submissionDate: now.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }),
          submissionTime: now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }),
          whatsappStatus: res.whatsapp_status || "sent",
        });
      } else {
        setErrorMessage(res.error || "Failed to submit feedback. Please try again.");
      }
    } catch (err: any) {
      setErrorMessage("Connection error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full space-y-4 animate-fadeIn">
      {/* Google-style Apology Prompt Banner */}
      <div className="bg-[#fef7e0] border border-[#f9ab00]/40 rounded-xl p-3.5 sm:p-4 text-left">
        <p className="text-[#202124] text-sm sm:text-base font-semibold leading-snug">
          We&apos;re sorry! Your experience matters to us. Please tell us how we can improve.
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-[#5f6368]">Selected Rating:</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#fbbc04]/20 text-[#b06000] border border-[#fbbc04]/40">
            <Star className="w-3 h-3 fill-[#fbbc04] text-[#fbbc04]" />
            {rating} {rating === 1 ? "Star" : "Stars"}
          </span>
          <span className="text-[11px] text-[#70757a]">(Private Feedback to Management)</span>
        </div>
      </div>

      {/* Google Chip Pills */}
      <div className="space-y-1.5 text-left">
        <label className="text-xs font-medium text-[#5f6368] flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#1a73e8]" />
          What can we improve? (Optional)
        </label>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TAGS.map((tag) => {
            const isSelected = selectedTags.includes(tag as FeedbackReason);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag as FeedbackReason)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  isSelected
                    ? "bg-[#e8f0fe] text-[#1a73e8] border-[#1a73e8] font-medium"
                    : "bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f1f3f4]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
        {/* Feedback Textarea */}
        <div className="space-y-1">
          <label className="block text-xs font-medium text-[#3c4043]">
            Share details of your experience <span className="text-[#d93025]">*</span>
          </label>
          <textarea
            rows={4}
            value={feedback}
            onChange={(e) => {
              setFeedback(e.target.value);
              if (errorMessage) setErrorMessage("");
            }}
            placeholder="Please share your experience with us..."
            className="w-full p-3 rounded-xl bg-white border border-[#dadce0] text-[#202124] placeholder-[#70757a] focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-all text-sm leading-relaxed"
          />
        </div>

        {/* Optional Customer Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#5f6368]">
              Your Name (Optional)
            </label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-[#70757a] absolute left-3 top-2.5" />
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Rahul"
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-[#dadce0] text-[#202124] placeholder-[#9aa0a6] text-xs focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#5f6368]">
              Mobile Number (Optional)
            </label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-[#70757a] absolute left-3 top-2.5" />
              <input
                type="tel"
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
                placeholder="For manager resolution"
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-[#dadce0] text-[#202124] placeholder-[#9aa0a6] text-xs focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8]"
              />
            </div>
          </div>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#fce8e6] border border-[#f28b82] text-[#c5221f] text-xs font-medium animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Submit Feedback Button - Google Blue */}
        <div className="pt-1 flex items-center justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-w-[140px] py-2.5 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium text-sm tracking-wide shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
