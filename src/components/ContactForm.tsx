"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Info, LoaderCircle } from "lucide-react";

import { services } from "@/lib/content";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { business } from "@/lib/site";

type Fields = { name: string; email: string; phone: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", service: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts common UK formats: 07…, 01…, 02…, +44…, with spaces, dashes or brackets.
const UK_PHONE_RE = /^(?:\+44\s?\(?0?\)?|0)(?:[\s()-]*\d){9,10}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address, e.g. name@example.com.";
  if (f.phone.trim() && !UK_PHONE_RE.test(f.phone.trim()))
    e.phone = "Please enter a valid UK phone number, or leave this blank.";
  if (!f.service) e.service = "Please choose the type of roofing work.";
  if (f.message.trim().length < 10)
    e.message = "Please tell us a little about the work (at least 10 characters).";
  return e;
}

function FieldLabel({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="flex items-baseline justify-between text-sm font-semibold text-ink-900">
      {children}
      <span className="text-xs font-normal text-ink-500">{optional ? "Optional" : "Required"}</span>
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-sm text-red-700">
      {message}
    </p>
  ) : null;
}

export function ContactForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-select a service when a visitor clicks "Ask about…" in the Services section.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const serviceId = (e as CustomEvent<string>).detail;
      setStatus("idle");
      setFields((f) => ({ ...f, service: serviceId }));
      setErrors((er) => ({ ...er, service: undefined }));
      window.setTimeout(() => document.getElementById(id("name"))?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (status === "done") successRef.current?.focus();
  }, [status]);

  const update = (k: keyof Fields, v: string) => {
    const next = { ...fields, [k]: v };
    setFields(next);
    if (touched[k]) setErrors((er) => ({ ...er, [k]: validate(next)[k] }));
  };
  const blur = (k: keyof Fields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((er) => ({ ...er, [k]: validate(fields)[k] }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, message: true });
    const first = (Object.keys(found) as (keyof Fields)[])[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus("submitting");
    // PREVIEW ONLY: no backend is connected, so nothing is sent anywhere.
    // Replace this with a real submission (e.g. a Server Action or form service) before launch.
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("done");
  };

  const reset = () => {
    setFields(empty);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  if (status === "done") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[34rem] flex-col items-start justify-center bg-white p-8 outline-none sm:p-12"
      >
        <CircleCheck className="h-12 w-12 text-copper-600" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="display mt-6 text-3xl font-extrabold text-ink-900">
          Thanks, {fields.name.trim().split(" ")[0]}. Your details look good.
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink-600">
          This website is currently a <strong className="text-ink-900">preview</strong>, so the form
          isn&apos;t connected yet and your message has <strong className="text-ink-900">not</strong>{" "}
          been sent. Once the site is live, enquiries will go straight to {business.name}.
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-ink-600">
          In the meantime, you can contact the company through its Facebook page.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn-dark">
            Message on Facebook
          </a>
          <button type="button" onClick={reset} className="btn border border-ink-900/15 text-ink-900 hover:border-ink-900/40">
            Start a new enquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldBase =
    "mt-2 block w-full rounded-[3px] border bg-white px-4 py-3.5 text-base text-ink-900 placeholder:text-ink-400 transition-colors focus:outline-none focus:ring-2 focus:ring-copper-500/40";
  const fieldState = (k: keyof Fields) =>
    errors[k] ? "border-red-600 focus:border-red-600" : "border-ink-900/15 hover:border-ink-900/30 focus:border-copper-600";
  const describedBy = (k: keyof Fields, hint?: string) =>
    [hint, errors[k] ? id(`${k}-error`) : null].filter(Boolean).join(" ") || undefined;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={id("title")}
      className="bg-white p-6 shadow-[0_30px_80px_-40px_rgb(10_16_22/0.35)] sm:p-10"
    >
      <h3 id={id("title")} className="display text-2xl font-extrabold text-ink-900 sm:text-3xl">
        Request a free quote
      </h3>
      <p className="mt-2 text-ink-600">Tell us a little about your roof and how to reach you.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FieldLabel htmlFor={id("name")}>Full name</FieldLabel>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={`${fieldBase} ${fieldState("name")}`}
          />
          <FieldError id={id("name-error")} message={errors.name} />
        </div>
        <div>
          <FieldLabel htmlFor={id("email")}>Email address</FieldLabel>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={`${fieldBase} ${fieldState("email")}`}
          />
          <FieldError id={id("email-error")} message={errors.email} />
        </div>
        <div>
          <FieldLabel htmlFor={id("phone")} optional>Phone number</FieldLabel>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={`${fieldBase} ${fieldState("phone")}`}
          />
          <FieldError id={id("phone-error")} message={errors.phone} />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor={id("service")}>Type of roofing work</FieldLabel>
          <div className="relative">
            <select
              id={id("service")}
              name="service"
              value={fields.service}
              onChange={(e) => {
                update("service", e.target.value);
                setTouched((t) => ({ ...t, service: true }));
                setErrors((er) => ({ ...er, service: e.target.value ? undefined : er.service }));
              }}
              onBlur={() => blur("service")}
              aria-invalid={!!errors.service}
              aria-describedby={describedBy("service")}
              className={`${fieldBase} ${fieldState("service")} appearance-none pr-12 ${fields.service ? "" : "text-ink-400"}`}
            >
              <option value="" disabled>
                Select an option…
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.id} className="text-ink-900">
                  {s.title}
                </option>
              ))}
              <option value="other" className="text-ink-900">
                Something else / not sure
              </option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="pointer-events-none absolute top-1/2 right-4 mt-1 h-5 w-5 -translate-y-1/2 text-ink-500"
              fill="currentColor"
            >
              <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" />
            </svg>
          </div>
          <FieldError id={id("service-error")} message={errors.service} />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel htmlFor={id("message")}>Your message</FieldLabel>
          <textarea
            id={id("message")}
            name="message"
            rows={5}
            value={fields.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message", id("message-hint"))}
            placeholder="e.g. A few slipped tiles at the back of the house and a damp patch on the bedroom ceiling."
            className={`${fieldBase} ${fieldState("message")} resize-y`}
          />
          <p id={id("message-hint")} className="sr-only">
            Describe the problem or the work you need, and where the property is.
          </p>
          <FieldError id={id("message-error")} message={errors.message} />
        </div>
      </div>

      <p className="mt-6 flex items-start gap-2.5 rounded-[3px] bg-sand-100 px-4 py-3 text-sm leading-relaxed text-ink-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper-700" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-ink-800">Preview mode:</strong> this form isn&apos;t
          connected yet, so messages won&apos;t be delivered.
        </span>
      </p>

      <div className="mt-6 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-500 sm:max-w-[16rem]">
          Your details will only be used to respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary h-14 px-8 disabled:cursor-wait disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
