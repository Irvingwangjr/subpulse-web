import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubPulse — Stop Forgotten Free Trials & Multi-Currency Bills (iOS)",
  description:
    "Privacy-first iOS subscription & free trial tracker. Normalize USD, CNY, JPY, EUR, and GBP into one clear monthly burn rate with custom 1/3/7/14-day local alerts—zero bank linking, zero cloud account.",
  openGraph: {
    title: "SubPulse — Bill & Trial Tracker for iOS",
    description:
      "Track multi-currency subscriptions and free trials 100% on-device. Now live on the App Store.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen overflow-x-clip bg-background text-foreground antialiased">
        {children}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
