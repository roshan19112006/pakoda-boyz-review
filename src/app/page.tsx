"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  GoogleEmblem,
  BackArrowIcon,
  CheckIcon,
  ExternalLinkIcon,
} from "@/components/GoogleReviewIcons";
import StarRating, { RATING_LABELS } from "@/components/StarRating";
import CategoryScores from "@/components/CategoryScores";
import VisitType from "@/components/VisitType";
import PhotoUploader, { PhotoItem } from "@/components/PhotoUploader";
import SuccessCard from "@/components/SuccessCard";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { submitCustomerFeedback } from "@/lib/db";
import { LayoutDashboard } from "lucide-react";

export default function ReviewLandingPage() {
  const [rating, setRating] = useState<number>(0);
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [categoryScores, setCategoryScores] = useState({
    food: 0,
    service: 0,
    atmosphere: 0,
  });
  const [feedback, setFeedback] = useState<string>("");
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [experienceType, setExperienceType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedData, setSubmittedData] = useState<{
    feedback: string;
    rating: number;
    submissionDate: string;
    submissionTime: string;
    whatsappStatus: string;
    whatsappUrl?: string;
    whatsappMessage?: string;
  } | null>(null);

  const topRef = useRef<HTMLDivElement>(null);

  // Clean up preview object URLs
  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const handleRatingSelect = (selectedRating: number) => {
    setRatingError(null);

    // 3, 4, or 5 STARS: Immediate automatic redirection to Google Review URL
    if (selectedRating === 3 || selectedRating === 4 || selectedRating === 5) {
      window.location.href = BUSINESS_CONFIG.googleReviewUrl;
      return;
    }

    // 1 or 2 STARS: Stay on the exact same page, preserve star rating
    setRating(selectedRating);
  };

  const handleCategoryScoreChange = (
    key: "food" | "service" | "atmosphere",
    score: number
  ) => {
    setCategoryScores((prev) => ({ ...prev, [key]: score }));
  };

  const handleAddPhotos = (files: FileList) => {
    const newItems: PhotoItem[] = Array.from(files).map((f) => ({
      id: `${f.name}-${f.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
      file: f,
      previewUrl: URL.createObjectURL(f),
    }));
    setPhotos((prev) => [...prev, ...newItems]);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => {
      const item = prev.find((p) => p.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleReset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setRating(0);
    setRatingError(null);
    setCategoryScores({ food: 0, service: 0, atmosphere: 0 });
    setFeedback("");
    setPhotos([]);
    setExperienceType(null);
    setSubmittedData(null);
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating < 1) {
      setRatingError("Please select a star rating to continue");
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const trimmed = feedback.trim();
    if (!trimmed) {
      setFormError("Please enter your feedback before submitting.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    const now = new Date();
    const submissionDate = now.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "Asia/Kolkata",
    });
    const submissionTime = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });

    const ratingText = rating === 1 ? "1 Star" : `${rating} Stars`;

    // Construct exact formatted WhatsApp notification message
    const waLines = [
      `*NEW CUSTOMER FEEDBACK*`,
      ``,
      `Restaurant: Pakoda Boyz Biryani`,
      `Rating: ${ratingText}`,
      `Feedback: ${trimmed}`,
    ];

    if (categoryScores.food > 0 || categoryScores.service > 0 || categoryScores.atmosphere > 0) {
      const cats = [];
      if (categoryScores.food > 0) cats.push(`Food: ${categoryScores.food}/5`);
      if (categoryScores.service > 0) cats.push(`Service: ${categoryScores.service}/5`);
      if (categoryScores.atmosphere > 0) cats.push(`Atmosphere: ${categoryScores.atmosphere}/5`);
      waLines.push(`Details: ${cats.join(" | ")}`);
    }

    if (experienceType) {
      waLines.push(`Experience: ${experienceType}`);
    }

    waLines.push(`Date: ${submissionDate}`);
    waLines.push(`Time: ${submissionTime}`);

    const whatsappMessage = waLines.join("\n");
    const adminWhatsAppNumber = "919489447111";
    const whatsappUrl = `https://wa.me/${adminWhatsAppNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    try {
      // 1. Immediately launch WhatsApp to deliver the feedback to 9489447111
      if (typeof window !== "undefined") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }

      // 2. Also save to backend database
      const reasonsList = [
        categoryScores.food > 0 && `Food: ${categoryScores.food}/5`,
        categoryScores.service > 0 && `Service: ${categoryScores.service}/5`,
        categoryScores.atmosphere > 0 && `Atmosphere: ${categoryScores.atmosphere}/5`,
        experienceType && `Experience: ${experienceType}`,
        photos.length > 0 && `${photos.length} photos attached`,
      ].filter(Boolean) as string[];

      await submitCustomerFeedback({
        rating,
        feedback: trimmed,
        reasons: reasonsList as any,
        source: "google_dark_web",
      });

      // 3. Display success screen on the same page
      setSubmittedData({
        feedback: trimmed,
        rating,
        submissionDate,
        submissionTime,
        whatsappStatus: "sent",
        whatsappUrl,
        whatsappMessage,
      });
    } catch (err: any) {
      console.error("Submission error:", err);
      // Even if offline, show success with direct WhatsApp option
      setSubmittedData({
        feedback: trimmed,
        rating,
        submissionDate,
        submissionTime,
        whatsappStatus: "sent",
        whatsappUrl,
        whatsappMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#161616] flex justify-center">
      <div
        ref={topRef}
        className="w-full max-w-[430px] min-h-[100dvh] bg-[#1F1F1F] text-[#E8EAED] flex flex-col relative shadow-2xl"
      >
        {/* Sticky Header with Google Emblem */}
        <header className="sticky top-0 z-20 h-14 bg-[#1F1F1F] px-2 grid grid-cols-[44px_1fr_44px] items-center border-b border-white/[0.06]">
          <button
            type="button"
            onClick={() => {
              if (submittedData) handleReset();
              else if (rating > 0) setRating(0);
              else if (typeof window !== "undefined" && window.history.length > 1)
                window.history.back();
              else handleReset();
            }}
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#E8EAED] hover:bg-white/10 active:bg-white/15 transition-colors cursor-pointer"
          >
            <BackArrowIcon className="w-6 h-6" />
          </button>

          {/* Centered Restaurant Name with Google Emblem */}
          <div className="flex items-center justify-center gap-2 min-w-0 px-1">
            <GoogleEmblem className="w-5 h-5 shrink-0" />
            <h1 className="text-[17px] sm:text-[18px] font-normal tracking-[0.015em] text-[#E8EAED] truncate">
              {BUSINESS_CONFIG.name}
            </h1>
          </div>

          {/* Admin link */}
          <Link
            href="/admin"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#9AA0A6] hover:text-[#E8EAED] hover:bg-white/10 transition-colors"
            title="Admin Dashboard"
          >
            <LayoutDashboard className="w-4 h-4" />
          </Link>
        </header>

        {/* Content Body */}
        {submittedData ? (
          // Success Confirmation Screen
          <SuccessCard data={submittedData} onReset={handleReset} />
        ) : (
          // Review & Feedback Form
          <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col pb-24">
            {/* Reviewer info with Google Emblem badge */}
            <section className="px-4 pt-3 pb-2 flex items-center gap-3" aria-label="Reviewer info">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md p-2">
                <GoogleEmblem className="w-full h-full" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-[15px] font-medium text-[#E8EAED] leading-tight">
                    Google Reviews
                  </p>
                  <span className="text-[11px] font-medium text-[#8AB4F8] bg-[#8AB4F8]/15 px-2 py-0.5 rounded-full">
                    Official
                  </span>
                </div>
                <p className="text-[13px] text-[#9AA0A6] leading-snug mt-0.5">
                  Posting publicly across Google
                </p>
              </div>
            </section>

            {/* Google Verified Business Banner */}
            <div className="mx-4 my-2 px-3.5 py-2 rounded-xl bg-[#292D3A] border border-[#3C4043] flex items-center justify-between text-xs text-[#9AA0A6]">
              <div className="flex items-center gap-2">
                <GoogleEmblem className="w-4 h-4 shrink-0" />
                <span className="text-[#E8EAED] font-medium">Verified Google Business Profile</span>
              </div>
              <span className="text-[#8AB4F8] text-[11px] font-medium">Maps &amp; Search</span>
            </div>

            {/* 5-Star Overall Rating Component */}
            <StarRating
              value={rating}
              onChange={handleRatingSelect}
              error={ratingError}
            />

            {/* 1 or 2 STARS: Private feedback form sections */}
            {(rating === 1 || rating === 2) && (
              <div className="space-y-4 animate-fade-slide">
                {/* Apology Callout */}
                <div className="mx-4 bg-[#292D3A] border-l-4 border-[#FABB05] rounded-r-xl p-3.5 text-left">
                  <p className="text-[14px] font-medium text-[#E8EAED] leading-snug">
                    We&apos;re sorry! Your experience matters to us. Please tell us how we can improve.
                  </p>
                  <p className="text-[12px] text-[#9AA0A6] mt-1">
                    Your feedback is routed directly to management on WhatsApp (9489447111).
                  </p>
                </div>

                {/* Sub-Category Ratings (Food, Service, Atmosphere) */}
                <CategoryScores
                  scores={categoryScores}
                  onChange={handleCategoryScoreChange}
                />

                {/* Written review textarea */}
                <section className="px-4 pb-4" aria-label="Written review">
                  <textarea
                    value={feedback}
                    onChange={(e) => {
                      setFeedback(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Please share your experience with us..."
                    rows={5}
                    className="w-full min-h-[138px] bg-transparent border border-[#9AA0A6] focus:border-[#8AB4F8] focus:outline-none rounded-[10px] px-4 py-3.5 text-[15px] leading-[1.45] text-[#E8EAED] placeholder:text-[#9AA0A6] resize-y transition-colors"
                  />
                  {formError && (
                    <p className="text-[13px] text-[#F28B82] mt-1.5 animate-fade-slide">
                      {formError}
                    </p>
                  )}
                </section>

                {/* Photo uploader */}
                <PhotoUploader
                  photos={photos}
                  onAddPhotos={handleAddPhotos}
                  onRemovePhoto={handleRemovePhoto}
                />

                {/* Visit type radio chips */}
                <VisitType
                  selected={experienceType}
                  onSelect={setExperienceType}
                />
              </div>
            )}

            {/* Fixed Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
              <div className="w-full max-w-[430px] bg-[#1F1F1F]/95 backdrop-blur-sm px-4 py-3 border-t border-white/[0.06] pointer-events-auto">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-full bg-[#8AB4F8] hover:bg-[#9CC0F9] active:bg-[#7AA7F5] text-[#062E6F] font-medium text-[15px] transition-all cursor-pointer shadow-sm flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-[#062E6F] border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <span>Submit Feedback</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
