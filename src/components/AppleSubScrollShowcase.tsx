"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BellRing,
  CheckCircle2,
  Coins,
  FileSpreadsheet,
  Lock,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Lang = "zh" | "en";

const COPY = {
  zh: {
    stageEyebrow: "向下滚动 · 沉浸演示",
    stageTitle: "在扣费发生前 3 天，把「忘记退订」拦在门外。",
    stageSubtitle:
      "随滚动展开试用倒计时雷达——本地推送准时唤醒，不靠邮箱爬虫、不连银行卡，10 秒省回一整年年费。",
    step1: "01 免费试用倒计时",
    step2: "02 本地推送提前唤醒",
    step3: "03 零扣费安心退订",
    beforeTag: "⚠️ 2 天后自动扣费 · 免费试用即将转年付",
    beforeSub: "Design Suite Pro · Annual Plan",
    beforePrice: "$99.99",
    beforeMeta: "原本极易遗忘的自动续费",
    afterTag: "✓ 提前 3 天本地提醒已触发 · 已成功停扣",
    afterSub: "Design Suite Pro · Trial Cancelled",
    afterPrice: "$0.00",
    afterSaved: "成功保住 $99.99 / 年",
    afterPills: [
      "支持 1 / 3 / 7 / 14 天自定义提前提醒",
      "iOS 本地通知，离线也准时送达",
      "无需绑定信用卡或开放邮箱权限",
    ],
    stackEyebrow: "三层堆叠 · 极简克制",
    stackTitle: "把全球订阅管得明明白白，三张卡片就够了。",
    cards: [
      {
        index: "01",
        tag: "试用预警雷达",
        title: "再也不会因为忘记取消 7 天试用而被反薅年费",
        body: "录入任何免费试用或年付大额订阅时，直接选定 1 / 3 / 7 / 14 天前提醒。SubPulse 使用 iOS 原生本地通知引擎，即便在地铁或飞机离线状态下也准时弹出预警。",
        statLabel: "单次提醒平均省回",
        statValue: "$79 / yr",
        chips: ["自定义 1/3/7/14 天预警", "离线原生本地通知", "即将扣费时间轴"],
      },
      {
        index: "02",
        tag: "多币种统一账本",
        title: "美元、日元、欧元、人民币，自动折算成一个真实月支出",
        body: "ChatGPT 用美元、Netflix 用日元、云盘用人民币、工具按年付？SubPulse 自动按实时参考汇率将所有月付/年付订阅归一到你的本位币，Swift Charts 分类占比一目了然。",
        statLabel: "原生支持主流币种",
        statValue: "USD · CNY · JPY · EUR",
        chips: ["月付/年付自动摊平", "Swift Charts 分类图表", "一键切换本位币"],
      },
      {
        index: "03",
        tag: "零银行卡 · 零云端隐私",
        title: "绝不索取银行密码，你的消费清单只留在 iPhone 本机",
        body: "不同于要求绑定 Plaid 银行账户或扫描个人邮件的记账软件，SubPulse 100% 运行在本地 SwiftData 数据库，App Store 隐私标签为「不收集任何数据」，随时一键导出标准 CSV。",
        statLabel: "App Store 隐私标签",
        statValue: "0 数据收集",
        chips: ["Data Not Collected", "免注册零账号", "随时导出标准 CSV"],
      },
    ],
  },
  en: {
    stageEyebrow: "Scroll to Expand",
    stageTitle: "Catch silent trial renewals 3 days before they hit.",
    stageSubtitle:
      "Scrub through the trial radar—native local notifications wake you up in time, with zero bank linking and zero inbox scraping.",
    step1: "01 Trial Countdown",
    step2: "02 Local Alert Fires",
    step3: "03 $0 Charged",
    beforeTag: "⚠️ Auto-Renews in 2 Days · Free Trial Ending",
    beforeSub: "Design Suite Pro · Annual Plan",
    beforePrice: "$99.99",
    beforeMeta: "Silent charge waiting to hit your card",
    afterTag: "✓ 3-Day Local Alert Fired · Cancelled on Time",
    afterSub: "Design Suite Pro · Trial Cancelled",
    afterPrice: "$0.00",
    afterSaved: "$99.99 / yr saved",
    afterPills: [
      "Custom 1 / 3 / 7 / 14-day lead reminders",
      "Native iOS local notifications—works offline",
      "Zero bank credentials or email scraping",
    ],
    stackEyebrow: "Layered Craft",
    stackTitle: "Three stacked pillars for calm subscription clarity.",
    cards: [
      {
        index: "01",
        tag: "Trial Radar",
        title: "Never get blindsided by a forgotten 7-day trial again",
        body: "Set custom 1, 3, 7, or 14-day advance reminders for every free trial and annual plan. Powered by native iOS local notifications so alerts fire reliably even offline.",
        statLabel: "Average renewal caught",
        statValue: "$79 / yr",
        chips: ["1 / 3 / 7 / 14-day alerts", "Offline iOS notifications", "Upcoming timeline"],
      },
      {
        index: "02",
        tag: "Every Currency Unified",
        title: "USD, EUR, GBP, JPY & CNY normalized into one burn rate",
        body: "Mix monthly AI tools in USD, streaming in JPY, and annual software in EUR? SubPulse normalizes every cycle into your home currency with clean Swift Charts category breakdowns.",
        statLabel: "Multi-currency engine",
        statValue: "USD · EUR · GBP · JPY",
        chips: ["Auto monthly amortization", "Swift Charts breakdown", "1-tap base currency switch"],
      },
      {
        index: "03",
        tag: "Zero-Bank Privacy",
        title: "No bank logins, no account walls—100% on-device SwiftData",
        body: "SubPulse never asks for Plaid bank credentials or inbox access. Everything lives locally on your iPhone with an App Store 'Data Not Collected' label and instant CSV export.",
        statLabel: "App Store Privacy",
        statValue: "Data Not Collected",
        chips: ["Zero bank linking", "No sign-up required", "1-tap CSV export"],
      },
    ],
  },
};

