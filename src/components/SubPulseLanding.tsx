"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BellRing,
  Check,
  Coins,
  Download,
  ExternalLink,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { AppleSubScrollShowcase } from "@/components/AppleSubScrollShowcase";
import { TrialRadarSimulator } from "@/components/TrialRadarSimulator";
import { trackEvent } from "@/lib/analytics";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Lang = "zh" | "en";

const APP_STORE_URL = "https://apps.apple.com/app/id6839481075";

const COPY = {
  zh: {
    liveBadge: "现已上架 App Store · iOS 17+",
    navRadar: "工作原理",
    navPricing: "方案说明",
    navFaq: "常见问题",
    navDownload: "App Store 下载",
    heroTitle: "告别忘记取消试用，\n所有币种账单一屏看清。",
    heroLead:
      "专为多币种订阅用户打造的极简 iOS 记账雷达：把 USD / CNY / JPY / EUR / GBP 统一折算为每月真实支出，提前 1 / 3 / 7 / 14 天本地推送提醒——零账号、不绑银行卡、100% 本机隐私。",
    ctaPrimary: "前往 App Store 免费下载",
    ctaSecondary: "查看透明定价",
    trust1: "不绑银行卡 / 不读邮件",
    trust2: "App Store 零数据收集",
    trust3: "多币种自动换算",
    pricingEyebrow: "透明定价 · 绝无隐藏套路",
    pricingTitle: "先免费体验完整功能，订阅多了再升级 Pro。",
    pricingSubtitle:
      "免费版开放全部高级特性（多币种换算、Swift Charts 分类图表、自定义提前提醒、CSV 导出），支持追踪最多 3 项订阅；升级 Pro 解锁无限条数。",
    freeTitle: "免费版",
    freePrice: "$0",
    freeUnit: "永久免费",
    freeDesc: "适合刚起步整理 AI 工具或流媒体试用的轻量用户。",
    freeBullets: [
      "最多管理 3 项活跃订阅 / 试用",
      "全部核心功能零阉割开放",
      "多币种换算 + 1/3/7/14 天提醒 + CSV 导出",
    ],
    freeCta: "免费下载使用",
    proMonthTitle: "Pro 月度版",
    proMonthPrice: "$2.99",
    proMonthUnit: "/ 月",
    proMonthDesc: "随用随停，立即解锁无限条订阅与试用倒计时。",
    proMonthBullets: [
      "无限数量订阅与免费试用追踪",
      "全部分类图表与即将扣费时间轴",
      "App Store 原生 StoreKit 2 随时取消",
    ],
    proYearTitle: "Pro 年度版",
    proYearBadge: "7 天免费试用 · 省 44%",
    proYearPrice: "$19.99",
    proYearUnit: "/ 年",
    proYearDesc: "只要帮你拦住一次忘记取消的年付试用，就瞬间回本。",
    proYearBullets: [
      "包含 7 天免费试用，零风险体验",
      "无限数量订阅、多币种与 CSV 导出",
      "支持后续全部 iOS 原生功能更新",
    ],
    proCta: "在 App Store 启用",
    faqTitle: "关于 SubPulse 的 4 个常见问题",
    faqs: [
      {
        q: "为什么不需要绑定银行卡或扫描邮箱？",
        a: "绑定银行卡（Plaid 等）既暴露敏感财务凭据，也经常在跨区多币种账单上断连。SubPulse 坚持纯本地手动录入（内置热门服务预设，3 秒即可添好一条），换来 100% 隐私安全与零账号负担。",
      },
      {
        q: "支持哪些货币？年付订阅会怎么算进每月支出？",
        a: "内置 USD、CNY、EUR、GBP、JPY 等主流币种实时参考换算，你可以一键切换自己的本位币；所有年付、季付、周付订阅都会自动摊平为等效月度支出，真实反映你的固定现金流。",
      },
      {
        q: "离线或飞行模式下，试用提醒会准时响吗？",
        a: "会的。SubPulse 直接调用 iOS 原生本地通知（UNUserNotificationCenter），不依赖云端推送服务器，只要你设定了提前 1 / 3 / 7 / 14 天，到点就会准时提醒。",
      },
      {
        q: "我的数据存在哪里？换手机或想自己做表怎么导出？",
        a: "所有数据使用 Apple SwiftData 存储在你自己的 iPhone 本机，App Store 隐私标签为「Data Not Collected」。随时可以在设置页一键导出标准 CSV 表格备份或导入 Excel / Notion。",
      },
    ],
    footerCopy: "SubPulse · 独立开发 · 现已上线 App Store",
  },
  en: {
    liveBadge: "Now Live on the App Store · iOS 17+",
    navRadar: "How it works",
    navPricing: "Pricing",
    navFaq: "FAQ",
    navDownload: "Download",
    heroTitle: "Stop forgotten trials.\nSee every currency in one view.",
    heroLead:
      "A calm, privacy-first iOS subscription & free trial tracker. Normalize USD, EUR, GBP, JPY, and CNY into one clear monthly burn rate with custom 1/3/7/14-day local alerts—zero bank linking, zero cloud account.",
    ctaPrimary: "Download on the App Store",
    ctaSecondary: "View Pricing",
    trust1: "Zero Bank Linking",
    trust2: "Data Not Collected",
    trust3: "Multi-Currency FX",
    pricingEyebrow: "Simple, Honest Pricing",
    pricingTitle: "Every feature unlocked free. Upgrade only when you track more.",
    pricingSubtitle:
      "Track up to 3 subscriptions completely free with multi-currency conversion, Swift Charts breakdowns, custom alerts, and CSV export. Go Pro for unlimited tracking.",
    freeTitle: "Free",
    freePrice: "$0",
    freeUnit: "forever",
    freeDesc: "Try every SubPulse feature with zero feature gates for up to 3 subscriptions.",
    freeBullets: [
      "Up to 3 active subscriptions or trials",
      "Full multi-currency & Swift Charts included",
      "Custom 1/3/7/14-day alerts & CSV export",
    ],
    freeCta: "Get Free on App Store",
    proMonthTitle: "Pro Monthly",
    proMonthPrice: "$2.99",
    proMonthUnit: "/ mo",
    proMonthDesc: "Flexible monthly access for unlimited subscriptions and trial countdowns.",
    proMonthBullets: [
      "Unlimited subscriptions & free trials",
      "Full category charts & upcoming timeline",
      "Cancel anytime via Apple Subscriptions",
    ],
    proYearTitle: "Pro Yearly",
    proYearBadge: "7-Day Free Trial · Save 44%",
    proYearPrice: "$19.99",
    proYearUnit: "/ yr",
    proYearDesc: "Catching just one forgotten annual trial pays for years of SubPulse.",
    proYearBullets: [
      "Includes 7-day free trial via App Store",
      "Unlimited multi-currency tracking & CSV export",
      "All upcoming native iOS updates included",
    ],
    proCta: "Start in App Store",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "Why doesn't SubPulse require linking my bank account?",
        a: "Bank aggregators ask for sensitive credentials and often break across international cards. SubPulse uses fast preset entry (~3 seconds per service) so your finances stay 100% private on-device.",
      },
      {
        q: "How does multi-currency and annual billing normalization work?",
        a: "SubPulse converts USD, EUR, GBP, JPY, CNY, and more into your chosen home currency, automatically amortizing annual and quarterly plans into one honest monthly burn rate.",
      },
      {
        q: "Do trial reminders still fire if my iPhone is offline?",
        a: "Yes. Alerts are scheduled directly with native iOS local notifications (1, 3, 7, or 14 days ahead), requiring no cloud push server and working reliably even in airplane mode.",
      },
      {
        q: "Where is my subscription list stored and can I export it?",
        a: "Everything lives locally on your iPhone via SwiftData ('Data Not Collected' on the App Store). Export a clean CSV spreadsheet anytime in one tap from Settings.",
      },
    ],
    footerCopy: "SubPulse · Indie Studio · Live on the App Store",
  },
};

