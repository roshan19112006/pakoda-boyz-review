import fs from "fs";
import path from "path";
import { FeedbackSubmission, FeedbackStats } from "./types";
import { supabase, isSupabaseConfigured } from "./supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "feedback.json");

// Ensure data directory and file exist
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const initialSeed: FeedbackSubmission[] = [
      {
        id: "fb-seed-1",
        restaurant_name: "Pakoda Boyz Biryani",
        rating: 1,
        feedback_message: "The biryani took 40 minutes to arrive and the rice was lukewarm.",
        submission_date: "2026-11-28",
        submission_time: "08:15 PM IST",
        whatsapp_status: "mock_dispatched",
        reasons: ["Service quality", "Food temperature"],
        customer_name: "Rahul Verma",
        customer_contact: "9876543210",
        source: "qr_nfc",
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
      },
      {
        id: "fb-seed-2",
        restaurant_name: "Pakoda Boyz Biryani",
        rating: 2,
        feedback_message: "Starters were crispy but the salt level in chicken dum biryani was a bit high today.",
        submission_date: "2026-11-29",
        submission_time: "01:30 PM IST",
        whatsapp_status: "mock_dispatched",
        reasons: ["Biryani taste"],
        customer_name: "Deepa S.",
        customer_contact: "9840112233",
        source: "qr_nfc",
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      },
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialSeed, null, 2), "utf8");
  }
}

/**
 * Get all feedback submissions from storage (Supabase or local JSON)
 */
export async function getStoredFeedback(): Promise<FeedbackSubmission[]> {
  // If Supabase configured, attempt fetching
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data as FeedbackSubmission[];
      }
    } catch (e) {
      console.warn("Supabase fetch failed, falling back to local file storage:", e);
    }
  }

  // Fallback to local file storage
  try {
    ensureDataFile();
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw) as FeedbackSubmission[];
  } catch (err) {
    console.error("Error reading feedback file:", err);
    return [];
  }
}

/**
 * Store a new feedback submission
 */
export async function saveStoredFeedback(
  entry: FeedbackSubmission
): Promise<{ success: boolean; id: string; error?: string }> {
  // 1. Try Supabase
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("feedback")
        .insert({
          id: entry.id,
          restaurant_name: entry.restaurant_name,
          rating: entry.rating,
          feedback_message: entry.feedback_message,
          submission_date: entry.submission_date,
          submission_time: entry.submission_time,
          whatsapp_status: entry.whatsapp_status,
          whatsapp_details: entry.whatsapp_details,
          reasons: entry.reasons || [],
          customer_name: entry.customer_name || "Anonymous Guest",
          customer_contact: entry.customer_contact || null,
          source: entry.source || "qr_nfc",
          created_at: entry.created_at,
        })
        .select()
        .single();

      if (error) {
        console.warn("Supabase insert warning:", error.message);
      }
    } catch (e: any) {
      console.warn("Supabase insert exception:", e.message);
    }
  }

  // 2. Always persist locally
  try {
    ensureDataFile();
    const list = await getStoredFeedback();
    const existingIndex = list.findIndex((item) => item.id === entry.id);
    if (existingIndex >= 0) {
      list[existingIndex] = entry;
    } else {
      list.unshift(entry);
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
    return { success: true, id: entry.id };
  } catch (err: any) {
    console.error("Failed to write feedback locally:", err);
    return { success: false, id: entry.id, error: err.message };
  }
}

/**
 * Calculate Analytics and WhatsApp dispatch statistics
 */
export async function getStoredStats(): Promise<FeedbackStats> {
  const list = await getStoredFeedback();

  const total = list.length;
  const sum = list.reduce((acc, curr) => acc + (curr.rating || 0), 0);
  const averageRating = total > 0 ? Number((sum / total).toFixed(1)) : 0;

  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const reasonsCount: Record<string, number> = {};
  let whatsappSentCount = 0;
  let lastNotifiedAt: string | undefined = undefined;

  list.forEach((item) => {
    if (item.rating in distribution) {
      distribution[item.rating as 1 | 2 | 3 | 4 | 5]++;
    }
    if (item.reasons && Array.isArray(item.reasons)) {
      item.reasons.forEach((r) => {
        reasonsCount[r] = (reasonsCount[r] || 0) + 1;
      });
    }
    if (item.whatsapp_status === "sent" || item.whatsapp_status === "mock_dispatched") {
      whatsappSentCount++;
      if (!lastNotifiedAt || (item.created_at && item.created_at > lastNotifiedAt)) {
        lastNotifiedAt = item.created_at;
      }
    }
  });

  return {
    total,
    averageRating,
    distribution,
    reasonsCount,
    recentList: list,
    whatsappStats: {
      totalSent: whatsappSentCount,
      lastNotifiedAt,
      adminNumber: "9489447111",
    },
  };
}
