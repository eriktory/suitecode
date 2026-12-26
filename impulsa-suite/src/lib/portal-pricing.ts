export type PricedPlan = {
  basePrice: number;
  extraPrice: number;
  includedUsers: number;
  users: number;
};

// Mirrors the original portal: round each discounted price to cents before adding users.
export function monthlyPlanCents(plan: PricedPlan, discount: number): number {
  const base = Math.round(plan.basePrice * (1 - discount) * 100);
  const extra = Math.round(plan.extraPrice * (1 - discount) * 100);
  return base + Math.max(0, plan.users - plan.includedUsers) * extra;
}

export function bundleTotalCents(prices: number[], applies: boolean): number {
  const total = prices.reduce((sum, price) => sum + price, 0);
  return applies && prices.length === 2
    ? total - Math.round(Math.min(...prices) * 0.05)
    : total;
}
