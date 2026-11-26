import { FeedbackReason, FeedbackSubmission } from "./types";

export const BUSINESS_CONFIG = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "PAKODA BOYZ BIRYANI",
  tagline: "Authentic Dum Biryani, Crispy Starters & Royal Aroma",
  googleReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://g.page/r/CZdz_ABq091NEBM/review",
  address: "Beside Metro Station, Food Boulevard",
  phone: "+91 98400 12345",
  brandName: "RYNEX",
  brandTagline: "Smart Tap. Stronger Business.",
  welcomeMessage: "How was your experience?",
};

export const FEEDBACK_REASONS: FeedbackReason[] = [
  "Rice quality",
  "Biryani taste",
  "Food quantity",
  "Food freshness",
  "Food temperature",
  "Service quality",
  "Staff behaviour",
  "Atmosphere",
  "Pricing",
  "Packaging",
  "Other",
];

export const RATING_PROMPTS: Record<
  number,
  { label: string; subtext: string; sentiment: "negative" | "neutral" | "positive" }
> = {
  1: {
    label: "Poor",
    subtext: "We are deeply sorry. What went wrong with your order?",
    sentiment: "negative",
  },
  2: {
    label: "Fair",
    subtext: "We want to do better. How can we improve our food or service?",
    sentiment: "negative",
  },
  3: {
    label: "Good",
    subtext: "Thanks for dining with us! Tell us what could make it a 5-star experience.",
    sentiment: "neutral",
  },
  4: {
    label: "Very Good",
    subtext: "Great! Tell us what you enjoyed most about your visit.",
    sentiment: "positive",
  },
  5: {
    label: "Excellent!",
    subtext: "Outstanding! We are thrilled you loved the biryani & experience.",
    sentiment: "positive",
  },
};

export const INITIAL_MOCK_FEEDBACK: FeedbackSubmission[] = [
  {
    id: "fb-1",
    rating: 5,
    reasons: ["Biryani taste", "Rice quality", "Food temperature"],
    comments: "The Mutton Dum Biryani was phenomenal! Super aromatic basmati rice, tender meat and perfectly balanced spices. Best in the area!",
    customer_name: "Karthik R.",
    created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-2",
    rating: 5,
    reasons: ["Biryani taste", "Food quantity", "Service quality"],
    comments: "Huge portions! The chicken pakoda starter was crunchy and piping hot. Great staff hospitality.",
    customer_name: "Sneha Patel",
    created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-3",
    rating: 4,
    reasons: ["Biryani taste", "Food freshness", "Atmosphere"],
    comments: "Biryani masala was rich and authentic. Dining area was slightly crowded during peak hour, but food was worth the wait.",
    customer_name: "Arjun Verma",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-4",
    rating: 2,
    reasons: ["Rice quality", "Food temperature"],
    comments: "Rice was slightly sticky today and not as hot as usual. We usually love Pakoda Boyz, hoping this was just a busy Sunday slip.",
    customer_name: "Vikram S.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-5",
    rating: 5,
    reasons: ["Biryani taste", "Rice quality", "Packaging"],
    comments: "Ordered takeaway through QR code earlier. Packaging was spill-proof and smelled heavenly all the way home.",
    customer_name: "Pooja Hegde",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-6",
    rating: 1,
    reasons: ["Service quality", "Staff behaviour"],
    comments: "Waited 30 minutes for water and raita. Staff seemed overwhelmed during lunch rush. Food is good but service needs training.",
    customer_name: "Rajesh Kumar",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-7",
    rating: 5,
    reasons: ["Biryani taste", "Pricing", "Staff behaviour"],
    comments: "Very reasonable pricing for the quality of biryani and starters. Will definitely come back with friends!",
    customer_name: "Imran Khan",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    is_flagged_duplicate: false,
  },
  {
    id: "fb-8",
    rating: 3,
    reasons: ["Pricing", "Food quantity"],
    comments: "Biryani was tasty, but starter portion size felt a bit smaller than last month.",
    customer_name: "Deepak G.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
    is_flagged_duplicate: false,
  },
];
