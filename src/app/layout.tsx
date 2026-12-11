import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import "./globals.css";

const SITE_URL = "https://subpulse-web.vercel.app";
const APP_STORE_URL = "https://apps.apple.com/app/id6839481075";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SubPulse — Stop Forgotten Free Trials & Multi-Currency Bills (iOS)",
    template: "%s | SubPulse",
  },
  description:
    "Privacy-first iOS subscription & free trial tracker. Normalize USD, CNY, JPY, EUR, and GBP into one clear monthly burn rate with custom 1/3/7/14-day local alerts—zero bank linking, zero cloud account.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "iOS subscription tracker",
    "free trial reminder app iPhone",
    "subscription tracker without bank linking",
    "multi-currency subscription manager",
    "privacy-first bill tracker iOS",
    "SubPulse",
  ],
  openGraph: {
    title: "SubPulse — Bill & Trial Tracker for iOS",
    description:
      "Track multi-currency subscriptions and free trials 100% on-device. Now live on the App Store.",
    url: SITE_URL,
    siteName: "SubPulse",
    type: "website",
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SubPulse: Bill & Trial Tracker",
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS 17.0 or later",
    url: SITE_URL,
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    description:
      "Privacy-first iOS subscription and free-trial tracker that normalizes multi-currency bills (USD, CNY, EUR, GBP, JPY) into one monthly burn rate with custom 1, 3, 7, or 14-day native local notifications—with zero bank linking and zero account sign-up.",
    featureList: [
      "Multi-currency normalization (USD, CNY, EUR, GBP, JPY)",
      "Custom 1, 3, 7, and 14-day offline-capable iOS local renewal alerts",
      "100% on-device SwiftData storage with Data Not Collected App Store privacy label",
      "Zero bank linking (no Plaid) and zero email inbox scraping",
      "Swift Charts category breakdown and 1-tap CSV export",
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Free Tier (Up to 3 active subscriptions)",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Pro Monthly (Unlimited subscriptions)",
        price: "2.99",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Pro Yearly (Unlimited subscriptions, 7-day free trial)",
        price: "19.99",
        priceCurrency: "USD",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does SubPulse require linking a bank account or Plaid?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. SubPulse never asks for bank credentials, Plaid access, or email inbox permissions. All subscriptions and free trials are entered in ~3 seconds using built-in presets and stored 100% on-device via SwiftData.",
        },
      },
      {
        "@type": "Question",
        name: "How does SubPulse handle multi-currency and annual subscriptions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SubPulse converts subscriptions billed in USD, EUR, GBP, JPY, CNY, and other currencies into your chosen base currency and automatically amortizes annual and quarterly billing cycles into one monthly burn rate.",
        },
      },
      {
        "@type": "Question",
        name: "Do SubPulse free trial reminders work offline?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. SubPulse schedules reminders natively with Apple's UNUserNotificationCenter 1, 3, 7, or 14 days ahead, so alerts fire reliably without requiring a cloud push server or internet connection.",
        },
      },
      {
        "@type": "Question",
        name: "How much does SubPulse cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SubPulse is free forever for up to 3 active subscriptions with all features unlocked (including multi-currency conversion, Swift Charts, custom alerts, and CSV export). Pro is $2.99/month or $19.99/year (with a 7-day free trial) for unlimited subscriptions.",
        },
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-background text-foreground antialiased">
        {children}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
