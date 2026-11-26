import { supabase, isSupabaseConfigured } from "./supabase";
import { FeedbackSubmission, FeedbackStats, FeedbackReason } from "./types";
import { INITIAL_MOCK_FEEDBACK, FEEDBACK_REASONS } from "./constants";

const STORAGE_KEY = "pakoda_boyz_feedback_data";
const RECENT_SUBMISSION_HASH_KEY = "pakoda_boyz_last_sub_hash";

// Simple client fingerprint / spam hash
function generateSubmissionFingerprint(reasons: FeedbackReason[], comments: string): string {
  const normalized = `${reasons.sort().join(",")}|${comments.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(16);
}

// Get stored local feedback (used as fallback or offline)
export function getLocalFeedback(): FeedbackSubmission[] {
  if (typeof window === "undefined") {
    return INITIAL_MOCK_FEEDBACK;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_FEEDBACK));
      return INITIAL_MOCK_FEEDBACK;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading localStorage feedback", e);
    return INITIAL_MOCK_FEEDBACK;
  }
}

// Save local feedback
export function saveLocalFeedback(list: FeedbackSubmission[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Error saving localStorage feedback", e);
  }
}

// Submit Customer Feedback
export async function submitCustomerFeedback(
  data: Omit<FeedbackSubmission, "id" | "created_at" | "is_flagged_duplicate">
): Promise<{ success: boolean; id: string; isDuplicate: boolean; error?: string }> {
  const currentHash = generateSubmissionFingerprint(data.reasons, data.comments);
  
  // Duplicate check: within 10 minutes with same hash or text
  let isDuplicate = false;
  if (typeof window !== "undefined") {
    const lastHash = localStorage.getItem(RECENT_SUBMISSION_HASH_KEY);
    const lastTime = Number(localStorage.getItem(`${RECENT_SUBMISSION_HASH_KEY}_time`) || "0");
    const now = Date.now();
    if (lastHash === currentHash && now - lastTime < 1000 * 60 * 10) {
      isDuplicate = true;
    }
    localStorage.setItem(RECENT_SUBMISSION_HASH_KEY, currentHash);
    localStorage.setItem(`${RECENT_SUBMISSION_HASH_KEY}_time`, String(now));
  }

  const newEntry: FeedbackSubmission = {
    id: `fb-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    ...data,
    is_flagged_duplicate: isDuplicate,
    created_at: new Date().toISOString(),
  };

  // Try Supabase if configured
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: inserted, error } = await supabase
        .from("feedback")
        .insert({
          rating: data.rating,
          reasons: data.reasons,
          comments: data.comments,
          customer_name: data.customer_name || "Guest",
          customer_contact: data.customer_contact || null,
          is_flagged_duplicate: isDuplicate,
          source: data.source || "qr_nfc",
        })
        .select()
        .single();

      if (error) {
        console.warn("Supabase insert error, saving to local fallback:", error.message);
      } else if (inserted) {
        newEntry.id = inserted.id;
      }
    } catch (err: any) {
      console.warn("Supabase connection error:", err.message);
    }
  }

  // Always update local cache so dashboard shows live updates immediately
  const existing = getLocalFeedback();
  const updated = [newEntry, ...existing];
  saveLocalFeedback(updated);

  return { success: true, id: newEntry.id || "fb-ok", isDuplicate };
}

