import { describe, it, expect } from "vitest";
import { healthScore } from "@/lib/simulation";
const base = { temperature: 29, salinity: 18, moisture: 62, depth: 1.45 };
describe("Demonstration health score", () => {
  it("shows healthy baseline", () => expect(healthScore(base)).toBe(100));
  it("detects temperature above 34°C", () =>
    expect(healthScore({ ...base, temperature: 37 })).toBe(70));
  it("detects salinity above 35 ppt", () =>
    expect(healthScore({ ...base, salinity: 40 })).toBe(65));
  it("detects moisture below 35%", () => expect(healthScore({ ...base, moisture: 25 })).toBe(75));
  it("detects deep water preset", () => expect(healthScore({ ...base, depth: 2.5 })).toBe(80));
});
