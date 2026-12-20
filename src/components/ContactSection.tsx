"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CalendarCheck2, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Button, EASE_LUXURY, PillButton, Section, SectionHeader, SurfaceCard } from "@/components/ui";
import { SITE } from "@/data/site";
import { SERVICES, getService, type ServiceId } from "@/data/services";

type FieldKey = "name" | "phone" | "email" | "consent";
type Errors = Partial<Record<FieldKey, string>>;

const FIELD_ORDER: FieldKey[] = ["name", "phone", "email", "consent"];

const inputClass =
  "w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 transition-colors duration-200 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25 focus:outline-none aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/20";

function shortName(name: string): string {
  return name.split(/\s[–-]\s/)[0];
}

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

/** Consultation form (id "contact"). Pre-fills from the drawer and Wealth Lab, validates, and hands off via WhatsApp. */
export function ContactSection() {
  const { contactPrefill, clearContactPrefill } = useApp();

  const [appliedPrefill, setAppliedPrefill] = useState<number | null>(null);
  const [selected, setSelected] = useState<ServiceId[]>([]);
  const [amountNote, setAmountNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ firstName: string; whatsappHref: string } | null>(null);

  if (contactPrefill && contactPrefill.id !== appliedPrefill) {
    const { id, services, amountNote: note } = contactPrefill;
    setAppliedPrefill(id);
    setSelected(services);
    setAmountNote(note ?? "");
    if (submitted) setSubmitted(null);
  }

  function toggleService(id: ServiceId) {
    setSelected((current) => (current.includes(id) ? current.filter((s) => s !== id) : [...current, id]));
  }

  function clearPlan() {
    setAmountNote("");
    setSelected([]);
    clearContactPrefill();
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

    const serviceList = selected.length
      ? selected.map((id) => shortName(getService(id).name)).join(", ")
      : "a free consultation";
    const parts = [
      `Hi Gokulam Finserve, I'm ${name.trim()} (${normalizePhone(phone)}).`,
      `I'm interested in ${serviceList}.`,
      amountNote.trim() ? `${amountNote.trim()}.` : "",
    ].filter(Boolean);
    const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(parts.join(" "))}`;

    setSubmitting(true);
    // TODO: Replace simulated delay with a real POST to the client's enquiry endpoint (CRM, email, or form service).
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted({ firstName: name.trim().split(/\s+/)[0], whatsappHref });
    }, 650);
  }

  const whatsappGreetingHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappGreeting)}`;
  const showPreview = amountNote.trim() !== "";

  return (
    <Section id="contact" ariaLabel="Book a free consultation" tone="canvas">
      <SectionHeader
        eyebrow="Free Consultation"
        title={
          <>
            Let&apos;s build your <span className="gold-text">plan</span> together
          </>
        }
        subtitle="Share a few details and a dedicated advisor will walk through your numbers with you. Zero obligation."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <aside className="space-y-5 lg:col-span-5">
          <ul className="space-y-3">
            <ContactRow icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Call us">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={SITE.phoneHref} className="font-semibold text-navy transition-colors hover:text-gold-deep">
                  {SITE.phoneDisplay}
                </a>
                <span className="text-hairline" aria-hidden="true">|</span>
                <a href={SITE.secondaryPhoneHref} className="font-semibold text-navy transition-colors hover:text-gold-deep">
                  {SITE.secondaryPhoneDisplay}
                </a>
              </div>
            </ContactRow>
            <ContactRow icon={<Mail className="h-5 w-5" aria-hidden="true" />} label="Email">
              <a href={SITE.emailHref} className="font-semibold text-navy transition-colors hover:text-gold-deep">
                {SITE.emailDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Office">
              <p className="font-semibold text-navy">{SITE.advisorName}</p>
              <p className="text-xs text-ink-muted">{SITE.advisorDesignation}</p>
              <p className="mt-0.5 text-sm font-medium text-ink">{SITE.officeAddress}</p>
            </ContactRow>
          </ul>

          <Button
            as="a"
            href={whatsappGreetingHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="emerald"
            fullWidth
            className="py-3.5"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp Consultation
          </Button>

          <SurfaceCard variant="elevated" padding="md">
            <div className="flex items-center gap-2.5">
              <CalendarCheck2 className="h-5 w-5 text-gold-deep" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-navy">What happens on your free call</h3>
            </div>
            <ol className="mt-4 space-y-3">
              {[
                "Share your goals and current commitments (about 5 minutes).",
                "We review your numbers and flag any protection or loan gaps.",
                "You receive a written next-step plan. Act on it only if it fits you.",
              ].map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-wash text-xs font-bold text-gold-deep tabular-nums">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </SurfaceCard>
        </aside>

        <SurfaceCard variant="elevated" padding="lg" className="rounded-3xl lg:col-span-7">
          <AnimatePresence mode="wait">
            {submitted !== null ? (
              <motion.div
                key="submitted"
                role="status"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE_LUXURY }}
                className="flex flex-col items-start gap-4 py-4"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-wash text-emerald">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-navy">
                  Thank you{submitted.firstName ? `, ${submitted.firstName}` : ""}.
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Your enquiry summary is ready. Send it on WhatsApp now for the fastest advisor response.
                  {/* TODO: Confirm the real delivery channel before launch; the form itself does not send data yet. */}
                </p>
                <Button
                  as="a"
                  href={submitted.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                  fullWidth
                  className="py-3.5"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Open Pre-Filled WhatsApp Message
                </Button>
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
                  className="mt-1 cursor-pointer text-sm font-semibold text-navy underline underline-offset-4 transition-colors hover:text-gold-deep"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <AnimatePresence>
                  {showPreview ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      className="overflow-hidden rounded-2xl border border-gold/45 bg-gold-wash p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-deep uppercase">
                            Plan summary
                          </p>
                          <p className="mt-1 text-sm leading-relaxed font-semibold text-navy">{amountNote}</p>
                        </div>
                        <button
                          type="button"
                          onClick={clearPlan}
                          className="shrink-0 cursor-pointer text-xs font-semibold text-ink-muted underline underline-offset-4 hover:text-navy"
                        >
                          Clear
                        </button>
                      </div>
                      <p className="mt-2 text-xs text-ink-muted">
                        {selected.length
                          ? `For: ${selected.map((id) => shortName(getService(id).name)).join(", ")}`
                          : "Select the services you want to discuss below."}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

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
                  <legend className="text-sm font-semibold text-ink">Services you are interested in</legend>
                  <p className="mt-1 text-xs text-ink-muted">Select any that apply. You can change this later.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICES.map((service) => (
                      <PillButton
                        key={service.id}
                        selected={selected.includes(service.id)}
                        tone="navy"
                        size="sm"
                        onClick={() => toggleService(service.id)}
                      >
                        {shortName(service.name)}
                      </PillButton>
                    ))}
                  </div>
                </fieldset>

                <Field id="contact-amount" label="Amount or plan note (optional)">
                  <input
                    id="contact-amount"
                    name="amountNote"
                    type="text"
                    value={amountNote}
                    onChange={(e) => setAmountNote(e.target.value)}
                    className={inputClass}
                    placeholder="For example: ₹25,000/mo SIP for 15 yrs"
                  />
                </Field>

                <div>
                  <label
                    htmlFor="contact-consent"
                    className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                      className="checkbox-brand mt-1 h-4 w-4 shrink-0 cursor-pointer accent-navy"
                    />
                    <span>
                      I agree that {SITE.legalName} may contact me about this enquiry by phone, WhatsApp or email.
                    </span>
                  </label>
                  {errors.consent ? <ErrorText id="contact-consent-error">{errors.consent}</ErrorText> : null}
                </div>

                <Button type="submit" variant="primary" fullWidth disabled={submitting} className="py-3.5">
                  {submitting ? "Preparing your enquiry…" : "Request My Free Consultation"}
                </Button>
                <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                  We use your details only to respond to this enquiry. Advisory services are subject to KYC and
                  suitability checks.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </SurfaceCard>
      </div>
    </Section>
  );
}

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
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-danger"> *</span> : null}
      </label>
      {children}
      {error ? <ErrorText id={`${id}-error`}>{error}</ErrorText> : null}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-xs font-medium text-danger">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 rounded-2xl border border-hairline bg-white p-4 shadow-[0_2px_10px_-6px_rgba(11,31,58,0.08)]">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-wash text-navy">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase">{label}</p>
        <div className="mt-1 text-sm break-words">{children}</div>
      </div>
    </li>
  );
}
