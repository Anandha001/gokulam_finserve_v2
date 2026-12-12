"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CalendarCheck2, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { BTN_GOLD, CONTAINER, SectionTitle } from "@/components/ui";
import { SITE } from "@/data/site";
import { SERVICES, type ServiceId } from "@/data/services";

type FieldKey = "name" | "phone" | "email" | "consent";
type Errors = Partial<Record<FieldKey, string>>;

const FIELD_ORDER: FieldKey[] = ["name", "phone", "email", "consent"];

/** Short label for a service pill, for example "SIF – Specialized Investment Fund" becomes "SIF". */
function shortName(name: string): string {
  return name.split(/\s[–-]\s/)[0];
}

/** Accepts 10-digit Indian mobile numbers starting 6 to 9, with an optional +91 or 91 prefix. */
function normalizePhone(raw: string): string {
  const digits = raw.replace(/[\s-]/g, "");
  if (digits.startsWith("+91")) return digits.slice(3);
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  return digits;
}

function validate(values: { name: string; phone: string; email: string; consent: boolean }): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email in the format name@example.com.";
  }
  if (!values.consent) errors.consent = "Please tick the box so we can contact you about your enquiry.";
  return errors;
}

/** Consultation booking (id "contact"). Pre-fills from the drawer and Wealth Lab, validates, then simulates a submit. */
export function ContactSection() {
  const { contactPrefill } = useApp();

  const [appliedPrefill, setAppliedPrefill] = useState<number | null>(null);
  const [selected, setSelected] = useState<ServiceId[]>([]);
  const [amountNote, setAmountNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);

  // A new prefill from the drawer or the Wealth Lab replaces the selection and note once.
  if (contactPrefill && contactPrefill.id !== appliedPrefill) {
    const { id, services, amountNote: note } = contactPrefill;
    setAppliedPrefill(id);
    setSelected(services);
    setAmountNote(note ?? "");
  }

  function toggleService(id: ServiceId) {
    setSelected((current) => (current.includes(id) ? current.filter((s) => s !== id) : [...current, id]));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate({ name, phone, email, consent });
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitting(true);
    // TODO: Replace this simulated delay with a real POST to the enquiry endpoint (CRM, email or form service).
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(name.trim().split(/\s+/)[0]);
    }, 900);
  }

  const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappGreeting)}`;

  return (
    <section id="contact" aria-label="Book a free consultation" className="scroll-mt-24 bg-champagne py-20 sm:py-28">
      <div className={CONTAINER}>
        <SectionTitle
          eyebrow="Free Consultation"
          title={
            <>
              Let’s build your <span className="gold-text">plan</span> together
            </>
          }
          subtitle="Share a few details and an advisor will walk through your numbers with you. No obligation, no hard sell."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="space-y-6 lg:col-span-5">
            <ul className="space-y-4">
              <ContactRow icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Call us">
                {/* TODO: Replace with the client's real phone number in src/data/site.ts. */}
                <a href={SITE.phoneHref} className="font-semibold text-burgundy hover:text-gold-deep">
                  {SITE.phoneDisplay}
                </a>
              </ContactRow>
              <ContactRow icon={<Mail className="h-5 w-5" aria-hidden="true" />} label="Email">
                {/* TODO: Replace with the client's real email address in src/data/site.ts. */}
                <a href={SITE.emailHref} className="font-semibold text-burgundy hover:text-gold-deep">
                  {SITE.emailDisplay}
                </a>
              </ContactRow>
              <ContactRow icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Office">
                {/* TODO: Replace with the client's office address in src/data/site.ts. */}
                <span className="font-semibold text-burgundy">{SITE.officeAddress}</span>
              </ContactRow>
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-jewel px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_12px_26px_-12px_rgba(14,122,77,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A5A38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-jewel"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp Consultation
            </a>

            <div className="rounded-2xl border border-hairline bg-white p-6">
              <div className="flex items-center gap-2.5">
                <CalendarCheck2 className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-burgundy">What happens on your free call</h3>
              </div>
              <ol className="mt-5 space-y-4">
                {[
                  "Share your goals and current commitments (about 5 minutes).",
                  "We review your numbers and flag any protection or loan gaps.",
                  "You receive a written next-step plan. Act on it only if it fits you.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-espresso-soft">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-wash text-xs font-bold text-gold-deep tabular-nums">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="rounded-3xl border border-hairline bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {submitted !== null ? (
              <div role="status" className="flex flex-col items-start gap-4 py-6">
                <CheckCircle2 className="h-12 w-12 text-emerald-jewel" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-burgundy">
                  Thank you{submitted ? `, ${submitted}` : ""}.
                </h3>
                <p className="text-sm leading-relaxed text-espresso-soft">
                  Your enquiry details are ready for our advisory team. {/* TODO: Confirm the real delivery channel before launch. */}
                  For a faster response, use the WhatsApp button on the left.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setConsent(false);
                    setErrors({});
                  }}
                  className="mt-2 text-sm font-semibold text-burgundy underline underline-offset-4 hover:text-gold-deep"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="contact-name" label="Full name" error={errors.name} required>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={inputClass}
                      placeholder="As per your PAN card"
                    />
                  </Field>
                  <Field id="contact-phone" label="Mobile number" error={errors.phone} required>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className={inputClass}
                      placeholder="+91 98765 43210"
                    />
                  </Field>
                </div>

                <Field id="contact-email" label="Email (optional)" error={errors.email}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </Field>

                <fieldset>
                  <legend className="text-sm font-semibold text-espresso">Services you are interested in</legend>
                  <p className="mt-1 text-xs text-espresso-soft">Select any that apply. You can change this later.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const on = selected.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleService(service.id)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                            on
                              ? "bg-burgundy text-cream"
                              : "border border-hairline bg-white text-espresso hover:border-burgundy/40 hover:bg-champagne"
                          }`}
                        >
                          {shortName(service.name)}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <Field id="contact-amount" label="Amount or loan note (optional)">
                  <input
                    id="contact-amount"
                    name="amountNote"
                    type="text"
                    value={amountNote}
                    onChange={(e) => setAmountNote(e.target.value)}
                    className={inputClass}
                    placeholder="For example: ₹25,000 monthly SIP for 15 years"
                  />
                </Field>

                <div>
                  <label className="flex items-start gap-3 text-sm leading-relaxed text-espresso-soft">
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-burgundy"
                    />
                    <span>I agree that Gokulam Finserve may contact me about this enquiry by phone, WhatsApp or email.</span>
                  </label>
                  {errors.consent ? <ErrorText id="contact-consent-error">{errors.consent}</ErrorText> : null}
                </div>

                <button type="submit" disabled={submitting} className={`${BTN_GOLD} w-full`}>
                  {submitting ? "Sending your enquiry…" : "Request My Free Consultation"}
                </button>
                <p className="text-center text-[11px] leading-relaxed text-espresso-soft">
                  We use your details only to respond to this enquiry. Advisory services are subject to KYC and suitability checks.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-espresso placeholder:text-espresso-soft/60 transition-colors duration-200 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none aria-[invalid=true]:border-crimson-jewel aria-[invalid=true]:ring-crimson-jewel/20";

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-espresso">
        {label}
        {required ? <span className="text-crimson-jewel"> *</span> : null}
      </label>
      {children}
      {error ? <ErrorText id={`${id}-error`}>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 text-xs font-medium text-crimson-jewel">
      {children}
    </p>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-white p-5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-wash text-gold-deep">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-espresso-soft uppercase">{label}</p>
        <p className="mt-1 text-sm break-words">{children}</p>
      </div>
    </li>
  );
}
