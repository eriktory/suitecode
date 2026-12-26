import { describe, expect, it } from "vitest";
import { bundleTotalCents, monthlyPlanCents } from "@/lib/portal-pricing";

describe("Original portal price rules", () => {
  it("applies the original 15 percent annual discount to the base and additional users", () => {
    expect(
      monthlyPlanCents(
        { basePrice: 190, extraPrice: 29, includedUsers: 5, users: 5 },
        0.15,
      ),
    ).toBe(16150);
    expect(
      monthlyPlanCents(
        { basePrice: 190, extraPrice: 29, includedUsers: 5, users: 6 },
        0.15,
      ),
    ).toBe(18615);
  });
  it("applies the original 7 percent semiannual discount", () => {
    expect(
      monthlyPlanCents(
        { basePrice: 95, extraPrice: 15, includedUsers: 3, users: 3 },
        0.07,
      ),
    ).toBe(8835);
  });
  it("discounts the cheaper platform by 5 percent only when two published plans are combined", () => {
    expect(bundleTotalCents([16150, 8075], true)).toBe(23821);
    expect(bundleTotalCents([16150], true)).toBe(16150);
    expect(bundleTotalCents([16150, 8075], false)).toBe(24225);
  });
});
