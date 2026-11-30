export interface Business {
  id: string;
  business_name: string;
  tagline?: string;
  logo_url?: string;
  google_review_url: string;
  phone?: string;
  address?: string;
  welcome_message: string;
  created_at: string;
}

export type FeedbackReason =
  | "Rice quality"
  | "Biryani taste"
  | "Food quantity"
  | "Food freshness"
  | "Food temperature"
  | "Service quality"
  | "Staff behaviour"
  | "Atmosphere"
  | "Pricing"
  | "Packaging"
  | "Other";

export interface FeedbackSubmission {
  id: string;
  business_id?: string;
  restaurant_name: string;
  rating: number; // 1 to 5 (1 or 2 for private feedback)
  feedback_message: string;
  submission_date: string; // e.g. "2026-11-30"
  submission_time: string; // e.g. "01:25 PM IST"
  whatsapp_status: "sent" | "logged" | "failed" | "mock_dispatched";
  whatsapp_details?: {
    recipient: string;
    sent_at: string;
    service: string;
    message_preview: string;
  };
  reasons?: FeedbackReason[];
  customer_name?: string;
  customer_contact?: string;
  source?: string;
  created_at: string;
}

export interface FeedbackStats {
  total: number;
  averageRating: number;
  distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
  reasonsCount: Record<string, number>;
  recentList: FeedbackSubmission[];
  whatsappStats: {
    totalSent: number;
    lastNotifiedAt?: string;
    adminNumber: string;
  };
}
