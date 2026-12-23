"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, OFFERTE_MAILTO } from "@/lib/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const labelClass = "block text-[15px] font-semibold";
const fieldClass = "rounded-[3px] border-foreground/40 text-base";

// Request form. Web3Forms mails each submission to Ivan (free plan: browser-side calls only).
export function ContactForm() {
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
    const text = (name: string) => String(input.get(name) ?? "").trim();
    setStatus("submitting");

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ontbreekt");

      const data = new FormData();
      data.append("access_key", accessKey);
      data.append("from_name", "Second Shot Media website");
      data.append("subject", text("subject"));
      data.append("email", text("email"));
      // "Beantwoorden" in the mail client goes to the visitor.
      data.append("replyto", text("email"));
      data.append("message", text("message"));
      if (text("source")) data.append("Hoe gevonden", text("source"));
      if (input.get("botcheck")) data.append("botcheck", "true");

      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message ?? `HTTP ${response.status}`);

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
          <p className="heading text-2xl">Bericht verstuurd</p>
          <p className="text-lg leading-relaxed">Ivan zal zo snel mogelijk contact met je opnemen hierover.</p>
        </div>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} aria-busy={submitting} className="max-w-xl space-y-5">
      <div className="space-y-2">
        <label htmlFor="contact-email" className={labelClass}>
          E-mailadres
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
          Onderwerp
        </label>
        <Input
          id="contact-subject"
          name="subject"
          type="text"
          required
          pattern=".*\S.*"
          title="Vul een onderwerp in"
          maxLength={150}
          className={fieldClass}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelClass}>
          Bericht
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
          Gevonden via <span className="font-normal text-muted-foreground">(optioneel)</span>
        </label>
        <Input
          id="contact-source"
          name="source"
          type="text"
          maxLength={150}
          placeholder="Bijv. Google, Instagram of via via"
          className={fieldClass}
        />
      </div>

      {/* Honeypot: invisible to people, spam bots tick it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === "error" && (
        <p role="alert" className="rounded-[3px] border-2 border-primary p-4 leading-relaxed">
          Versturen is niet gelukt. Probeer het opnieuw of mail naar{" "}
          <a href={OFFERTE_MAILTO} className="font-semibold underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Versturen…" : "Aanvraag versturen"}
      </Button>
    </form>
  );
}
