"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

const inputClass =
  "h-12 w-full rounded-md border border-secondary/10 bg-background/70 px-4 text-base text-secondary outline-none transition placeholder:text-muted/70 focus:border-primary";

const textareaClass =
  "min-h-32 w-full resize-y rounded-md border border-secondary/10 bg-background/70 px-4 py-3 text-base text-secondary outline-none transition placeholder:text-muted/70 focus:border-primary";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/safvanmansuri64@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4"
    >
      <input type="hidden" name="_subject" value="New portfolio inquiry for Safvan Mansuri" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm uppercase tracking-[0.12em] text-secondary/70">
          Name
          <input
            className={inputClass}
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label className="grid gap-2 text-sm uppercase tracking-[0.12em] text-secondary/70">
          Email
          <input
            className={inputClass}
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm uppercase tracking-[0.12em] text-secondary/70">
          Project Type
          <select className={inputClass} name="project_type" defaultValue="Portfolio Website">
            <option>Portfolio Website</option>
            <option>Landing Page</option>
            <option>SaaS UI</option>
            <option>Frontend Build</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm uppercase tracking-[0.12em] text-secondary/70">
          Budget
          <input
            className={inputClass}
            type="text"
            name="budget"
            placeholder="Estimated budget"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm uppercase tracking-[0.12em] text-secondary/70">
        Message
        <textarea
          className={textareaClass}
          name="message"
          placeholder="Tell me what you want to build."
          required
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold uppercase tracking-[0.12em] text-background shadow-[0_12px_38px_rgba(201,153,107,0.25)] transition duration-300 hover:bg-[#d8aa7d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-fit"
      >
        {status === "submitting" ? "Sending..." : "Send Inquiry"}{" "}
        <Send size={17} aria-hidden="true" />
      </button>

      {status === "success" && (
        <p className="rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-base leading-7 text-secondary">
          Thanks. Your message was sent successfully. You can stay on this page.
        </p>
      )}

      {status === "error" && (
        <p className="rounded-md border border-red-400/30 bg-red-400/10 px-4 py-3 text-base leading-7 text-secondary">
          Something went wrong while sending. Please try again.
        </p>
      )}
    </form>
  );
}
