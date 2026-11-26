"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { BUSINESS_CONFIG } from "@/lib/constants";
import {
  ArrowLeft,
  Download,
  Printer,
  QrCode,
  Wifi,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";

export default function NfcQrPage() {
  const [targetUrl, setTargetUrl] = useState<string>("");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Default to the current origin
    if (typeof window !== "undefined") {
      setTargetUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    if (!targetUrl) return;
    QRCode.toDataURL(targetUrl, {
      width: 400,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error("Error generating QR", err));
  }, [targetUrl]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = `pakoda-boyz-review-qr.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 pb-20">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-30 print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-bold">
                Table QR & NFC Tag Programmer
              </h1>
              <p className="text-xs text-slate-500">
                Generate printable table cards and encode smart NFC chips
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-1.5 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Print Table Tent</span>
            </button>
            <button
              onClick={handleDownloadQr}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Download QR</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Settings and NFC Guide */}
        <div className="lg:col-span-5 space-y-6 print:hidden">
          {/* Target URL configuration */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-base flex items-center gap-2">
              <QrCode className="w-5 h-5 text-amber-500" />
              <span>QR & NFC Destination URL</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              When customers tap the NFC tag or scan the QR code on the table, they will land on this page:
            </p>

            <div className="space-y-2">
              <input
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://your-domain.vercel.app"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="button"
                onClick={handleCopyUrl}
                className="text-xs text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1 hover:underline"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Destination URL
                  </>
                )}
              </button>
            </div>
          </div>

          {/* NFC Hardware Tag Programming Guide */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
              <Wifi className="w-5 h-5" />
              <span>NFC Tag Writing Instructions</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Program your NTAG213 / NTAG215 table pucks or acrylic stands with any smartphone:
            </p>

            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-2.5 list-decimal pl-4">
              <li>
                Download <strong>NFC Tools</strong> app (free on Android Google Play Store & iOS App Store).
              </li>
              <li>
                Open the app and select <strong>&quot;Write&quot;</strong> &rarr; <strong>&quot;Add a record&quot;</strong>.
              </li>
              <li>
                Choose <strong>&quot;URL / URI&quot;</strong> and paste the URL above:
                <code className="block mt-1 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-[11px] text-amber-600 dark:text-amber-400 break-all">
                  {targetUrl || "https://your-domain.vercel.app"}
                </code>
              </li>
              <li>
                Tap <strong>&quot;Write / 18 Bytes&quot;</strong> and tap the phone against the NFC tag sticker.
              </li>
              <li>
                Place the NFC chip under the table or inside the acrylic standee.
              </li>
            </ol>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2">
              <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-500" />
              <span>
                <strong>Smart Tap:</strong> Works with both iPhone (iOS 14+) and all Android phones without needing any app installed!
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Print Ready Table Tent Standee Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3 print:hidden">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live Printable Standee Card Preview
            </span>
            <span className="text-xs text-slate-400">Dimensions: Standard 4&quot; x 6&quot; Table Tent</span>
          </div>

          {/* Printable Card */}
          <div
            ref={printRef}
            className="w-full max-w-sm bg-gradient-to-b from-slate-900 via-slate-900 to-black text-white p-7 rounded-3xl shadow-2xl border-4 border-amber-500/30 flex flex-col items-center text-center space-y-5 print:shadow-none print:m-0 print:border-none print:w-full print:max-w-none"
          >
            {/* Header Badge */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <UtensilsCrossed className="w-7 h-7 text-white" />
            </div>

            <div>
              <h3 className="text-xl font-black tracking-tight text-white uppercase">
                {BUSINESS_CONFIG.name}
              </h3>
              <p className="text-xs text-amber-400 font-semibold tracking-wide mt-0.5">
                Authentic Dum Biryani & Starters
              </p>
            </div>

            {/* Tap or Scan Callout */}
            <div className="w-full py-2 px-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center gap-3 text-xs font-bold">
              <span className="flex items-center gap-1 text-emerald-400">
                <Wifi className="w-4 h-4 animate-pulse" /> TAP PHONE (NFC)
              </span>
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1 text-amber-400">
                <QrCode className="w-4 h-4" /> OR SCAN QR
              </span>
            </div>

            {/* High-Resolution QR Code Container */}
            <div className="p-3 bg-white rounded-2xl shadow-xl ring-4 ring-amber-500/20">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Pakoda Boyz Biryani Review QR"
                  className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
                />
              ) : (
                <div className="w-48 h-48 bg-slate-100 flex items-center justify-center text-slate-400 text-xs">
                  Generating QR...
                </div>
              )}
            </div>

            {/* Call to action & Star teaser */}
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">
                How was your dining experience today?
              </p>
              <p className="text-xs text-slate-300">
                Rate our Biryani taste, Rice aroma & Service in 5 seconds!
              </p>
              <div className="flex justify-center gap-1 text-amber-400 pt-1">
                {"★★★★★"}
              </div>
            </div>

            {/* RYNEX Smart Branding Footer */}
            <div className="pt-2 border-t border-white/10 w-full text-center">
              <p className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">
                POWERED BY{" "}
                <span className="text-white font-bold">{BUSINESS_CONFIG.brandName}</span>{" "}
                – {BUSINESS_CONFIG.brandTagline}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
