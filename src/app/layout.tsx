import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${BUSINESS_CONFIG.name} | Customer Review & Feedback`,
  description: "Share your genuine dining experience at PAKODA BOYZ BIRYANI. Powered by RYNEX Smart Tap.",
  keywords: ["Pakoda Boyz Biryani", "Biryani Review", "Customer Feedback", "Google Review", "RYNEX"],
  authors: [{ name: "RYNEX Smart Review" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-amber-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
