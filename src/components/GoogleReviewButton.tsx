"use client";

import { ExternalLink, Star } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/constants";

interface GoogleReviewButtonProps {
  className?: string;
  variant?: "primary" | "secondary" | "floating";
  customerCommentToCopy?: string;
}

export default function GoogleReviewButton({
  className = "",
  variant = "primary",
  customerCommentToCopy,
}: GoogleReviewButtonProps) {
  const handleClick = () => {
    // Open the official Google Review page directly in a new tab
    window.open(BUSINESS_CONFIG.googleReviewUrl, "_blank", "noopener,noreferrer");
  };

  if (variant === "secondary") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`w-full py-3 px-4 rounded-xl font-medium text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-200 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm active:scale-[0.99] ${className}`}
      >
        {/* Google Multi-color 'G' icon */}
        <GoogleIcon className="w-4 h-4 flex-shrink-0" />
        <span>Write a Google Review</span>
        <ExternalLink className="w-4 h-4 text-slate-400 ml-auto" />
      </button>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="w-full py-3.5 px-5 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-200 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 active:scale-[0.99] group"
      >
        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm flex-shrink-0">
          <GoogleIcon className="w-4 h-4" />
        </div>
        <span className="tracking-wide">Write a Google Review</span>
        <ExternalLink className="w-4 h-4 text-blue-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>

      <div className="flex items-center justify-center gap-1.5 mt-2 text-[11px] text-slate-500 dark:text-slate-400 text-center">
        <span>Official link to Google Maps</span>
        <span>•</span>
        <span className="flex items-center text-amber-500">
          <Star className="w-3 h-3 fill-amber-500" />
          <Star className="w-3 h-3 fill-amber-500" />
          <Star className="w-3 h-3 fill-amber-500" />
          <Star className="w-3 h-3 fill-amber-500" />
          <Star className="w-3 h-3 fill-amber-500" />
        </span>
        <span>Public reviews</span>
      </div>
    </div>
  );
}

// Google SVG Icon
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}