// Fetch all feedback with computed analytics
export async function fetchFeedbackAnalytics(
  filterPeriod: "all" | "today" | "7d" | "30d" = "all",
  ratingFilter?: number,
  searchQuery?: string
): Promise<FeedbackStats> {
  let list: FeedbackSubmission[] = [];

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        list = data.map((item) => ({
          id: item.id,
          business_id: item.business_id,
          rating: item.rating,
          reasons: item.reasons || [],
          comments: item.comments || "",
          customer_name: item.customer_name || "Guest",
          customer_contact: item.customer_contact,
          is_flagged_duplicate: item.is_flagged_duplicate || false,
          created_at: item.created_at,
          source: item.source || "qr_nfc",
        }));
      } else {
        list = getLocalFeedback();
      }
    } catch {
      list = getLocalFeedback();
    }
  } else {
    list = getLocalFeedback();
  }

  // Time filter
  const now = Date.now();
  let filtered = list.filter((item) => {
    if (!item.created_at) return true;
    const itemTime = new Date(item.created_at).getTime();
    if (filterPeriod === "today") {
      const todayStart = new Date().setHours(0, 0, 0, 0);
      return itemTime >= todayStart;
    }
    if (filterPeriod === "7d") {
      return now - itemTime <= 7 * 24 * 60 * 60 * 1000;
    }
    if (filterPeriod === "30d") {
      return now - itemTime <= 30 * 24 * 60 * 60 * 1000;
    }
    return true;
  });

  // Rating filter
  if (ratingFilter && ratingFilter >= 1 && ratingFilter <= 5) {
    filtered = filtered.filter((item) => item.rating === ratingFilter);
  }

  // Search filter
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (item) =>
        item.comments?.toLowerCase().includes(q) ||
        item.customer_name?.toLowerCase().includes(q) ||
        item.reasons?.some((r) => r.toLowerCase().includes(q))
    );
  }

  // Compute stats on the filtered dataset
  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const reasonsCount: Record<string, number> = {};
  FEEDBACK_REASONS.forEach((r) => (reasonsCount[r] = 0));

  let totalRatingSum = 0;
  let riceComplaintsCount = 0;
  let serviceComplaintsCount = 0;
  let foodTasteCount = 0;
  let duplicateCount = 0;

  filtered.forEach((item) => {
    if (item.rating >= 1 && item.rating <= 5) {
      distribution[item.rating] = (distribution[item.rating] || 0) + 1;
      totalRatingSum += item.rating;
    }
    if (item.is_flagged_duplicate) {
      duplicateCount++;
    }

    if (item.reasons && Array.isArray(item.reasons)) {
      item.reasons.forEach((r) => {
        reasonsCount[r] = (reasonsCount[r] || 0) + 1;
        // Specific complaint flags if rating is <= 3
        if (r === "Rice quality" && item.rating <= 3) {
          riceComplaintsCount++;
        }
        if (
          (r === "Service quality" || r === "Staff behaviour") &&
          item.rating <= 3
        ) {
          serviceComplaintsCount++;
        }
        if (r === "Biryani taste") {
          foodTasteCount++;
        }
      });
    }
  });

  const total = filtered.length;
  const averageRating = total > 0 ? Number((totalRatingSum / total).toFixed(1)) : 0;

  return {
    total,
    averageRating,
    distribution: distribution as FeedbackStats["distribution"],
    reasonsCount,
    riceComplaintsCount,
    serviceComplaintsCount,
    foodTasteCount,
    duplicateCount,
    recentList: filtered,
  };
}

// Convert feedback array to CSV download
export function exportFeedbackToCsv(items: FeedbackSubmission[], filename = "pakoda-boyz-reviews.csv") {
  const headers = [
    "ID",
    "Date & Time",
    "Rating",
    "Selected Reasons",
    "Comments",
    "Customer Name",
    "Customer Contact",
    "Duplicate Flag",
    "Source",
  ];

  const rows = items.map((item) => [
    `"${item.id || ""}"`,
    `"${item.created_at ? new Date(item.created_at).toLocaleString() : ""}"`,
    item.rating,
    `"${(item.reasons || []).join(", ")}"`,
    `"${(item.comments || "").replace(/"/g, '""')}"`,
    `"${(item.customer_name || "Guest").replace(/"/g, '""')}"`,
    `"${item.customer_contact || ""}"`,
    item.is_flagged_duplicate ? "YES" : "NO",
    `"${item.source || "qr_nfc"}"`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
