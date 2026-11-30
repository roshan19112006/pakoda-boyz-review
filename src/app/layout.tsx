import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${BUSINESS_CONFIG.name} — Review`,
  description: "Share your genuine dining experience at PAKODA BOYZ BIRYANI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1F1F1F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#1F1F1F] text-[#E8EAED] antialiased selection:bg-[#8AB4F8]/30">
        {children}
      </body>
    </html>
  );
}
