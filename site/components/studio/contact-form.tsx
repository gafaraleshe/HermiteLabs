"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_API, CONTACT_EMAIL } from "@/lib/config";

const TOPICS = {
  cut: "HermiteCut support",
  launch: "Tell me when HermiteCut is on sale",
  licence: "Lost licence key or download",
  refund: "Refund",
  flow: "HermiteFlow",
  other: "Something else",
};
type Topic = keyof typeof TOPICS;

const field =
  "w-full rounded-xl bg-studio-bg border border-studio-border-strong px-4 py-3 text-base text-studio-text placeholder:text-studio-muted focus:border-studio-accent focus:outline-none aria-[invalid=true]:border-red-400";
const label = "block text-sm font-medium text-studio-text mb-1.5";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; field?: string };

/** Sends to HermiteFlow's /api/contact, which emails it to us. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState<Topic>("cut");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // /contact?about=refund opens with that topic chosen.
  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get("about");
    if (about && about in TOPICS) setTopic(about as Topic);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          topic: TOPICS[topic],
          message: data.message || `Please tell me when HermiteCut is on sale.`,
          site: window.location.hostname.startsWith("cut.") ? "hermitecut" : "hermitelabs",
        }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) return setStatus({ kind: "sent" });
      setStatus({ kind: "error", message: body?.message ?? `Your message wasn't sent. Please email ${CONTACT_EMAIL} instead.`, field: body?.field });
      if (body?.field) form.current?.querySelector<HTMLElement>(`[name="${body.field}"]`)?.focus();
    } catch {
      setStatus({ kind: "error", message: `We couldn't reach the server, so your message wasn't sent. Please email ${CONTACT_EMAIL}.` });
    }
  }

  if (status.kind === "sent")
    return (
      <div role="status" className="min-h-[360px] flex flex-col justify-center">
        <h2 className="font-display font-black text-3xl text-studio-text">Message sent</h2>
        <p className="text-studio-muted mt-3 mb-7">Thanks for writing. We&apos;ll reply to the email address you gave.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="self-start py-3 px-5 rounded-xl bg-studio-elevated border border-studio-border-strong text-studio-text font-semibold cursor-pointer">
          Send another
        </button>
      </div>
    );

  const invalid = (name: string) =>
    status.kind === "error" && status.field === name ? { "aria-invalid": true, "aria-describedby": "contact-error" } : {};

  return (
    <form ref={form} onSubmit={submit} className="space-y-5">
      <div>
        <label className={label} htmlFor="topic">What&apos;s it about?</label>
        <select id="topic" className={field} value={topic} onChange={e => setTopic(e.target.value as Topic)}>
          {Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">Your name</label>
          <input id="name" name="name" required maxLength={120} autoComplete="name" className={field} {...invalid("name")} />
        </div>
        <div>
          <label className={label} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={field} {...invalid("email")} />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="message">Message{topic === "launch" && " (optional)"}</label>
        <textarea id="message" name="message" required={topic !== "launch"} minLength={10} maxLength={5000} rows={6} className={`${field} resize-y`} {...invalid("message")} />
        {topic === "cut" && <p className="text-sm text-studio-muted mt-1.5">Your computer, DaVinci Resolve version and what you tried all help.</p>}
      </div>
      {/* Honeypot: off-screen, skipped by keyboards and screen readers. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === "error" && (
        <p id="contact-error" role="alert" className="border-l-2 border-red-400 pl-3 text-sm text-studio-text">{status.message}</p>
      )}
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="w-full py-4 px-6 rounded-xl bg-studio-accent hover:bg-[#ff7f50] text-studio-bg font-display font-black text-base disabled:opacity-60 cursor-pointer transition-colors"
      >
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
