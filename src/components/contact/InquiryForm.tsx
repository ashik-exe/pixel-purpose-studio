import { useState, type CSSProperties } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { BUDGET_MAX, BUDGET_MIN, SERVICES, TIMELINES } from "@/lib/site-data";
import { STEP_SCHEMAS, formatMoney, type Inquiry } from "@/lib/inquiry";
import { submitInquiry } from "@/lib/inquiry.functions";

const STEPS = ["Service", "Budget", "Timeline", "Details"];

const EMPTY: Inquiry = {
  services: [],
  budget: [3000, 12000],
  timeline: "",
  name: "",
  email: "",
  company: "",
  message: "",
};

export function InquiryForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Inquiry>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const sendInquiry = useServerFn(submitInquiry);

  const set = <K extends keyof Inquiry>(k: K, v: Inquiry[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => {
      const { [k]: _omit, ...rest } = e;
      return rest;
    });
  };

  const validate = () => {
    const schema = STEP_SCHEMAS[step];
    if (!schema) return true;
    const res = schema.safeParse(data);
    if (res.success) {
      setErrors({});
      return true;
    }
    const next: Record<string, string> = {};
    for (const issue of res.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!next[key]) next[key] = issue.message;
    }
    setErrors(next);
    return false;
  };

  const next = async () => {
    if (!validate()) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }

    setPending(true);
    setSubmitError("");
    try {
      await sendInquiry({ data });
      setDone(true);
    } catch (error) {
      setSubmitError(error instanceof Error && error.message ? error.message : "We couldn't send your inquiry. Please try again.");
    } finally {
      setPending(false);
    }
  };

  if (done) return <Success name={data.name.split(" ")[0] ?? ""} onReset={() => { setData(EMPTY); setStep(0); setErrors({}); setSubmitError(""); setDone(false); }} />;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void next();
      }}
      className="rounded-3xl border border-border bg-surface p-6 md:p-10"
      noValidate
    >
      {/* progress */}
      <div className="mb-10">
        <div className="mb-3 flex justify-between">
          {STEPS.map((s, i) => (
            <span key={s} className={`font-mono text-[11px] uppercase tracking-widest transition-colors ${i <= step ? "text-primary" : "text-muted-foreground"}`}>
              <span className="hidden sm:inline">0{i + 1} · </span>{s}
            </span>
          ))}
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-primary transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <div key={step} className="animate-in fade-in slide-in-from-right-6 duration-500">
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold tracking-tight md:text-3xl">What can we help with?</legend>
            <p className="mt-2 text-muted-foreground">Select all that apply.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SERVICES.map((s) => {
                const on = data.services.includes(s.title);
                return (
                  <Button
                    key={s.id}
                    type="button"
                    variant="chip"
                    size="pill"
                    data-active={on}
                    aria-pressed={on}
                    onClick={() => set("services", on ? data.services.filter((x) => x !== s.title) : [...data.services, s.title])}
                  >
                    {on && <Check />} {s.title}
                  </Button>
                );
              })}
            </div>
            <FieldError msg={errors["services"]} />
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold tracking-tight md:text-3xl">What's your budget range?</legend>
            <p className="mt-2 text-muted-foreground">A rough range helps us suggest the right scope.</p>
            <p className="mt-8 font-display text-4xl font-bold tracking-tight text-primary md:text-6xl">
              {formatMoney(data.budget[0])} – {formatMoney(data.budget[1])}
            </p>
            <Slider
              className="mt-8"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step={500}
              minStepsBetweenThumbs={2}
              value={data.budget}
              onValueChange={(v) => set("budget", [v[0] ?? BUDGET_MIN, v[1] ?? BUDGET_MAX])}
              aria-label="Budget range"
            />
            <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
              <span>{formatMoney(BUDGET_MIN)}</span>
              <span>{formatMoney(BUDGET_MAX)}</span>
            </div>
            <FieldError msg={errors["budget"]} />
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="font-display text-2xl font-semibold tracking-tight md:text-3xl">When do you need it?</legend>
            <p className="mt-2 text-muted-foreground">We'll plan our team around your launch date.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {TIMELINES.map((t) => {
                const on = data.timeline === t;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => set("timeline", t)}
                    className={`flex items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${on ? "border-primary bg-primary/10 text-foreground" : "border-border hover:border-border-strong"}`}
                  >
                    <span className="font-medium">{t}</span>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${on ? "border-primary bg-primary" : "border-border-strong"}`}>
                      {on && <Check className="h-3 w-3 text-primary-foreground" />}
                    </span>
                  </button>
                );
              })}
            </div>
            <FieldError msg={errors["timeline"]} />
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="space-y-5">
            <legend className="mb-6 font-display text-2xl font-semibold tracking-tight md:text-3xl">Tell us about the project</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name *" error={errors["name"]}>
                <input value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors["name"]} autoComplete="name" className={inputCls} placeholder="Jane Doe" />
              </Field>
              <Field label="Email *" error={errors["email"]}>
                <input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors["email"]} autoComplete="email" className={inputCls} placeholder="jane@company.com" />
              </Field>
            </div>
            <Field label="Company" error={errors["company"]}>
              <input value={data.company} onChange={(e) => set("company", e.target.value)} aria-invalid={!!errors["company"]} autoComplete="organization" className={inputCls} placeholder="Company Ltd. (optional)" />
            </Field>
            <Field label="Project details *" error={errors["message"]}>
              <textarea value={data.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors["message"]} rows={5} className={`${inputCls} resize-none`} placeholder="Goals, pages you need, websites you love, anything else…" />
            </Field>
          </fieldset>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
        {step > 0 ? (
          <Button type="button" variant="ghost" onClick={() => { setErrors({}); setStep(step - 1); }} className="rounded-full">
            <ArrowLeft /> Back
          </Button>
        ) : (
          <span className="font-mono text-xs text-muted-foreground">Takes ~1 minute</span>
        )}
        <div className="flex flex-col items-end gap-3">
          {submitError && <p role="alert" className="max-w-sm text-right text-sm text-destructive">{submitError}</p>}
          <Button type="submit" variant="hero" size="xl" disabled={pending}>
            {pending ? "Sending…" : step === STEPS.length - 1 ? "Send inquiry" : "Continue"}
            {pending ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
          </Button>
        </div>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary aria-[invalid=true]:border-destructive";

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
      <FieldError msg={error} />
    </label>
  );
}

function FieldError({ msg }: { msg?: string | undefined }) {
  if (!msg) return null;
  return (
    <span role="alert" className="mt-2 block text-sm text-destructive animate-in fade-in slide-in-from-top-1">
      {msg}
    </span>
  );
}

function Success({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center rounded-3xl border border-primary/40 bg-surface p-10 text-center">
      <div className="relative">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full bg-primary"
            style={{ "--r": `${i * 30}deg`, animation: "burst 900ms cubic-bezier(0.16,1,0.3,1) 350ms both" } as CSSProperties}
          />
        ))}
        <svg viewBox="0 0 100 100" className="h-28 w-28" style={{ animation: "pop 600ms cubic-bezier(0.16,1,0.3,1) both" }}>
          <circle cx="50" cy="50" r="46" className="fill-primary" />
          <path
            d="M30 52 L44 66 L71 37"
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-primary-foreground"
            style={{ strokeDasharray: 70, strokeDashoffset: 70, animation: "draw 500ms ease-out 450ms forwards" }}
          />
        </svg>
      </div>
      <h3 className="mt-8 font-display text-4xl font-bold tracking-tight md:text-5xl">Thanks{name ? `, ${name}` : ""}!</h3>
      <p className="mt-3 max-w-sm text-muted-foreground">Your inquiry has been saved. We'll review your project and get in touch with next steps.</p>
      <Button variant="line" size="pill" className="mt-8" onClick={onReset}>
        Send another inquiry
      </Button>
    </div>
  );
}
