"use client";

import { BUSINESS_CONFIG } from "@/lib/constants";
import { GoogleLogo } from "./Header";

export default function Footer() {
  return (
    <footer className="w-full max-w-lg mx-auto py-6 px-4 text-center text-xs text-[#70757a] space-y-2">
      <div className="flex items-center justify-center gap-1.5 text-[#5f6368]">
        <GoogleLogo className="w-4 h-4" />
        <span className="font-medium text-[#202124]">{BUSINESS_CONFIG.name}</span>
      </div>
      <p className="text-[11px] text-[#70757a]">
        Reviews are posted to Google Maps and monitored by management
      </p>
      <div className="pt-2 text-[11px] text-[#9aa0a6] border-t border-[#dadce0]">
        Privacy • Terms of Service
      </div>
    </footer>
  );
}
