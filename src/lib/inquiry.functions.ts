import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inquiry, error } = await supabaseAdmin
      .from("contact_inquiries")
      .insert({
        services: data.services,
        budget_min: data.budget[0],
        budget_max: data.budget[1],
        timeline: data.timeline,
        name: data.name,
        email: data.email,
        company: data.company || null,
        message: data.message,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Could not store contact inquiry:", error.message);
      throw new Error("We couldn't send your inquiry right now. Please try again or email us directly.");
    }

    return { id: inquiry.id };
  });
