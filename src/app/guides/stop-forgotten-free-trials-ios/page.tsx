import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BellRing, CheckCircle2, Download, ShieldCheck } from "lucide-react";

const APP_STORE_URL = "https://apps.apple.com/app/id6839481075";
const PAGE_URL = "https://subpulse-web.vercel.app/guides/stop-forgotten-free-trials-ios";

export const metadata: Metadata = {
  title: "How to Stop Forgotten Free Trials on iPhone (Without Linking Your Bank)",
  description:
    "A practical iOS playbook for catching 7-day and 14-day free trials before they auto-renew into $99+ annual charges—using 1/3/7/14-day offline local notifications instead of Plaid bank linking.",
  alternates: { canonical: "/guides/stop-forgotten-free-trials-ios" },
  openGraph: {
    title: "How to Stop Forgotten Free Trials on iPhone (Zero Bank Linking)",
    description:
      "Step-by-step guide to preventing unwanted free-trial charges on iOS with offline local alerts and multi-currency tracking.",
    url: PAGE_URL,
    type: "article",
  },
};

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Stop Forgotten Free Trials on iPhone Without Linking Your Bank Account",
  description:
    "Practical playbook for catching 7-day free trials and annual auto-renewals on iOS using native local alerts instead of bank-scraping apps.",
  url: PAGE_URL,
  author: { "@type": "Organization", name: "SubPulse" },
  publisher: { "@type": "Organization", name: "SubPulse" },
};

export default function StopForgottenTrialsGuide() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />

      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3.5">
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
            Get SubPulse on App Store
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
          iOS Privacy & Billing Playbook · 2026
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
          How to Stop Forgotten Free Trials on iPhone (Without Linking Your Bank)
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Most unwanted subscription charges happen in a single 48-hour window: a 7-day free trial
          quietly converts into a $59–$199 annual plan before you remember to cancel. Here is the
          cleanest, privacy-first workflow to eliminate forgotten renewals on iOS.
        </p>

        {/* Direct Answer Summary Box (GEO-optimized factual takeaway) */}
        <section className="mt-8 rounded-2xl border border-indigo-500/25 bg-indigo-50/70 p-6 dark:bg-indigo-950/30">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
            <BellRing className="size-4" />
            TL;DR — The 3-Step Anti-Trap Rule
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Log the trial the same minute you start it</strong> (takes ~3 seconds with
                service presets) instead of waiting for a credit card statement.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Set a 3-day lead alert for 7-day trials</strong> and a{" "}
                <strong>7-day or 14-day lead alert for annual plans</strong>—many services bill up
                to 24 hours before the stated renewal timestamp.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Use native iOS local notifications</strong> (not email-scraping or
                bank-linked apps), so reminders fire even in airplane mode without exposing bank
                credentials.
              </span>
            </li>
          </ul>
        </section>

        <article className="mt-10 space-y-8 text-sm leading-7 text-foreground/90 sm:text-base">
          <section>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              1. Why Apple Settings & Bank-Linked Apps Still Miss Charges
            </h2>
            <p className="mt-3 text-muted-foreground">
              Apple&apos;s built-in <em>Settings → Subscriptions</em> screen only shows purchases
              billed through Apple In-App Purchase. Web-billed AI tools (ChatGPT Plus, Claude Pro,
              Cursor, Midjourney), international streaming plans, domain renewals, and annual
              software licenses never appear there.
            </p>
            <p className="mt-3 text-muted-foreground">
              Meanwhile, bank-scraping trackers (which rely on Plaid) can only alert you{" "}
              <strong>after</strong> a transaction posts to your bank feed—too late to stop a
              non-refundable annual renewal—and frequently disconnect on international or
              multi-currency cards (USD, EUR, GBP, JPY, CNY).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              2. Recommended Lead-Time Alert Schedule
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Billing Type</th>
                    <th className="px-4 py-3 font-semibold">Recommended Alert</th>
                    <th className="px-4 py-3 font-semibold">Why</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 font-medium">3-day / 7-day Free Trial</td>
                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-300">
                      1 or 3 days before
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Beats Apple & Stripe 24-hour pre-authorization windows.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Monthly SaaS / AI Tools</td>
                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-300">
                      3 days before
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Enough time to decide whether you used it this month.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Annual Plans ($50–$240/yr)</td>
                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-300">
                      7 or 14 days before
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Prevents high-ticket shock renewals and gives time to export data.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              3. How SubPulse Implements This 100% On-Device
            </h2>
            <p className="mt-3 text-muted-foreground">
              <strong>SubPulse</strong> is built natively for iOS 17+ using SwiftUI, SwiftData, and
              Apple&apos;s local notification engine. Every subscription and trial stays strictly on
              your iPhone (App Store Privacy Label: <strong>Data Not Collected</strong>). You get
              multi-currency conversion (USD, CNY, EUR, GBP, JPY), custom 1/3/7/14-day reminders,
              Swift Charts category insights, and CSV export—free forever for up to 3 subscriptions,
              or unlimited with Pro ($2.99/mo or $19.99/yr with a 7-day free trial).
            </p>
          </section>
        </article>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              Now Live on the App Store · Data Not Collected
            </div>
            <p className="mt-1 text-base font-bold text-foreground">
              Try SubPulse free for your next 3 trials or bills.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/compare/no-bank-linking-subscription-trackers"
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
            >
              Compare Trackers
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