export function AppleSubScrollShowcase({ lang }: { lang: Lang }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = COPY[lang];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          // Act I: Apple Sticky Scroll-to-Zoom Trial Radar Stage
          if (isDesktop) {
            const zoomTl = gsap.timeline({
              scrollTrigger: {
                trigger: ".sub-zoom-stage",
                start: "top 12%",
                end: "+=115%",
                pin: true,
                scrub: 0.7,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            zoomTl
              .fromTo(
                ".sub-zoom-frame",
                { scale: 0.87, y: 24 },
                { scale: 1.02, y: 0, ease: "power2.out", duration: 0.55 },
                0
              )
              .to(
                ".sub-zoom-heading",
                { opacity: 0.35, y: -18, ease: "none", duration: 0.45 },
                0
              )
              .to(
                ".sub-before-layer",
                { opacity: 0, y: -14, ease: "power2.inOut", duration: 0.32 },
                0.38
              )
              .fromTo(
                ".sub-after-layer",
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, ease: "power2.out", duration: 0.38 },
                0.46
              )
              .fromTo(
                ".sub-after-pill",
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, stagger: 0.08, ease: "power2.out", duration: 0.3 },
                0.62
              )
              .fromTo(
                ".sub-progress-fill",
                { scaleX: 0.12 },
                { scaleX: 1, ease: "none", duration: 1 },
                0
              );
          }

          // Act II: Apple Sticky Stacked Cards (overlap + receding scale/scrim)
          const stackCards = gsap.utils.toArray<HTMLElement>(".sub-stack-card");
          stackCards.forEach((card, index) => {
            if (index === stackCards.length - 1) return;
            const nextCard = stackCards[index + 1];
            const inner = card.querySelector<HTMLElement>(".sub-stack-inner");
            const scrim = card.querySelector<HTMLElement>(".sub-stack-scrim");
            if (!inner || !nextCard) return;

            gsap.to(inner, {
              scale: 0.935 - index * 0.015,
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 86%",
                end: "top 18%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            if (scrim) {
              gsap.to(scrim, {
                opacity: 0.16,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 86%",
                  end: "top 18%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [lang] }
  );

  return (
    <div ref={rootRef} className="mt-24">
      {/* ACT I: Apple Sticky Scroll-to-Zoom Stage */}
      <section className="sub-zoom-stage border-t border-border pt-14 pb-8">
        <div className="sub-zoom-heading mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-4 rounded-full border-indigo-500/30 bg-indigo-500/8 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/12 dark:text-indigo-300"
          >
            <Sparkles className="mr-1.5 size-3" />
            {t.stageEyebrow}
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
            {t.stageTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t.stageSubtitle}
          </p>
        </div>

        {/* Zooming Canvas Frame */}
        <div className="sub-zoom-frame relative mx-auto mt-8 max-w-5xl origin-center overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#091124] p-6 text-white shadow-[0_28px_80px_-24px_rgba(29,78,216,0.34)] dark:border-white/12 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/22 blur-3xl"
          />

          <div className="relative min-h-[280px] sm:min-h-[260px]">
            {/* Layer A: Silent Renewal Risk */}
            <div className="sub-before-layer relative md:absolute md:inset-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-200">
                  <Timer className="size-3.5" />
                  {t.beforeTag}
                </span>
                <span className="font-mono text-xs text-slate-400">T-48h · Auto-Renew ON</span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-6">
                  <div className="text-sm font-medium text-slate-300">{t.beforeSub}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-5xl font-extrabold tracking-tight text-orange-300 tabular-nums sm:text-6xl">
                      {t.beforePrice}
                    </span>
                    <span className="text-base text-slate-400">/ yr</span>
                  </div>
                  <p className="mt-3 text-xs text-slate-400">{t.beforeMeta}</p>
                </div>

                <div className="md:col-span-6">
                  <div className="rounded-2xl border border-orange-400/25 bg-orange-500/[0.06] p-5">
                    <div className="flex items-center justify-between text-xs text-orange-200">
                      <span className="font-semibold">Trial Window</span>
                      <span className="font-mono">Day 5 / 7</span>
                    </div>
                    <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                    </div>
                    <div className="mt-3 flex justify-between font-mono text-[11px] text-slate-400">
                      <span>Day 1</span>
                      <span className="text-orange-300">Alert Zone</span>
                      <span>Auto-Charge</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer B: Caught & Saved */}
            <div className="sub-after-layer mt-8 border-t border-white/10 pt-8 md:absolute md:inset-0 md:mt-0 md:border-0 md:pt-0 md:opacity-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="size-3.5" />
                  {t.afterTag}
                </span>
                <span className="font-mono text-xs text-emerald-300">{t.afterSaved}</span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <div className="text-sm font-medium text-indigo-200">{t.afterSub}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="bg-gradient-to-r from-white via-indigo-100 to-emerald-200 bg-clip-text font-mono text-5xl font-extrabold tracking-tight text-transparent tabular-nums sm:text-6xl">
                      {t.afterPrice}
                    </span>
                    <span className="text-base text-emerald-300">charged</span>
                  </div>
                </div>

                <div className="md:col-span-7">
                  {/* iOS-style local notification banner mockup */}
                  <div className="rounded-2xl border border-indigo-400/30 bg-white/[0.06] p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between text-[11px] text-indigo-200">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <BellRing className="size-3.5 text-orange-400" />
                        SubPulse · Local Alert
                      </span>
                      <span className="font-mono opacity-75">3 days early</span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-white">
                      {lang === "zh"
                        ? "Design Suite Pro 试用将在 3 天后转为 $99.99/年"
                        : "Design Suite Pro trial converts to $99.99/yr in 3 days"}
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      {lang === "zh"
                        ? "点此查看退订清单，一键标记已取消"
                        : "Review before renewal and mark cancelled in one tap."}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {t.afterPills.map((pill) => (
                  <span
                    key={pill}
                    className="sub-after-pill inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    <ShieldCheck className="size-3.5 text-emerald-400" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Scrubbed Progress Rail */}
          <div className="mt-7 hidden border-t border-white/10 pt-4 md:block">
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-slate-400">
              <span>{t.step1}</span>
              <span>{t.step2}</span>
              <span className="text-emerald-300">{t.step3}</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="sub-progress-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-orange-400 via-indigo-400 to-emerald-400" />
            </div>
          </div>
        </div>
      </section>

      {/* ACT II: Apple Sticky Stacked Feature Cards */}
      <section className="mt-20 border-t border-border pt-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
            {t.stackEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
            {t.stackTitle}
          </h2>
        </div>

        <div className="relative mt-10 flex flex-col gap-8 pb-6">
          {t.cards.map((card, idx) => {
            const topOffset =
              idx === 0
                ? "md:top-[84px]"
                : idx === 1
                ? "md:top-[106px]"
                : "md:top-[128px]";

            const surfaceStyle =
              idx === 0
                ? "border-indigo-900/70 bg-gradient-to-br from-[#0b132b] via-[#131f47] to-[#0a1024] text-white shadow-[0_24px_64px_-24px_rgba(15,23,42,0.48)]"
                : idx === 1
                ? "border-indigo-200/90 bg-gradient-to-br from-[#ffffff] via-[#f5f7ff] to-[#ebf0ff] text-slate-900 shadow-[0_24px_64px_-24px_rgba(29,78,216,0.2)] dark:border-indigo-500/25 dark:from-[#0f1730] dark:via-[#141e3d] dark:to-[#0c1328] dark:text-white"
                : "border-emerald-200/90 bg-gradient-to-br from-[#ffffff] via-[#f2fdf8] to-[#eef4ff] text-slate-900 shadow-[0_24px_64px_-24px_rgba(16,185,129,0.2)] dark:border-emerald-500/25 dark:from-[#0a1d24] dark:via-[#0d222e] dark:to-[#0a1526] dark:text-white";

            const mutedColor = idx === 0 ? "text-slate-300" : "text-slate-600 dark:text-slate-300";

            const chipStyle =
              idx === 0
                ? "border-white/15 bg-white/8 text-orange-200"
                : idx === 1
                ? "border-indigo-500/25 bg-indigo-500/10 text-indigo-800 dark:text-indigo-200"
                : "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200";

            const Icon = idx === 0 ? BellRing : idx === 1 ? Coins : Lock;

            return (
              <div
                key={card.index}
                className={`sub-stack-card md:sticky ${topOffset}`}
                style={{ zIndex: 10 + idx }}
              >
                <div
                  className={`sub-stack-inner relative origin-top overflow-hidden rounded-[28px] border p-7 sm:p-10 ${surfaceStyle}`}
                >
                  <div
                    aria-hidden="true"
                    className="sub-stack-scrim pointer-events-none absolute inset-0 bg-slate-950 opacity-0"
                  />

                  <div className="relative z-10 grid gap-8 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-widest opacity-60">
                          {card.index}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${chipStyle}`}>
                          <Icon className="size-3.5" />
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
                        {card.title}
                      </h3>
                      <p className={`mt-3 text-sm leading-relaxed sm:text-base ${mutedColor}`}>
                        {card.body}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {card.chips.map((chip) => (
                          <span
                            key={chip}
                            className={`rounded-full border px-3 py-1 text-xs font-medium ${chipStyle}`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <div
                        className={`rounded-2xl border p-6 ${
                          idx === 0
                            ? "border-white/12 bg-white/[0.05]"
                            : "border-slate-900/10 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]"
                        }`}
                      >
                        <div className={`text-xs font-medium ${mutedColor}`}>
                          {card.statLabel}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">
                          {card.statValue}
                        </div>

                        {idx === 0 && (
                          <div className="mt-5 space-y-2 text-xs">
                            <div className="flex items-center justify-between rounded-lg border border-orange-400/30 bg-orange-500/15 px-3 py-2 text-orange-200">
                              <span>ChatGPT Plus Trial</span>
                              <span className="font-mono font-bold">2d left</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-300">
                              <span>iCloud+ 200GB</span>
                              <span className="font-mono">9d left</span>
                            </div>
                          </div>
                        )}

                        {idx === 1 && (
                          <div className="mt-5 grid grid-cols-2 gap-2 font-mono text-xs">
                            <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/8 px-3 py-2">
                              <div className="text-[10px] opacity-65">
                                {lang === "zh" ? "USD → CNY" : "EUR → USD"}
                              </div>
                              <div className="font-bold">
                                {lang === "zh" ? "$20 → ¥144.8" : "€9.99 → $10.86"}
                              </div>
                            </div>
                            <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/8 px-3 py-2">
                              <div className="text-[10px] opacity-65">
                                {lang === "zh" ? "JPY → CNY" : "JPY → USD"}
                              </div>
                              <div className="font-bold">
                                {lang === "zh" ? "¥1,590 → ¥75.7" : "¥1,590 → $10.46"}
                              </div>
                            </div>
                          </div>
                        )}

                        {idx === 2 && (
                          <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-3 text-xs">
                            <span className="inline-flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-200">
                              <FileSpreadsheet className="size-4" />
                              subpulse_export.csv
                            </span>
                            <span className="font-mono text-[11px] opacity-75">LOCAL</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
