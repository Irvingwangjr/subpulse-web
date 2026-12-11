"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BellRing, Check, RotateCcw, Sparkles, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  CURRENCY_META,
  type CurrencyCode,
  type SubscriptionItem,
  computePortfolioSummary,
  convertFromUsd,
  formatMoney,
  toMonthlyUsd,
} from "@/lib/currency";

type Lang = "zh" | "en";

const INITIAL_SUBS: SubscriptionItem[] = [
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    category: "AI",
    price: 20,
    currency: "USD",
    cycle: "monthly",
    daysLeft: 2,
    isTrial: true,
    active: true,
  },
  {
    id: "icloud",
    name: "iCloud+ 200GB",
    category: "Cloud",
    price: 21,
    currency: "CNY",
    cycle: "monthly",
    daysLeft: 9,
    active: true,
  },
  {
    id: "netflix",
    name: "Netflix Standard",
    category: "Media",
    price: 1590,
    currency: "JPY",
    cycle: "monthly",
    daysLeft: 14,
    active: true,
  },
  {
    id: "figma",
    name: "Adobe CC / Tools",
    category: "Tools",
    price: 119.88,
    currency: "EUR",
    cycle: "yearly",
    daysLeft: 4,
    isTrial: true,
    active: true,
  },
];

const CURRENCIES: CurrencyCode[] = ["USD", "CNY", "EUR", "JPY", "GBP"];

export function TrialRadarSimulator({ lang }: { lang: Lang }) {
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>(lang === "en" ? "USD" : "CNY");
  const [items, setItems] = useState<SubscriptionItem[]>(INITIAL_SUBS);

  useEffect(() => {
    setBaseCurrency(lang === "en" ? "USD" : "CNY");
  }, [lang]);

  const summary = useMemo(
    () => computePortfolioSummary(items, baseCurrency),
    [items, baseCurrency]
  );

  const baselineSummary = useMemo(
    () => computePortfolioSummary(INITIAL_SUBS, baseCurrency),
    [baseCurrency]
  );

  const savedYearly = Math.max(0, baselineSummary.yearlyBase - summary.yearlyBase);

  const toggleItem = (id: string) => {
    trackEvent("simulator_interacted", { action: "toggle_sub", item_id: id, currency: baseCurrency });
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item))
    );
  };

  const resetAll = () => {
    trackEvent("simulator_interacted", { action: "reset", currency: baseCurrency });
    setItems(INITIAL_SUBS);
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#0a1224] text-white shadow-[0_30px_80px_-24px_rgba(29,78,216,0.34)] dark:border-white/12">
      {/* Top cobalt/amber ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-0 h-44 w-44 rounded-full bg-orange-500/12 blur-3xl"
      />

      {/* Card Header */}
      <div className="relative z-10 p-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-200">
            <span className="size-2 rounded-full bg-orange-400 shadow-[0_0_10px_#fb923c]" />
            <span>{lang === "zh" ? "月度订阅雷达 · 多币种实时换算" : "Monthly Burn Radar · Live FX"}</span>
          </div>

          {/* Base currency switcher */}
          <div className="flex items-center gap-1 rounded-full border border-white/12 bg-white/5 p-0.5">
            {CURRENCIES.map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => {
                  setBaseCurrency(cur);
                  trackEvent("simulator_interacted", { action: "switch_currency", currency: cur });
                }}
                className={`relative rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                  baseCurrency === cur
                    ? "bg-indigo-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        {/* Big Normalized Monthly Total */}
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">
              {lang === "zh" ? "折合每月总支出" : "Normalized Monthly Burn"}
            </div>
            <motion.div
              key={`${baseCurrency}-${summary.monthlyBase.toFixed(2)}`}
              initial={{ opacity: 0.55, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.32 }}
              className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-[2.75rem]"
            >
              {formatMoney(summary.monthlyBase, baseCurrency)}
              <span className="ml-1.5 text-sm font-medium text-slate-400">
                {lang === "zh" ? "/ 月" : "/ mo"}
              </span>
            </motion.div>
          </div>

          <div className="text-right">
            <div className="text-[11px] text-slate-400">
              {lang === "zh" ? "全年预估" : "Annualized"}
            </div>
            <div className="font-mono text-sm font-bold text-indigo-300 tabular-nums">
              {formatMoney(summary.yearlyBase, baseCurrency)}
            </div>
          </div>
        </div>

        {/* Status pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
              summary.urgentTrials > 0
                ? "border-orange-400/40 bg-orange-500/15 text-orange-200"
                : "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
            }`}
          >
            <BellRing className="size-3" />
            {summary.urgentTrials > 0
              ? lang === "zh"
                ? `${summary.urgentTrials} 个试用即将到期`
                : `${summary.urgentTrials} trials expiring soon`
              : lang === "zh"
              ? "全部试用风险已清零"
              : "Zero trial traps left"}
          </span>

          <AnimatePresence>
            {savedYearly > 0.01 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300"
              >
                <Sparkles className="size-3" />
                {lang === "zh"
                  ? `已省 ${formatMoney(savedYearly, baseCurrency)}/年`
                  : `Saved ${formatMoney(savedYearly, baseCurrency)}/yr`}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Subscription Rows */}
        <div className="mt-5 space-y-2">
          {items.map((item) => {
            const monthlyInBase = convertFromUsd(toMonthlyUsd(item), baseCurrency);
            const rawLabel = `${CURRENCY_META[item.currency].symbol}${item.price}${
              item.cycle === "yearly" ? "/yr" : "/mo"
            }`;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`group flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.99] ${
                  item.active
                    ? "border-white/10 bg-white/[0.045] hover:border-indigo-400/40 hover:bg-white/[0.07]"
                    : "border-white/5 bg-white/[0.015] opacity-50 hover:opacity-75"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${
                      item.active
                        ? item.isTrial
                          ? "border-orange-400/50 bg-orange-500/20 text-orange-300"
                          : "border-indigo-400/40 bg-indigo-500/20 text-indigo-200"
                        : "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {item.active ? <X className="size-3" /> : <Check className="size-3" />}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`truncate text-sm font-semibold ${
                          item.active ? "text-white" : "line-through text-slate-400"
                        }`}
                      >
                        {item.name}
                      </span>
                      {item.isTrial && item.active && (
                        <span className="shrink-0 rounded-md bg-orange-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-orange-300">
                          {lang === "zh" ? `${item.daysLeft}天后扣费` : `${item.daysLeft}d left`}
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[11px] text-slate-400">
                      {rawLabel} · {item.currency}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-mono text-sm font-bold text-white tabular-nums">
                    {formatMoney(monthlyInBase, baseCurrency)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {item.active
                      ? lang === "zh"
                        ? "点此模拟退订"
                        : "Tap to cancel"
                      : lang === "zh"
                      ? "已停扣 · 恢复"
                      : "Stopped · Undo"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless OLED Dark Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 bg-[#0d162c] px-6 py-3.5 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-indigo-400" />
          {lang === "zh"
            ? "点击任意项目退订，或切换上方本位币体验换算"
            : "Tap any row to cancel or switch currency above"}
        </span>
        {savedYearly > 0.01 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 font-medium text-indigo-300 hover:text-white"
          >
            <RotateCcw className="size-3" />
            {lang === "zh" ? "重置" : "Reset"}
          </button>
        )}
      </div>
    </div>
  );
}
