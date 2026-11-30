-- ==============================================================================
-- PAKODA BOYZ BIRYANI - SMART REVIEW SYSTEM
-- Supabase / PostgreSQL Schema with Row Level Security (RLS)
-- ==============================================================================

-- 1. Create Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
  id TEXT PRIMARY KEY,
  restaurant_name TEXT NOT NULL DEFAULT 'Pakoda Boyz Biryani',
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  feedback_message TEXT NOT NULL,
  submission_date TEXT NOT NULL,
  submission_time TEXT NOT NULL,
  whatsapp_status TEXT NOT NULL DEFAULT 'pending',
  whatsapp_details JSONB,
  reasons TEXT[] DEFAULT '{}',
  customer_name TEXT DEFAULT 'Anonymous Guest',
  customer_contact TEXT,
  source TEXT DEFAULT 'qr_nfc',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Indexes for Analytics Performance
CREATE INDEX IF NOT EXISTS idx_feedback_rating ON feedback(rating);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_whatsapp_status ON feedback(whatsapp_status);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 4. Policies:
-- Allow customers (anonymous) to insert feedback
CREATE POLICY "Allow anonymous feedback insertion" 
  ON feedback FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (rating >= 1 AND rating <= 5);

-- Allow authenticated users / admins to read feedback
CREATE POLICY "Allow read feedback" 
  ON feedback FOR SELECT 
  TO anon, authenticated 
  USING (true);
