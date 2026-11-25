CREATE TABLE public.contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  services text[] NOT NULL,
  budget_min integer NOT NULL,
  budget_max integer NOT NULL,
  timeline text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  company text,
  message text NOT NULL,
  CONSTRAINT contact_inquiries_services_not_empty CHECK (array_length(services, 1) >= 1),
  CONSTRAINT contact_inquiries_budget_range CHECK (budget_min >= 1000 AND budget_max <= 50000 AND budget_max > budget_min),
  CONSTRAINT contact_inquiries_name_length CHECK (char_length(name) BETWEEN 2 AND 80),
  CONSTRAINT contact_inquiries_email_length CHECK (char_length(email) BETWEEN 3 AND 160),
  CONSTRAINT contact_inquiries_company_length CHECK (company IS NULL OR char_length(company) <= 100),
  CONSTRAINT contact_inquiries_message_length CHECK (char_length(message) BETWEEN 20 AND 2000)
);

GRANT ALL ON public.contact_inquiries TO service_role;

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;