import { describe, expect, it } from "vitest";
import { budgetStep, detailsStep, inquirySchema, serviceStep, timelineStep } from "@/lib/inquiry";

const validInquiry = {
  services: ["Web Design", "Web Development"],
  budget: [3000, 12000] as [number, number],
  timeline: "1–2 months",
  name: "Jane Doe",
  email: "jane@company.com",
  company: "Company Ltd.",
  message: "We need a new website for our growing company.",
};

describe("inquiry form validation", () => {
  it("requires at least one service", () => {
    expect(serviceStep.safeParse({ services: [] }).success).toBe(false);
    expect(serviceStep.safeParse({ services: ["SEO"] }).success).toBe(true);
  });

  it("accepts only available services without duplicates", () => {
    expect(serviceStep.safeParse({ services: ["Unavailable service"] }).success).toBe(false);
    expect(serviceStep.safeParse({ services: ["SEO", "SEO"] }).success).toBe(false);
  });

  it("rejects a budget range where max is not above min", () => {
    expect(budgetStep.safeParse({ budget: [5000, 5000] }).success).toBe(false);
    expect(budgetStep.safeParse({ budget: [3000, 12000] }).success).toBe(true);
  });

  it("keeps both budget values between $1,000 and $50,000", () => {
    expect(budgetStep.safeParse({ budget: [999, 12000] }).success).toBe(false);
    expect(budgetStep.safeParse({ budget: [3000, 50001] }).success).toBe(false);
    expect(budgetStep.safeParse({ budget: [1000, 50000] }).success).toBe(true);
  });

  it("requires an available timeline", () => {
    expect(timelineStep.safeParse({ timeline: "" }).success).toBe(false);
    expect(timelineStep.safeParse({ timeline: "Yesterday" }).success).toBe(false);
    expect(timelineStep.safeParse({ timeline: "1–2 months" }).success).toBe(true);
  });

  it("requires a valid email and a 20+ character message", () => {
    const base = { name: "Jane", email: "jane@co.com", message: "We need a new store for our brand." };
    expect(detailsStep.safeParse(base).success).toBe(true);
    expect(detailsStep.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(detailsStep.safeParse({ ...base, message: "too short" }).success).toBe(false);
  });

  it("validates the complete inquiry with the same schema used by the server", () => {
    expect(inquirySchema.safeParse(validInquiry).success).toBe(true);
    expect(inquirySchema.safeParse({ ...validInquiry, services: ["Unavailable service"] }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...validInquiry, budget: [500, 12000] }).success).toBe(false);
  });
});
