import { describe, expect, it } from "vitest";
import { budgetStep, detailsStep, serviceStep, timelineStep } from "@/lib/inquiry";

describe("inquiry form validation", () => {
  it("requires at least one service", () => {
    expect(serviceStep.safeParse({ services: [] }).success).toBe(false);
    expect(serviceStep.safeParse({ services: ["SEO"] }).success).toBe(true);
  });

  it("rejects a budget range where max is not above min", () => {
    expect(budgetStep.safeParse({ budget: [5000, 5000] }).success).toBe(false);
    expect(budgetStep.safeParse({ budget: [3000, 12000] }).success).toBe(true);
  });

  it("requires a timeline", () => {
    expect(timelineStep.safeParse({ timeline: "" }).success).toBe(false);
  });

  it("requires a valid email and a 20+ character message", () => {
    const base = { name: "Jane", email: "jane@co.com", message: "We need a new store for our brand." };
    expect(detailsStep.safeParse(base).success).toBe(true);
    expect(detailsStep.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(detailsStep.safeParse({ ...base, message: "too short" }).success).toBe(false);
  });
});
