import { z } from "zod";
import { BUDGET_MAX, BUDGET_MIN, SERVICES, TIMELINES } from "./site-data";

const serviceNames = new Set(SERVICES.map((service) => service.title));
const timelineOptions = new Set<string>(TIMELINES);
const budgetValue = z.number().int().min(BUDGET_MIN).max(BUDGET_MAX);

export const serviceStep = z.object({
  services: z
    .array(z.string().trim().min(1).max(80))
    .min(1, "Pick at least one service")
    .max(SERVICES.length, "Choose only the services you need")
    .refine(
      (services) => new Set(services).size === services.length && services.every((service) => serviceNames.has(service)),
      "Choose from the available services",
    ),
});

export const budgetStep = z.object({
  budget: z
    .tuple([budgetValue, budgetValue])
    .refine(([lo, hi]) => hi > lo, "Maximum must be higher than minimum"),
});

export const timelineStep = z.object({
  timeline: z
    .string()
    .trim()
    .min(1, "Choose a timeline")
    .max(40)
    .refine((timeline) => timelineOptions.has(timeline), "Choose from the available timelines"),
});

export const detailsStep = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  company: z.string().trim().max(100).optional(),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(2000),
});

export const inquirySchema = serviceStep.merge(budgetStep).merge(timelineStep).merge(detailsStep);

export const STEP_SCHEMAS = [serviceStep, budgetStep, timelineStep, detailsStep] as const;

export type Inquiry = {
  services: string[];
  budget: [number, number];
  timeline: string;
  name: string;
  email: string;
  company: string;
  message: string;
};

export const formatMoney = (n: number) => (n >= BUDGET_MAX ? `$${(n / 1000).toFixed(0)}k+` : `$${n.toLocaleString("en-US")}`);
