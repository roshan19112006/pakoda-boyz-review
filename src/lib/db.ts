import { FeedbackSubmission, FeedbackStats, FeedbackReason } from "./types";
import { BUSINESS_CONFIG } from "./constants";

export async function submitCustomerFeedback(data: {
  rating: number;
  feedback: string;
  customer_name?: string;
  customer_contact?: string;
  reasons?: FeedbackReason[];
  source?: string;
}): Promise<{
  success: boolean;
  id?: string;
  message?: string;
  whatsapp_status?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json();
    if (!res.ok) {
      return { success: false, error: json.error || "Failed to submit feedback" };
    }

    return {
      success: true,
      id: json.id,
      message: json.message,
      whatsapp_status: json.whatsapp_status,
    };
  } catch (err: any) {
    console.error("Submission network error:", err);
    return {
      success: false,
      error: "Unable to connect to server. Please check your internet connection.",
    };
  }
}

export async function fetchFeedbackAnalytics(): Promise<FeedbackStats> {
  try {
    const res = await fetch("/api/feedback?view=stats", {
      cache: "no-store",
    });
    const json = await res.json();
    if (json.success && json.stats) {
      return json.stats;
    }
  } catch (e) {
    console.error("Error fetching stats:", e);
  }

  return {
    total: 0,
    averageRating: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    reasonsCount: {},
    recentList: [],
    whatsappStats: {
      totalSent: 0,
      adminNumber: BUSINESS_CONFIG.adminWhatsApp,
    },
  };
}

export function exportFeedbackToCsv(items: FeedbackSubmission[]): void {
  if (!items || items.length === 0) return;

  const headers = [
    "ID",
    "Restaurant",
    "Rating",
    "Feedback",
    "Date",
    "Time",
    "WhatsApp Status",
    "Customer Name",
    "Contact",
  ];

  const rows = items.map((i) => [
    `"${i.id || ""}"`,
    `"${i.restaurant_name || ""}"`,
    i.rating,
    `"${(i.feedback_message || "").replace(/"/g, '""')}"`,
    `"${i.submission_date || ""}"`,
    `"${i.submission_time || ""}"`,
    `"${i.whatsapp_status || ""}"`,
    `"${(i.customer_name || "").replace(/"/g, '""')}"`,
    `"${i.customer_contact || ""}"`,
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `pakoda_boyz_feedback_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
