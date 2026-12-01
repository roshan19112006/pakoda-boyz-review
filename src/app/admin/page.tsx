"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { fetchFeedbackAnalytics, exportFeedbackToCsv } from "@/lib/db";
import { FeedbackStats, FeedbackSubmission } from "@/lib/types";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { GoogleLogo } from "@/components/Header";
import {
  Star,
  ArrowLeft,
  RefreshCw,
  Lock,
  MessageSquare,
  CheckCircle2,
  Clock,
  Calendar,
  Phone,
  Download,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminPass, setAdminPass] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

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
      const data = await fetchFeedbackAnalytics();
      setStats(data);
    } catch (e) {
      console.error("Error loading admin stats", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === "admin123" || adminPass === "pakoda9003") {
      setIsAuthenticated(true);
      sessionStorage.setItem("pakoda_admin_auth", "true");
      setAuthError("");
    } else {
      setAuthError("Invalid access password. Use 'admin123'");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("pakoda_admin_auth");
  };

  // Filter feedback items
  const filteredList = (stats?.recentList || []).filter((item) => {
    if (ratingFilter && item.rating !== ratingFilter) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const msg = (item.feedback_message || "").toLowerCase();
      const name = (item.customer_name || "").toLowerCase();
      const contact = (item.customer_contact || "").toLowerCase();
      return msg.includes(q) || name.includes(q) || contact.includes(q);
    }
    return true;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] text-[#202124] p-4">
        <div className="w-full max-w-sm bg-white border border-[#dadce0] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#f1f3f4] flex items-center justify-center">
              <GoogleLogo className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#202124]">Admin Portal</h2>
            <p className="text-xs text-[#5f6368]">
              Sign in to manage feedback &amp; WhatsApp dispatches
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Enter password (admin123)"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#dadce0] text-[#202124] placeholder-[#70757a] text-sm focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8]"
              />
              {authError && <p className="text-xs text-[#d93025] mt-1.5">{authError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium text-sm transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <div className="text-center">
            <Link href="/" className="text-xs text-[#1a73e8] hover:underline">
              ← Return to Customer Review Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#202124] p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Navbar */}
      <header className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#dadce0]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-full bg-white border border-[#dadce0] text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
            title="Back to Review Page"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2.5">
            <GoogleLogo className="w-7 h-7" />
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#202124]">
                {BUSINESS_CONFIG.name} — Review Dashboard
              </h1>
              <p className="text-xs text-[#5f6368]">
                Management feedback portal &amp; WhatsApp logs (Target:{" "}
                <span className="text-[#1a73e8] font-mono font-medium">{BUSINESS_CONFIG.adminWhatsApp}</span>)
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadData}
            disabled={loading}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#dadce0] text-xs font-medium text-[#3c4043] hover:bg-[#f1f3f4] flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          {stats?.recentList && stats.recentList.length > 0 && (
            <button
              onClick={() => exportFeedbackToCsv(stats.recentList)}
              className="px-3.5 py-1.5 rounded-full bg-[#e8f0fe] border border-[#d2e3fc] text-xs font-medium text-[#1a73e8] hover:bg-[#d2e3fc] flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          )}
          <button
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#dadce0] text-xs font-medium text-[#5f6368] hover:bg-[#fce8e6] hover:text-[#d93025] transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#dadce0] rounded-xl p-5 shadow-sm space-y-1">
            <span className="text-xs text-[#5f6368] font-medium">Total Feedback</span>
            <div className="text-3xl font-bold text-[#202124]">{stats?.total || 0}</div>
            <p className="text-[11px] text-[#70757a]">Recorded private responses</p>
          </div>

          <div className="bg-white border border-[#dadce0] rounded-xl p-5 shadow-sm space-y-1">
            <span className="text-xs text-[#5f6368] font-medium">1-Star Complaints</span>
            <div className="text-3xl font-bold text-[#d93025]">{stats?.distribution[1] || 0}</div>
            <p className="text-[11px] text-[#70757a]">Requires manager follow-up</p>
          </div>

          <div className="bg-white border border-[#dadce0] rounded-xl p-5 shadow-sm space-y-1">
            <span className="text-xs text-[#5f6368] font-medium">2-Star Feedback</span>
            <div className="text-3xl font-bold text-[#f29900]">{stats?.distribution[2] || 0}</div>
            <p className="text-[11px] text-[#70757a]">Service improvement notes</p>
          </div>

          <div className="bg-white border border-[#dadce0] rounded-xl p-5 shadow-sm space-y-1">
            <span className="text-xs text-[#5f6368] font-medium">WhatsApp Notifications</span>
            <div className="text-3xl font-bold text-[#137333]">
              {stats?.whatsappStats?.totalSent || 0}
            </div>
            <p className="text-[11px] text-[#70757a]">Delivered to {BUSINESS_CONFIG.adminWhatsApp}</p>
          </div>
        </div>

        {/* WhatsApp Notification Target Alert */}
        <div className="bg-[#e6f4ea] border border-[#ceead6] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#137333] shadow-sm">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#137333] flex items-center gap-2">
                <span>Admin WhatsApp Delivery Target:</span>
                <span className="font-mono bg-white px-2 py-0.5 rounded border border-[#ceead6]">
                  +91 94894 47111
                </span>
              </div>
              <p className="text-xs text-[#3c4043]">
                Automatically triggered by backend when 1 or 2 stars are submitted
              </p>
            </div>
          </div>
          <div className="text-xs text-[#137333] bg-white px-3 py-1 rounded-full border border-[#ceead6] font-medium">
            Status: Active
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-[#5f6368] font-medium mr-1">Filter:</span>
            <button
              onClick={() => setRatingFilter(null)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                ratingFilter === null
                  ? "bg-[#1a73e8] text-white"
                  : "bg-white text-[#5f6368] border border-[#dadce0] hover:bg-[#f1f3f4]"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setRatingFilter(1)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                ratingFilter === 1
                  ? "bg-[#d93025] text-white"
                  : "bg-white text-[#5f6368] border border-[#dadce0] hover:bg-[#f1f3f4]"
              }`}
            >
              1 Star
            </button>
            <button
              onClick={() => setRatingFilter(2)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                ratingFilter === 2
                  ? "bg-[#f29900] text-white"
                  : "bg-white text-[#5f6368] border border-[#dadce0] hover:bg-[#f1f3f4]"
              }`}
            >
              2 Stars
            </button>
          </div>

          <input
            type="text"
            placeholder="Search feedback, name, contact..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#dadce0] text-xs text-[#202124] placeholder-[#70757a] focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8]"
          />
        </div>

        {/* List of Feedback */}
        <div className="bg-white border border-[#dadce0] rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 sm:p-5 border-b border-[#dadce0] flex items-center justify-between">
            <h3 className="font-semibold text-[#202124] text-sm sm:text-base flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#1a73e8]" />
              Recorded Private Feedback ({filteredList.length})
            </h3>
          </div>

          {filteredList.length === 0 ? (
            <div className="p-12 text-center text-[#70757a] space-y-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-[#dadce0]" />
              <p className="text-sm">No feedback matching your filter criteria.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#dadce0]">
              {filteredList.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 hover:bg-[#f8f9fa] transition-colors space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          item.rating === 1
                            ? "bg-[#fce8e6] text-[#c5221f] border border-[#f28b82]"
                            : "bg-[#fef7e0] text-[#b06000] border border-[#fbbc04]"
                        }`}
                      >
                        <Star className="w-3 h-3 fill-current" />
                        {item.rating} {item.rating === 1 ? "Star" : "Stars"}
                      </span>

                      <span className="font-semibold text-xs sm:text-sm text-[#202124]">
                        {item.customer_name || "Anonymous Guest"}
                      </span>

                      {item.customer_contact && (
                        <span className="text-xs text-[#5f6368] bg-[#f1f3f4] px-2 py-0.5 rounded font-mono">
                          {item.customer_contact}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#70757a]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.submission_date}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.submission_time}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Message */}
                  <p className="text-sm text-[#3c4043] leading-relaxed bg-[#f8f9fa] p-3 rounded-lg border border-[#e8eaed]">
                    {item.feedback_message ? (
                      <>&ldquo;{item.feedback_message}&rdquo;</>
                    ) : (
                      <span className="italic text-[#70757a]">No written comment provided</span>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
                    <div className="flex flex-wrap gap-1">
                      {item.reasons &&
                        item.reasons.map((r, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-[#f1f3f4] text-[#5f6368] text-[11px]"
                          >
                            {r}
                          </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-[#137333] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>WhatsApp Notification Dispatched to {BUSINESS_CONFIG.adminWhatsApp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
