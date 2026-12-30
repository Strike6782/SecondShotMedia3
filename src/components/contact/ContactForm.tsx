"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, OFFERTE_MAILTO } from "@/lib/site";

const nl = {
  successTitle: "Bericht verstuurd",
  successText: "Ivan zal zo snel mogelijk contact met u opnemen hierover.",
  email: "E-mailadres",
  subject: "Onderwerp",
  subjectHint: "Vul een onderwerp in",
  message: "Bericht",
  source: "Gevonden via",
  optional: "(optioneel)",
  sourcePlaceholder: "Bijv. Google, Instagram of via via",
  error: "Versturen is niet gelukt. Probeer het opnieuw of mail naar",
  submitting: "Versturen…",
  submit: "Aanvraag versturen",
};

const en: typeof nl = {
  successTitle: "Message sent",
  successText: "Ivan will get back to you as soon as possible.",
  email: "Email address",
  subject: "Subject",
  subjectHint: "Please enter a subject",
  message: "Message",
  source: "How did you find us?",
  optional: "(optional)",
  sourcePlaceholder: "E.g. Google, Instagram or word of mouth",
  error: "Your message could not be sent. Please try again or email",
  submitting: "Sending…",
  submit: "Send request",
};

const text: Record<Locale, typeof nl> = { nl, en };

type FormStatus = "idle" | "submitting" | "success" | "error";

const labelClass = "block text-[15px] font-semibold";
const fieldClass = "rounded-[3px] border-foreground/40 text-base";

// Request form. /api/contact mails each submission to Ivan.
export function ContactForm({ locale }: { locale: Locale }) {
  const t = text[locale];
  const [status, setStatus] = useState<FormStatus>("idle");
  const successRef = useRef<HTMLDivElement>(null);

  // The confirmation replaces the form, so move focus (and the viewport) to it.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const input = new FormData(event.currentTarget);
    const field = (name: string) => String(input.get(name) ?? "").trim();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: field("email"),
          subject: field("subject"),
          message: field("message"),
          source: field("source"),
          botcheck: input.has("botcheck"),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(`HTTP ${response.status}`);

      setStatus("success");
    } catch (error) {
      console.error("Contactformulier niet verstuurd:", error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="flex max-w-xl scroll-mt-24 items-start gap-4 rounded-[3px] border-2 border-green-700 bg-green-700/10 p-6 outline-none dark:border-green-500"
      >
        <CircleCheck className="mt-0.5 h-8 w-8 shrink-0 text-green-700 dark:text-green-500" aria-hidden="true" />
        <div className="space-y-2">
          <p className="heading text-2xl">{t.successTitle}</p>
          <p className="text-lg leading-relaxed">{t.successText}</p>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} aria-busy={submitting} className="max-w-xl space-y-5">
      <div className="space-y-2">
        <label htmlFor="contact-email" className={labelClass}>
          {t.email}
        </label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className={fieldClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-subject" className={labelClass}>
          {t.subject}
        </label>
        <Input
          id="contact-subject"
          name="subject"
          type="text"
          required
          pattern=".*\S.*"
          title={t.subjectHint}
          maxLength={150}
          className={fieldClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelClass}>
          {t.message}
        </label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={7}
          maxLength={5000}
          className={fieldClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-source" className={labelClass}>
          {t.source} <span className="font-normal text-muted-foreground">{t.optional}</span>
        </label>
        <Input
          id="contact-source"
          name="source"
          type="text"
          maxLength={150}
          placeholder={t.sourcePlaceholder}
          className={fieldClass}
        />
      </div>

      {/* Honeypot: invisible to people, spam bots tick it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === "error" && (
        <p role="alert" className="rounded-[3px] border-2 border-primary p-4 leading-relaxed">
          {t.error}{" "}
          <a href={OFFERTE_MAILTO} className="font-semibold underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? t.submitting : t.submit}
      </Button>
    </form>
  );
}
