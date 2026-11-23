import { z } from "zod";
import { BUDGET_MAX, BUDGET_MIN } from "./site-data";

export const serviceStep = z.object({
  services: z.array(z.string()).min(1, "Pick at least one service"),
});

export const budgetStep = z.object({
  budget: z
    .tuple([z.number().min(BUDGET_MIN), z.number().max(BUDGET_MAX)])
    .refine(([lo, hi]) => hi > lo, "Maximum must be higher than minimum"),
});

export const timelineStep = z.object({
  timeline: z.string().min(1, "Choose a timeline"),
});

export const detailsStep = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  company: z.string().trim().max(100).optional(),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(2000),
});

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
