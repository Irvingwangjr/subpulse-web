import test from "node:test";
import assert from "node:assert/strict";

// Mirror core normalization math for Node native test runner
const RATES = { USD: 1, CNY: 7.24, EUR: 0.92, GBP: 0.79, JPY: 152 };

function toMonthlyUsd(price, currency, cycle) {
  const usd = price / RATES[currency];
  return cycle === "yearly" ? usd / 12 : usd;
}

test("Multi-currency monthly amortization matches SubPulse formulas", () => {
  assert.equal(toMonthlyUsd(20, "USD", "monthly"), 20);
  assert.ok(Math.abs(toMonthlyUsd(120, "USD", "yearly") - 10) < 1e-9);
  assert.ok(Math.abs(toMonthlyUsd(1520, "JPY", "monthly") - 10) < 1e-9);
  assert.ok(Math.abs(toMonthlyUsd(72.4, "CNY", "monthly") - 10) < 1e-9);
});
