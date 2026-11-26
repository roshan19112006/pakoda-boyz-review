"use client";

import { useState } from "react";
import Header from "@/components/Header";
import StarRating from "@/components/StarRating";
import FeedbackReasons from "@/components/FeedbackReasons";
import CustomerForm from "@/components/CustomerForm";
import GoogleReviewButton from "@/components/GoogleReviewButton";
import SuccessCard from "@/components/SuccessCard";
import Footer from "@/components/Footer";
import { FeedbackReason } from "@/lib/types";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { Flame, Star, MessageSquareQuote, ShieldAlert } from "lucide-react";

export default function ReviewLandingPage() {
  const [rating, setRating] = useState<number>(0);
  const [selectedReasons, setSelectedReasons] = useState<FeedbackReason[]>([]);
  const [submittedData, setSubmittedData] = useState<{
    rating: number;
    reasons: FeedbackReason[];
    comments: string;
    customer_name: string;
  } | null>(null);

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setRating(0);
    setSelectedReasons([]);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div>
        <Header />

        <main className="w-full max-w-xl mx-auto px-4 py-2 sm:py-6">
          {submittedData ? (
            <SuccessCard data={submittedData} onReset={handleReset} />
          ) : (
            <div className="space-y-4">
              {/* Main Review Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6 transition-all duration-300">
                {/* Hero prompt */}
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 mb-2">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    Dum Biryani & Starters
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {BUSINESS_CONFIG.welcomeMessage}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Your feedback helps us maintain authentic taste & quality
                  </p>
                </div>

                {/* Star Rating Component */}
                <div className="pt-1">
                  <StarRating value={rating} onChange={handleRatingChange} />
                </div>

                {/* Dynamic Form Area - Appears when a rating is selected */}
                {rating > 0 && (
                  <div className="space-y-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 animate-fadeIn">
                    {/* Reason Selection Chips */}
                    <FeedbackReasons
                      rating={rating}
                      selected={selectedReasons}
                      onChange={setSelectedReasons}
                    />

                    {/* Customer Comment & Submission Form */}
                    <CustomerForm
                      rating={rating}
                      reasons={selectedReasons}
                      onSuccess={setSubmittedData}
                    />
                  </div>
                )}
              </div>

              {/* Direct Google Review Option - ALWAYS VISIBLE REGARDLESS OF RATING */}
              <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <MessageSquareQuote className="w-4 h-4 text-blue-500" />
                    Prefer posting directly to Google?
                  </span>
                  <span className="text-[11px] bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                    Direct Access
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  We believe in 100% transparent reviews. You can open our verified Google Review profile anytime:
                </p>

                <GoogleReviewButton />
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
