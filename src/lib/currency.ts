export type CurrencyCode = "USD" | "CNY" | "EUR" | "GBP" | "JPY";

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; rateFromUsd: number; decimals: number; labelZh: string; labelEn: string }
> = {
  USD: { symbol: "$", rateFromUsd: 1, decimals: 2, labelZh: "美元 USD", labelEn: "USD $" },
  CNY: { symbol: "¥", rateFromUsd: 7.24, decimals: 2, labelZh: "人民币 CNY", labelEn: "CNY ¥" },
  EUR: { symbol: "€", rateFromUsd: 0.92, decimals: 2, labelZh: "欧元 EUR", labelEn: "EUR €" },
  GBP: { symbol: "£", rateFromUsd: 0.79, decimals: 2, labelZh: "英镑 GBP", labelEn: "GBP £" },
  JPY: { symbol: "¥", rateFromUsd: 152, decimals: 0, labelZh: "日元 JPY", labelEn: "JPY ¥" },
};

export interface SubscriptionItem {
  id: string;
  name: string;
  category: "AI" | "Cloud" | "Media" | "Tools";
  price: number;
  currency: CurrencyCode;
  cycle: "monthly" | "yearly";
  daysLeft: number;
  isTrial?: boolean;
  active: boolean;
}

export function toMonthlyUsd(item: Pick<SubscriptionItem, "price" | "currency" | "cycle">): number {
  const rate = CURRENCY_META[item.currency].rateFromUsd;
  const usd = item.price / rate;
  return item.cycle === "yearly" ? usd / 12 : usd;
}

export function convertFromUsd(usdAmount: number, target: CurrencyCode): number {
  return usdAmount * CURRENCY_META[target].rateFromUsd;
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency];
  return `${meta.symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  })}`;
}

export function computePortfolioSummary(items: SubscriptionItem[], baseCurrency: CurrencyCode) {
  const activeItems = items.filter((i) => i.active);
  const monthlyUsd = activeItems.reduce((sum, item) => sum + toMonthlyUsd(item), 0);
  const monthlyBase = convertFromUsd(monthlyUsd, baseCurrency);
  const yearlyBase = monthlyBase * 12;
  const urgentTrials = activeItems.filter((i) => i.isTrial && i.daysLeft <= 7).length;
  return {
    activeCount: activeItems.length,
    monthlyBase,
    yearlyBase,
    urgentTrials,
  };
}
