"use client";

import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  type ContactFormField,
  type ContactFormValues,
  type ContactResponse,
  CONTACT_LIMITS,
  HONEYPOT_FIELD,
  invalidContactFields,
} from "@/lib/contact-form";

type ContactFormErrors = Partial<Record<ContactFormField, string>>;

/** idle en success spreken voor zich; failure bewaart welke fout de server gaf. */
type SubmitState =
  | { kind: "idle" | "sending" | "success" }
  | { kind: "failure"; reason: "error" | "unavailable" | "rate" };

type ContactFormProps = {
  content: {
    ariaLabel: string;
    submitLabel: string;
    sendingLabel: string;
    success: string;
    honeypotLabel: string;
    failure: {
      error: string;
      unavailable: string;
      rate: string;
      calendlyLabel: string;
      calendlyHref: string;
    };
    fields: {
      name: FormField;
      email: FormField;
      company: FormField;
      budget: FormField & {
        options: readonly string[];
      };
      message: FormField;
    };
    errors: {
      name: string;
      email: string;
      company: string;
      budget: string;
      message: string;
    };
  };
};

type FormField = {
  label: string;
  placeholder: string;
};

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  budget: "",
  message: "",
};

/**
 * Projectaanvraag. Valideert in de browser met dezelfde regels als de server
 * (lib/contact-form.ts) en verstuurt via /api/contact. De succesmelding komt
 * alleen als de server de mail echt heeft verstuurd; elke andere uitkomst
 * toont een fout met de Calendly-link als uitweg, en de ingevulde tekst blijft
 * staan.
 */
export function ContactForm({ content }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const honeypotRef = useRef<HTMLInputElement | null>(null);
  const sending = state.kind === "sending";

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (state.kind !== "sending") setState({ kind: "idle" });
  };

  const showInvalid = (fields: readonly ContactFormField[]) => {
    setErrors(Object.fromEntries(fields.map((field) => [field, content.errors[field]])));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const invalid = invalidContactFields(values, content.fields.budget.options);
    showInvalid(invalid);
    if (invalid.length > 0) {
      setState({ kind: "idle" });
      return;
    }

    setState({ kind: "sending" });

    let result: ContactResponse;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypotRef.current?.value ?? "" }),
      });
      result = (await response.json()) as ContactResponse;
    } catch {
      result = { status: "error" };
    }

    switch (result.status) {
      case "success":
        setState({ kind: "success" });
        setValues(initialValues);
        break;
      case "invalid":
        showInvalid(result.fields);
        // Een ongeldige aanvraag zonder veldnamen is een kapot verzoek, geen invulfout.
        setState(result.fields.length > 0 ? { kind: "idle" } : { kind: "failure", reason: "error" });
        break;
      case "rate":
      case "unavailable":
        setState({ kind: "failure", reason: result.status });
        break;
      default:
        setState({ kind: "failure", reason: "error" });
    }
  };

  return (
    <section className="contact-section" aria-label={content.ariaLabel}>
      <div className="site-container contact-section__inner">
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <FormInput
            field="name"
            type="text"
            value={values.name}
            error={errors.name}
            copy={content.fields.name}
            maxLength={CONTACT_LIMITS.name}
            onChange={handleChange}
          />
          <FormInput
            field="email"
            type="email"
            value={values.email}
            error={errors.email}
            copy={content.fields.email}
            maxLength={CONTACT_LIMITS.email}
            onChange={handleChange}
          />
          <FormInput
            field="company"
            type="text"
            value={values.company}
            error={errors.company}
            copy={content.fields.company}
            maxLength={CONTACT_LIMITS.company}
            onChange={handleChange}
          />
          <div className="contact-field">
            <label className="contact-label" htmlFor="contact-budget">
              {content.fields.budget.label}
            </label>
            <select
              id="contact-budget"
              name="budget"
              className="contact-input"
              value={values.budget}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "contact-budget-error" : undefined}
              onChange={handleChange}
            >
              <option value="" disabled>
                {content.fields.budget.placeholder}
              </option>
              {content.fields.budget.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budget ? (
              <p id="contact-budget-error" className="contact-error">
                {errors.budget}
              </p>
            ) : null}
          </div>
          <div className="contact-field contact-field--full">
            <label className="contact-label" htmlFor="contact-message">
              {content.fields.message.label}
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="contact-input contact-textarea"
              value={values.message}
              maxLength={CONTACT_LIMITS.message}
              placeholder={content.fields.message.placeholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              onChange={handleChange}
            />
            {errors.message ? (
              <p id="contact-message-error" className="contact-error">
                {errors.message}
              </p>
            ) : null}
          </div>

          {/* Honeypot: buiten beeld en buiten de tabvolgorde; mensen laten hem leeg. */}
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">{content.honeypotLabel}</label>
            <input
              ref={honeypotRef}
              id="contact-website"
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="contact-form__footer">
            <MagneticButton className="contact-submit" type="submit" disabled={sending} aria-disabled={sending}>
              {sending ? content.sendingLabel : content.submitLabel}
            </MagneticButton>
            <div className="contact-status" role="status" aria-live="polite">
              {state.kind === "success" ? <p className="contact-success">{content.success}</p> : null}
              {state.kind === "failure" ? (
                <p className="contact-failure">
                  {content.failure[state.reason]}{" "}
                  <a href={content.failure.calendlyHref} className="contact-failure__link">
                    {content.failure.calendlyLabel}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function FormInput({
  field,
  type,
  value,
  error,
  copy,
  maxLength,
  onChange,
}: {
  field: keyof Pick<ContactFormValues, "name" | "email" | "company">;
  type: string;
  value: string;
  error?: string;
  copy: FormField;
  maxLength: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const id = `contact-${field}`;
  const errorId = `${id}-error`;

  return (
    <div className="contact-field">
      <label className="contact-label" htmlFor={id}>
        {copy.label}
      </label>
      <input
        id={id}
        name={field}
        type={type}
        className="contact-input"
        value={value}
        placeholder={copy.placeholder}
        maxLength={maxLength}
        autoComplete={field === "email" ? "email" : field === "name" ? "name" : "organization"}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={onChange}
      />
      {error ? (
        <p id={errorId} className="contact-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
