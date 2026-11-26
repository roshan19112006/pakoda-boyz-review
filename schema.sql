-- ==============================================================================
-- PAKODA BOYZ BIRYANI - SMART REVIEW SYSTEM
-- Supabase / PostgreSQL Schema with Row Level Security (RLS)
-- ==============================================================================

-- 1. Create Businesses Table
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT NOT NULL DEFAULT 'PAKODA BOYZ BIRYANI',
  tagline TEXT DEFAULT 'Authentic Dum Biryani & Kebabs',
  logo_url TEXT,
  google_review_url TEXT NOT NULL DEFAULT 'https://g.page/r/CZdz_ABq091NEBM/review',
  phone TEXT DEFAULT '+91 98765 43210',
  address TEXT DEFAULT 'Main Road, Food Street',
  welcome_message TEXT DEFAULT 'How was your experience with us?',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  reasons TEXT[] DEFAULT '{}',
  comments TEXT,
  customer_name TEXT DEFAULT 'Anonymous Guest',
  customer_contact TEXT,
  client_ip_hash TEXT,
  is_flagged_duplicate BOOLEAN DEFAULT FALSE,
  source TEXT DEFAULT 'qr_nfc',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Indexes for Analytics Performance
CREATE INDEX IF NOT EXISTS idx_feedback_business_id ON feedback(business_id);
CREATE INDEX IF NOT EXISTS idx_feedback_rating ON feedback(rating);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_reasons ON feedback USING GIN(reasons);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 5. Policies:
-- Allow anyone to read business public info (for feedback landing page)
CREATE POLICY "Allow public read business" 
  ON businesses FOR SELECT 
  TO anon, authenticated 
  USING (true);

-- Allow customers (anonymous) to insert feedback
CREATE POLICY "Allow anonymous feedback insertion" 
  ON feedback FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (rating >= 1 AND rating <= 5);

-- Allow authenticated admins to view all feedback
CREATE POLICY "Allow authenticated read feedback" 
  ON feedback FOR SELECT 
  TO authenticated 
  USING (true);

-- Allow public read of feedback for demo / dashboard if configured:
CREATE POLICY "Allow read feedback for dashboard" 
  ON feedback FOR SELECT 
  TO anon 
  USING (true);

-- 6. Seed Default Business Record
INSERT INTO businesses (business_name, tagline, google_review_url, welcome_message)
VALUES (
  'PAKODA BOYZ BIRYANI',
  'Authentic Dum Biryani, Rich Spices & Hot Pakodas',
  'https://g.page/r/CZdz_ABq091NEBM/review',
  'How was your experience?'
) ON CONFLICT DO NOTHING;
