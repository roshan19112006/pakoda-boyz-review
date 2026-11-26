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
  id?: string;
  business_id?: string;
  rating: number; // 1 to 5
  reasons: FeedbackReason[];
  comments: string;
  customer_name?: string;
  customer_contact?: string;
  source?: string;
  client_ip_hash?: string;
  is_flagged_duplicate?: boolean;
  created_at?: string;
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
  riceComplaintsCount: number;
  serviceComplaintsCount: number;
  foodTasteCount: number;
  duplicateCount: number;
  recentList: FeedbackSubmission[];
}
