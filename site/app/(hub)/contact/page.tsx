import type { Metadata } from "next";
import { ContactForm } from "@/components/studio/contact-form";
import { CONTACT_EMAIL, HUB_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact and support",
  description: "Get help with HermiteCut or HermiteFlow, or ask a question before you buy.",
  alternates: { canonical: `${HUB_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <div>
        <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-studio-text">Get help, or ask first</h1>
        <p className="text-lg text-studio-muted mt-5 leading-relaxed">Your message goes to the person who builds the software.</p>
        <p className="text-studio-muted mt-10">Prefer email?</p>
        <a className="text-lg text-studio-text underline decoration-studio-accent underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <p className="text-sm text-studio-muted mt-10">
          We use your details only to reply. See the <a className="underline" href="/privacy">privacy policy</a>.
        </p>
      </div>
      <div className="rounded-2xl bg-studio-surface border border-studio-border-strong p-6 sm:p-9"><ContactForm /></div>
    </div>
  );
}
