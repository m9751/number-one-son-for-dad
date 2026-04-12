import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { BottomNav } from "@/components/bottom-nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frank's Health Hub",
  description: "Medications, clinical trials, and health resources for Frank J. Busacca",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Frank's Health Hub",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e40af",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans antialiased">
        {/* Page header */}
        <header className="sticky top-0 z-50 bg-blue-800 text-white px-4 py-3 shadow-md">
          <h1 className="text-lg font-bold tracking-tight">Frank&apos;s Health Hub</h1>
        </header>

        {/* Main content area — fills space above bottom nav */}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>

        {/* Fixed bottom navigation */}
        <BottomNav />

        {/* Vercel Analytics + Speed Insights */}
        <Analytics />
        <SpeedInsights />

        {/* Visceral engagement beacon */}
        <Script src="/beacon.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
