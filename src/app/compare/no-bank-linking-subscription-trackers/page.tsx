import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ShieldCheck } from "lucide-react";

const APP_STORE_URL = "https://apps.apple.com/app/id6839481075";
const PAGE_URL = "https://subpulse-web.vercel.app/compare/no-bank-linking-subscription-trackers";

export const metadata: Metadata = {
  title: "Best iOS Subscription Trackers Without Bank Linking (2026 Comparison)",
  description:
    "Objective side-by-side comparison of SubPulse, Rocket Money, Bobby, and Copilot across bank linking (Plaid), multi-currency conversion, App Store privacy labels, offline trial alerts, and pricing.",
  alternates: { canonical: "/compare/no-bank-linking-subscription-trackers" },
  openGraph: {
    title: "SubPulse vs Rocket Money vs Bobby vs Copilot (No-Bank-Linking Comparison)",
    description:
      "Compare privacy-first manual subscription trackers vs bank-linked budgeting apps on iOS.",
    url: PAGE_URL,
    type: "article",
  },
};

const COMPARE_ROWS = [
  {
    feature: "Requires Bank Login / Plaid",
    subpulse: "No (100% manual + presets)",
    rocket: "Yes (Plaid bank sync)",
    bobby: "No (manual entry)",
    copilot: "Yes (bank aggregation)",
  },
  {
    feature: "App Store Privacy Label",
    subpulse: "Data Not Collected",
    rocket: "Financial & contact data linked",
    bobby: "Minimal / on-device",
    copilot: "Financial data linked",
  },
  {
    feature: "Multi-Currency FX Normalization",
    subpulse: "Built-in (USD, CNY, EUR, GBP, JPY+)",
    rocket: "Primarily US-focused (USD)",
    bobby: "Basic multi-currency",
    copilot: "Primarily US-focused (USD)",
  },
  {
    feature: "Pre-Charge Trial Alerts",
    subpulse: "Custom 1 / 3 / 7 / 14-day local alerts",
    rocket: "Post-charge detection + renewal alerts",
    bobby: "Basic renewal reminder",
    copilot: "Recurring transaction alerts",
  },
  {
    feature: "Account / Cloud Sign-Up",
    subpulse: "None required (SwiftData local)",
    rocket: "Account required",
    bobby: "Optional iCloud",
    copilot: "Account required",
  },
  {
    feature: "CSV Data Export",
    subpulse: "Included (Free & Pro)",
    rocket: "Premium / export tools",
    bobby: "Limited",
    copilot: "Included with paid plan",
  },
  {
    feature: "Pricing Model",
    subpulse: "Free (up to 3) · $2.99/mo or $19.99/yr",
    rocket: "Freemium · $6–$12/mo + negotiation fees",
    bobby: "Free + one-time IAP packs",
    copilot: "Paid subscription (~$13/mo or $95/yr)",
  },
];

export default function NoBankLinkingComparisonPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            SubPulse Home
          </Link>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            <Download className="size-3.5" />
            Download SubPulse
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
          Objective iOS App Comparison · Updated 2026
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
          Best iOS Subscription Trackers Without Bank Linking
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          If you pay for subscriptions across multiple currencies (USD, EUR, GBP, JPY, CNY) or do
          not want to share Plaid banking credentials, manual privacy-first trackers offer cleaner
          pre-charge alerts and zero account lock-in. Below is an honest comparison of the leading
          iOS options.
        </p>

        {/* Structured Comparison Table (highly parseable by search & AI engines) */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border bg-muted/60 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Criteria</th>
                <th className="px-4 py-3.5 font-bold text-indigo-700 dark:text-indigo-300">
                  SubPulse (iOS 17+)
                </th>
                <th className="px-4 py-3.5 font-semibold">Rocket Money</th>
                <th className="px-4 py-3.5 font-semibold">Bobby</th>
                <th className="px-4 py-3.5 font-semibold">Copilot Money</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-muted/25">
                  <td className="px-4 py-3.5 font-semibold text-foreground">{row.feature}</td>
                  <td className="px-4 py-3.5 font-medium text-indigo-700 dark:text-indigo-300">
                    {row.subpulse}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground">{row.rocket}</td>
                  <td className="px-4 py-3.5 text-muted-foreground">{row.bobby}</td>
                  <td className="px-4 py-3.5 text-muted-foreground">{row.copilot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Clear Decision Matrix */}
        <section className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-50/60 p-6 dark:bg-indigo-950/30">
            <h2 className="text-lg font-bold text-foreground">Choose SubPulse if you want:</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Zero bank linking, zero email scraping, and a Data Not Collected privacy label.</li>
              <li>Automatic conversion across USD, CNY, EUR, GBP, and JPY into one monthly figure.</li>
              <li>Offline-reliable 1, 3, 7, or 14-day advance reminders before free trials renew.</li>
              <li>Full feature access free for up to 3 subscriptions ($19.99/yr for unlimited).</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold text-foreground">
              Choose Rocket Money or Copilot instead if you want:
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Automatic US bank feed syncing across checking, credit cards, and investments.</li>
              <li>Full household net-worth and transaction-level budgeting rather than focused subscription tracking.</li>
              <li>Concierge cancellation or bill negotiation services (US-only).</li>
            </ul>
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              iOS 17+ Native · SwiftData On-Device · Live on App Store
            </div>
            <p className="mt-1 text-base font-bold text-foreground">
              Start tracking up to 3 multi-currency subscriptions free on iPhone.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/guides/stop-forgotten-free-trials-ios"
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
            >
              Free Trial Playbook
            </Link>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              <Download className="size-3.5" />
              Download SubPulse
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
