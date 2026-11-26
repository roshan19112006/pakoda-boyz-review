"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { UtensilsCrossed, ShieldCheck, LayoutDashboard } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full max-w-xl mx-auto pt-6 pb-4 px-4 flex items-center justify-between">
      {/* Brand logo & name */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-black text-xl tracking-wider ring-2 ring-amber-400/30">
          <UtensilsCrossed className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
            {BUSINESS_CONFIG.name}
          </h1>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Business
            </span>
            <span>•</span>
            <span>Dine-in & Takeaway</span>
          </div>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link
          href="/admin"
          className="p-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors shadow-sm"
          title="Admin Dashboard"
        >
          <LayoutDashboard className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}
