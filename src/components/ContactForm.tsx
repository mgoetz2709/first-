"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import offers from "@/content/offers.json";
import kontakt from "@/content/kontakt.json";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const { fields } = kontakt.form;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      offerInterest: String(formData.get("offerInterest") ?? ""),
      preferredTime: String(formData.get("preferredTime") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("request-failed");
      }

      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="mg-highlight text-near-black"
      >
        {kontakt.form.successMessage}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-space-5" noValidate>
      <div className="grid gap-space-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-body-sm font-semibold text-near-black">
            {fields.name} *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-space-2 min-h-12 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black focus:border-deep-blue"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-body-sm font-semibold text-near-black">
            {fields.email} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-space-2 min-h-12 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black focus:border-deep-blue"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-body-sm font-semibold text-near-black">
          {fields.company}
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className="mt-space-2 min-h-12 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black focus:border-deep-blue"
        />
      </div>

      <div>
        <label htmlFor="offerInterest" className="text-body-sm font-semibold text-near-black">
          {fields.offerInterest}
        </label>
        <select
          id="offerInterest"
          name="offerInterest"
          defaultValue=""
          className="mt-space-2 min-h-12 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black focus:border-deep-blue"
        >
          <option value="">{fields.offerInterestPlaceholder}</option>
          {offers.items.map((offer) => (
            <option key={offer.slug} value={offer.name}>
              {offer.name}
            </option>
          ))}
          <option value="other">{fields.offerInterestOther}</option>
        </select>
      </div>

      <div>
        <label htmlFor="preferredTime" className="text-body-sm font-semibold text-near-black">
          {fields.preferredTime}
        </label>
        <input
          id="preferredTime"
          name="preferredTime"
          type="text"
          placeholder={fields.preferredTimePlaceholder}
          className="mt-space-2 min-h-12 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black placeholder:text-mg-grey focus:border-deep-blue"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-body-sm font-semibold text-near-black">
          {fields.message} *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-space-2 w-full border border-mg-grey bg-white px-space-3 py-space-3 text-body text-near-black focus:border-deep-blue"
        />
      </div>

      <div className="flex items-start gap-space-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-5 w-5 shrink-0 accent-deep-blue"
        />
        <label htmlFor="consent" className="text-body-sm text-near-black">
          {fields.consent}{" "}
          <Link href="/datenschutz" className="text-deep-blue underline underline-offset-2 hover:text-near-black">
            {fields.consentLinkLabel}
          </Link>{" "}
          {fields.consentSuffix}
        </label>
      </div>

      <p className="text-caption text-mg-grey">{kontakt.form.responseTimeText}</p>

      {status === "error" && (
        <p role="alert" className="border-l-4 border-red-700 pl-space-3 text-body-sm font-semibold text-red-700">
          {kontakt.form.errorMessage}
        </p>
      )}

      <Button type="submit" variant="primary" disabled={status === "submitting"}>
        {status === "submitting" ? "Wird gesendet …" : fields.submit}
      </Button>
    </form>
  );
}
