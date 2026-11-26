"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { fetchFeedbackAnalytics, exportFeedbackToCsv } from "@/lib/db";
import { FeedbackStats, FeedbackSubmission } from "@/lib/types";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  Star,
  Users,
  TrendingUp,
  AlertTriangle,
  Utensils,
  Coffee,
  Download,
  Search,
  Filter,
  QrCode,
  ExternalLink,
  ShieldAlert,
  ArrowLeft,
  RefreshCw,
  Database,
  Lock,
  Unlock,
  Wheat,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminPass, setAdminPass] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [period, setPeriod] = useState<"all" | "today" | "7d" | "30d">("all");
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Check login on mount
  useEffect(() => {
    const authState = sessionStorage.getItem("pakoda_admin_auth");
    if (authState === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchFeedbackAnalytics(period, selectedRatingFilter, searchQuery);
      setStats(data);
    } catch (e) {
      console.error("Error fetching stats", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, period, selectedRatingFilter, searchQuery]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === "admin123" || adminPass === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem("pakoda_admin_auth", "true");
      setAuthError("");
    } else {
      setAuthError("Incorrect password. Default is: admin123");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("pakoda_admin_auth");
    setIsAuthenticated(false);
    setAdminPass("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-950">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Admin Dashboard Login
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {BUSINESS_CONFIG.name} Review Analytics
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                Security Password
              </label>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="Enter password (default: admin123)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-500 font-medium">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 font-semibold text-white transition-all shadow-md shadow-amber-500/20 active:scale-[0.99] cursor-pointer"
            >
              Access Dashboard
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="text-xs text-slate-500 hover:text-amber-500 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Review Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-16">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              title="View Customer Review Page"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight">
                  {BUSINESS_CONFIG.name}
                </h1>
                <span className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-semibold">
                  Admin Analytics
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customer sentiment & kitchen feedback intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/nfc-qr"
              className="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 shadow-sm"
            >
              <QrCode className="w-4 h-4 text-amber-500" />
              <span>QR & NFC Tool</span>
            </Link>

            <button
              onClick={() => stats && exportFeedbackToCsv(stats.recentList)}
              className="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 shadow-sm"
              title="Export filtered records to CSV"
            >
              <Download className="w-4 h-4 text-blue-500" />
              <span>Export CSV</span>
            </button>

            <ThemeToggle />

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-500 hover:text-rose-600 transition-colors"
              title="Log out"
            >
              <Unlock className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Supabase Status Banner */}
        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Database className="w-4 h-4 text-emerald-500" />
            <span>
              Database Engine:{" "}
              <strong>{isSupabaseConfigured ? "Supabase Cloud PostgreSQL" : "Local Fast-Storage (Demo Mode)"}</strong>
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <span>Official Google Review Target:</span>
            <a
              href={BUSINESS_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline flex items-center gap-1 font-medium"
            >
              Open Link <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Filters and Date Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
          {/* Time range buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-xs font-semibold">
            {(["all", "today", "7d", "30d"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  period === p
                    ? "bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {p === "all" ? "All Time" : p === "today" ? "Today" : p === "7d" ? "Last 7 Days" : "Last 30 Days"}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search comments, customers, reasons..."
              className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Refresh button */}
          <button
            onClick={loadData}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Feedback */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <span>Total Feedback</span>
              <Users className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats?.total ?? 0}
            </div>
            <p className="text-[11px] text-slate-400">QR & NFC customer responses</p>
          </div>

          {/* Card 2: Average Rating */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <span>Average Rating</span>
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats?.averageRating ? stats.averageRating.toFixed(1) : "0.0"}
              </span>
              <span className="text-xs text-slate-400">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-3.5 h-3.5"
                  fill={(stats?.averageRating || 0) >= s ? "currentColor" : "none"}
                />
              ))}
            </div>
          </div>

          {/* Card 3: Rice Quality Complaints */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <span>Rice Quality Complaints</span>
              <Wheat className="w-4 h-4 text-rose-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats?.riceComplaintsCount ?? 0}
            </div>
            <p className="text-[11px] text-slate-400">
              Low rating complaints on rice aroma/texture
            </p>
          </div>

          {/* Card 4: Service Complaints & Duplicates */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <span>Service Issues / Duplicates</span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex items-baseline gap-3">
              <div>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {stats?.serviceComplaintsCount ?? 0}
                </span>
                <span className="text-[10px] text-slate-400 block">Service</span>
              </div>
              <div className="text-slate-300 dark:text-slate-700">|</div>
              <div>
                <span className="text-2xl font-bold text-rose-500">
                  {stats?.duplicateCount ?? 0}
                </span>
                <span className="text-[10px] text-slate-400 block">Duplicate Flags</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400">Identified via client rate-limit hash</p>
          </div>
        </div>

        {/* Breakdown & Reasons Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Star Distribution (1 to 5 Stars) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Rating Breakdown
              </h3>
              {selectedRatingFilter && (
                <button
                  onClick={() => setSelectedRatingFilter(undefined)}
                  className="text-xs text-amber-500 hover:underline"
                >
                  Clear Filter
                </button>
              )}
            </div>

            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((s) => {
                const count = stats?.distribution[s as keyof typeof stats.distribution] || 0;
                const total = stats?.total || 1;
                const percent = Math.round((count / total) * 100);
                const isSelected = selectedRatingFilter === s;

                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() =>
                      setSelectedRatingFilter(isSelected ? undefined : s)
                    }
                    className={`w-full flex items-center gap-3 p-1.5 rounded-xl transition-colors text-left ${
                      isSelected
                        ? "bg-amber-500/10 ring-1 ring-amber-500"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <div className="w-12 text-xs font-semibold flex items-center gap-1 text-slate-700 dark:text-slate-300">
                      <span>{s}</span>
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    </div>

                    <div className="flex-1 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          s >= 4
                            ? "bg-emerald-500"
                            : s === 3
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <div className="w-12 text-right text-xs font-medium text-slate-500 dark:text-slate-400">
                      {count} ({percent}%)
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Reasons Frequency */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Food & Experience Mentions
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {stats?.reasonsCount &&
                Object.entries(stats.reasonsCount).map(([reason, count]) => {
                  const isRice = reason === "Rice quality";
                  const isTaste = reason === "Biryani taste";

                  return (
                    <div
                      key={reason}
                      className={`p-3 rounded-2xl border ${
                        isRice && (stats?.riceComplaintsCount || 0) > 0
                          ? "bg-rose-500/5 border-rose-500/20"
                          : isTaste
                          ? "bg-amber-500/5 border-amber-500/20"
                          : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/60"
                      }`}
                    >
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {reason}
                      </div>
                      <div className="text-xl font-bold mt-1 text-slate-900 dark:text-white">
                        {count}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Customer Comments Feed Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Customer Feedback Stream
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {stats?.recentList.length || 0} customer records
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats?.recentList && stats.recentList.length > 0 ? (
              stats.recentList.map((item) => (
                <div key={item.id} className="py-4 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center text-amber-400">
                        {[1, 2, 3, 4, 5].map((st) => (
                          <Star
                            key={st}
                            className="w-3.5 h-3.5"
                            fill={st <= item.rating ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.customer_name || "Guest"}
                      </span>
                      {item.is_flagged_duplicate && (
                        <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
                          Duplicate Alert
                        </span>
                      )}
                    </div>

                    <span className="text-xs text-slate-400">
                      {item.created_at ? new Date(item.created_at).toLocaleString() : "Just now"}
                    </span>
                  </div>

                  {item.comments && (
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      &quot;{item.comments}&quot;
                    </p>
                  )}

                  {item.reasons && item.reasons.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.reasons.map((r) => (
                        <span
                          key={r}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-slate-400 text-sm">
                No feedback found matching the selected filter criteria.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
