import { describe, expect, it } from "vitest";
import { FOUNDERS, NAV } from "@/lib/site-data";

describe("Site structure", () => {
  it("has exactly the five navigation links Home, Services, Work, About, Contact", () => {
    expect(NAV.map((n) => n.label)).toEqual(["Home", "Services", "Work", "About", "Contact"]);
  });

  it("introduces exactly two co-founders", () => {
    expect(FOUNDERS).toHaveLength(2);
    expect(FOUNDERS.every((f) => f.role === "Co-Founder")).toBe(true);
  });
});
