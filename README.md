# 🍗 PAKODA BOYZ BIRYANI – Smart Review System
> **Powered by RYNEX – Smart Tap. Stronger Business.**

A modern, mobile-first Google-inspired customer feedback & review system built for **PAKODA BOYZ BIRYANI**. Designed specifically for dining tables, billing counters, and takeaway boxes via QR codes and NFC Smart Tap tags.

---

## 🌟 Key Features

1. **Google-Inspired Mobile Feedback Landing Page**:
   - Modern Material / Google-styled review card.
   - Interactive 5-star rating with smooth hover/tap animations and sentiment reactions.
   - Dynamic feedback chips:
     - *Rice quality, Biryani taste, Food quantity, Food freshness, Food temperature, Service quality, Staff behaviour, Atmosphere, Pricing, Packaging, Other*.
   - Comment box: *"Tell us why you selected this rating."*
   - Light and Dark mode toggle with persistent state.

2. **Strictly Compliant Google Review Integration**:
   - Direct, clearly labeled **"Write a Google Review"** button opening:  
     `https://g.page/r/CZdz_ABq091NEBM/review`
   - **Zero Review Gating**: All customers have access to the genuine Google Review link regardless of their rating.
   - 1-Click "Copy Comment to Clipboard" so customers can paste their review on Google Maps without re-typing.

3. **Admin Intelligence & Analytics Dashboard (`/admin`)**:
   - Real-time metrics: Total feedback, average rating (e.g. 4.6/5.0), 1-star to 5-star distribution.
   - Kitchen & service intelligence: Specific counters for **Rice quality complaints**, **Biryani taste highlights**, and **Service issues**.
   - Duplicate submission alerts & client spam protection.
   - Date-wise analytics (Today, Last 7 Days, Last 30 Days, All Time).
   - Instant search and rating filtering.
   - 1-click CSV data export for management meetings.

4. **Table Tent QR & NFC Programmer Tool (`/admin/nfc-qr`)**:
   - High-resolution QR code generator.
   - Ready-to-print 4"x6" Table Tent & Standee layout for dining tables.
   - Step-by-step instructions to encode NTAG213 / NTAG215 NFC chips.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with Dark Mode support)
- **Icons**: Lucide React
- **Database**: Supabase / PostgreSQL (with dual-mode fallback)
- **Deployment**: Vercel

---

## 🚀 Quick Start Guide

### 1. Run Locally

```bash
cd pakoda-boyz-review
npm install
npm run dev
```

Visit:
- Customer Review Landing: [http://localhost:3000](http://localhost:3000)
- Admin Analytics Dashboard: [http://localhost:3000/admin](http://localhost:3000/admin) *(Default password: `admin123`)*
- Table Tent & NFC Tool: [http://localhost:3000/admin/nfc-qr](http://localhost:3000/admin/nfc-qr)

---

## 🗄️ Database Setup (Supabase PostgreSQL)

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase project dashboard.
3. Paste the contents of `schema.sql` and click **Run**.
4. Copy your project URL and Anon key from **Project Settings -> API**.
5. Add them to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
NEXT_PUBLIC_BUSINESS_NAME="PAKODA BOYZ BIRYANI"
NEXT_PUBLIC_GOOGLE_REVIEW_URL="https://g.page/r/CZdz_ABq091NEBM/review"
NEXT_PUBLIC_BRAND_TAGLINE="RYNEX – Smart Tap. Stronger Business."
ADMIN_PASSWORD=admin123
```

*Note: Even without Supabase credentials entered, the app includes a persistent offline mock database engine so all features, submission flows, and dashboard charts work immediately.*

---

## 🚢 Deploying to Vercel

1. Push this folder to your GitHub / GitLab repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Under **Environment Variables**, add the values from `.env.example`.
4. Click **Deploy**.

---

## 🏷️ NFC Tag Programming (NTAG213 / NTAG215)

1. Install **NFC Tools** app on Android or iOS.
2. Select **Write** -> **Add a record** -> **URL / URI**.
3. Enter your deployed URL (e.g. `https://your-restaurant.vercel.app`).
4. Tap **Write** and hold your phone near the NFC sticker or table puck.
5. Place the tag inside your table tent or acrylic standee.
