import { BUSINESS_CONFIG } from "@/lib/constants";
import { Zap, Wifi } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full max-w-xl mx-auto py-8 px-4 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
      <div className="flex items-center justify-center gap-2 font-medium">
        <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
          <Wifi className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          NFC Smart Tap
        </span>
        <span>•</span>
        <span>QR Instant Review</span>
      </div>

      <div className="pt-1">
        <p className="text-slate-400 dark:text-slate-500 text-[11px] font-medium tracking-wider uppercase">
          Powered by{" "}
          <strong className="text-slate-700 dark:text-slate-300 font-bold">
            {BUSINESS_CONFIG.brandName}
          </strong>{" "}
          – {BUSINESS_CONFIG.brandTagline}
        </p>
      </div>

      <p className="text-[10px] text-slate-400/80 dark:text-slate-600">
        Authentic customer sentiment management. All Google trademarks belong to Google LLC.
      </p>
    </footer>
  );
}