export function SubPulseLanding() {
  const [lang, setLang] = useState<Lang>("zh");
  const [isDark, setIsDark] = useState<boolean>(false);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip">
        {/* Crisp Cobalt / Amber Ambient Daylight Wash (strictly z-0 behind content) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-indigo-400/14 blur-3xl dark:bg-indigo-600/16" />
          <div className="absolute -right-24 top-12 h-[28rem] w-[28rem] rounded-full bg-blue-400/12 blur-3xl dark:bg-blue-600/14" />
          <div className="absolute right-[18%] top-[24rem] h-56 w-56 rounded-full bg-orange-400/10 blur-3xl dark:bg-orange-500/8" />
        </div>

        {/* Apple-style Translucent Sticky Navigation */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
            <a
              href="#"
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Image
                src="/app-icon.png"
                alt="SubPulse App Icon"
                width={32}
                height={32}
                className="rounded-lg border border-border shadow-xs"
              />
              <span className="text-base font-bold tracking-[-0.02em] text-foreground">
                SubPulse
              </span>
            </a>

            <nav className="hidden items-center gap-7 text-xs font-medium text-muted-foreground md:flex">
              <a href="#radar" className="transition-colors hover:text-foreground">
                {t.navRadar}
              </a>
              <a href="#pricing" className="transition-colors hover:text-foreground">
                {t.navPricing}
              </a>
              <a href="#faq" className="transition-colors hover:text-foreground">
                {t.navFaq}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-full"
                onClick={() => {
                  const next = !isDark;
                  setIsDark(next);
                  trackEvent("theme_toggled", { theme: next ? "dark" : "light" });
                }}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? <Sun /> : <Moon />}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full font-mono text-xs"
                onClick={() => {
                  const nextLang = lang === "zh" ? "en" : "zh";
                  setLang(nextLang);
                  trackEvent("lang_switched", { lang: nextLang });
                }}
                aria-label="Switch language"
              >
                {lang === "zh" ? "EN" : "中文"}
              </Button>
              <Button
                size="sm"
                className="rounded-full font-semibold"
                onClick={() => trackEvent("cta_clicked", { target: "app_store", placement: "nav", lang })}
                render={<a href={APP_STORE_URL} target="_blank" rel="noreferrer" />}
              >
                {t.navDownload}
              </Button>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-18">
          {/* Hero Section */}
          <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div>
                <Badge
                  variant="outline"
                  className="rounded-full border-indigo-500/30 bg-indigo-500/8 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-400/12 dark:text-indigo-200"
                >
                  <span className="mr-1.5 inline-block size-2 rounded-full bg-emerald-500" />
                  {t.liveBadge}
                </Badge>
              </div>

              <h1 className="whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.35rem]">
                {t.heroTitle}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.heroLead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  size="lg"
                  className="h-11 rounded-full px-6 text-sm font-bold shadow-md shadow-indigo-500/20"
                  onClick={() => trackEvent("cta_clicked", { target: "app_store", placement: "hero", lang })}
                  render={<a href={APP_STORE_URL} target="_blank" rel="noreferrer" />}
                >
                  <Download data-icon="inline-start" />
                  {t.ctaPrimary}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full px-6 text-sm font-semibold"
                  render={<a href="#pricing" />}
                >
                  {t.ctaSecondary}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-indigo-500" />
                  {t.trust1}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-emerald-500" />
                  {t.trust2}
                </span>
                <span className="flex items-center gap-1.5">
                  <Coins className="size-3.5 text-orange-500" />
                  {t.trust3}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TrialRadarSimulator lang={lang} />
            </div>
          </section>

          {/* Apple Scroll-to-Zoom Trial Radar + Sticky Stacked Feature Cards */}
          <div id="radar" className="scroll-mt-20">
            <AppleSubScrollShowcase lang={lang} />
          </div>

          {/* Transparent Pricing Section */}
          <section id="pricing" className="mt-24 scroll-mt-24 border-t border-border pt-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
                {t.pricingEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
                {t.pricingTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.pricingSubtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {/* Free */}
              <Card className="flex flex-col justify-between border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-base">{t.freeTitle}</CardTitle>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-4xl font-extrabold text-foreground tabular-nums">
                      {t.freePrice}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.freeUnit}</span>
                  </div>
                  <CardDescription className="pt-2 text-xs leading-relaxed">
                    {t.freeDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2.5 text-xs text-foreground/85">
                  <Separator className="mb-1" />
                  {t.freeBullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                      <span>{b}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-10 w-full rounded-full font-semibold"
                    onClick={() => trackEvent("cta_clicked", { target: "app_store", placement: "pricing_free", lang })}
                    render={<a href={APP_STORE_URL} target="_blank" rel="noreferrer" />}
                  >
                    {t.freeCta}
                  </Button>
                </CardFooter>
              </Card>

              {/* Pro Monthly */}
              <Card className="flex flex-col justify-between border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-base">{t.proMonthTitle}</CardTitle>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-4xl font-extrabold text-foreground tabular-nums">
                      {t.proMonthPrice}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.proMonthUnit}</span>
                  </div>
                  <CardDescription className="pt-2 text-xs leading-relaxed">
                    {t.proMonthDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2.5 text-xs text-foreground/85">
                  <Separator className="mb-1" />
                  {t.proMonthBullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-indigo-500" />
                      <span>{b}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-10 w-full rounded-full font-semibold"
                    render={<a href={APP_STORE_URL} target="_blank" rel="noreferrer" />}
                  >
                    {t.proCta}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>

              {/* Pro Yearly (Highlighted) */}
              <Card className="flex flex-col justify-between border-indigo-500/40 bg-gradient-to-b from-indigo-50/90 to-white shadow-lg shadow-indigo-500/10 dark:from-[#121d3b] dark:to-[#0c1326]">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-base">{t.proYearTitle}</CardTitle>
                    <Badge className="border border-orange-500/35 bg-orange-500/12 text-orange-700 dark:border-orange-400/35 dark:bg-orange-400/15 dark:text-orange-200">
                      <Sparkles className="mr-1 size-3" />
                      {t.proYearBadge}
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-4xl font-extrabold text-foreground tabular-nums">
                      {t.proYearPrice}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.proYearUnit}</span>
                  </div>
                  <CardDescription className="pt-2 text-xs leading-relaxed">
                    {t.proYearDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2.5 text-xs text-foreground/85">
                  <Separator className="mb-1" />
                  {t.proYearBullets.map((b) => (
                    <div key={b} className="flex items-start gap-2">
                      <BellRing className="mt-0.5 size-3.5 shrink-0 text-orange-500" />
                      <span>{b}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    size="lg"
                    className="h-10 w-full rounded-full font-bold"
                    onClick={() => trackEvent("cta_clicked", { target: "app_store", placement: "pricing_yearly", lang })}
                    render={<a href={APP_STORE_URL} target="_blank" rel="noreferrer" />}
                  >
                    {t.proCta}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* Crisp Accordion FAQ */}
          <section id="faq" className="mt-24 scroll-mt-24 border-t border-border pt-14">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {t.faqTitle}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <Accordion className="w-full rounded-2xl border border-border bg-card px-5">
                  {t.faqs.map((item, idx) => (
                    <AccordionItem key={idx} value={`faq-${idx}`} className="border-border">
                      <AccordionTrigger className="py-4 text-sm font-semibold text-foreground hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
        </main>

        <footer className="relative z-10 border-t border-border py-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-muted-foreground sm:px-8">
            <span>{t.footerCopy}</span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="/guides/stop-forgotten-free-trials-ios"
                className="hover:text-foreground"
              >
                {lang === "zh" ? "防忘退订指南" : "Trial Guide"}
              </a>
              <a
                href="/compare/no-bank-linking-subscription-trackers"
                className="hover:text-foreground"
              >
                {lang === "zh" ? "竞品隐私对比" : "Compare"}
              </a>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="font-mono hover:text-foreground"
              >
                llms.txt
              </a>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="font-mono hover:text-foreground"
              >
                /api/health
              </a>
              <a
                href="https://github.com/Irvingwangjr/subpulse-web"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                GitHub
                <ExternalLink className="size-3" />
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                App Store
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
