"use client";

import { useRef, useState, type FormEvent } from "react";

const goals = ["SEO", "GEO / AEO", "Paid Media", "Social Media", "Full Service"];
const contactEmail = "hello@socialvora.in";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [emailLink, setEmailLink] = useState(`mailto:${contactEmail}`);
  const attempt = useRef<{ fields: string; id: string } | null>(null);
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    const fields = JSON.stringify(Array.from(body.entries()));

    if (attempt.current?.fields !== fields) {
      attempt.current = { fields, id: crypto.randomUUID() };
    }

    const submissionId = attempt.current.id;
    body.set("submissionId", submissionId);

    const subject = encodeURIComponent(`[SocialVora Website Lead] ${body.get("goal")}`);
    const draft = encodeURIComponent([
      `Name: ${body.get("name")}`,
      `Business email: ${body.get("email")}`,
      `Company: ${body.get("company")}`,
      `Website: ${body.get("website")}`,
      `Mobile: ${body.get("phone")}`,
      `Goal: ${body.get("goal")}`,
      `Lead ID: ${submissionId}`,
      "",
      String(body.get("message") || "").slice(0, 800),
    ].join("\n"));

    setEmailLink(`mailto:${contactEmail}?subject=${subject}&body=${draft}`);
    submitting.current = true;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", { method: "POST", body });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      attempt.current = null;
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset
        className="m-0 grid min-w-0 gap-3.5 border-0 p-0"
        disabled={status === "sending"}
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label>Full Name<input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>Business Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label>Company / Brand<input name="company" autoComplete="organization" maxLength={160} /></label>
          <label>Website URL<input name="website" type="url" placeholder="https://" maxLength={500} /></label>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label>Mobile Number<input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={40} /></label>
          <label>
            Primary Goal
            <select name="goal">
              {goals.map((goal) => <option key={goal}>{goal}</option>)}
            </select>
          </label>
        </div>

        <label>Your Challenges<textarea name="message" rows={3} maxLength={3000} /></label>

        <button className="btn justify-self-start" type="submit">
          {status === "sending" ? "Sending…" : "Get My Free Strategy Audit"}
        </button>
      </fieldset>

      {status === "done" && (
        <div className="form__ok" role="status">Thanks, your enquiry has been received.</div>
      )}

      {status === "error" && (
        <p role="alert">
          We couldn’t confirm your enquiry. Please try again or{" "}
          <a className="underline" href={emailLink}>email us directly</a>.
        </p>
      )}
    </form>
  );
}