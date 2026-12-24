import type { Metadata } from "next";
import { FLOW_URL, HUB_URL, POLAR_PORTAL_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to HermiteFlow, or get your HermiteCut licence key and downloads.",
  alternates: { canonical: `${HUB_URL}/account` },
};

const btn = "block py-3.5 px-6 rounded-xl text-center font-semibold transition-colors";
const quiet = `${btn} bg-studio-elevated hover:bg-studio-border-strong border border-studio-border-strong text-studio-text`;

export default function AccountPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
      <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-studio-text">Sign in</h1>
      <div className="mt-12 grid md:grid-cols-2 rounded-2xl border border-studio-border-strong overflow-hidden">
        <section className="p-6 sm:p-10 flex flex-col">
          <h2 className="font-display font-black text-2xl text-studio-flow">HermiteFlow</h2>
          <p className="text-studio-muted mt-2 mb-8">Your bookings, clients and invoices.</p>
          <div className="mt-auto grid gap-3">
            <a className={`${btn} bg-studio-text hover:bg-white text-studio-bg`} href={`${FLOW_URL}/login`}>Sign in to HermiteFlow</a>
            <a className={quiet} href={`${FLOW_URL}/signup`}>Create free account</a>
          </div>
        </section>
        <section className="p-6 sm:p-10 flex flex-col bg-studio-surface border-t md:border-t-0 md:border-l border-studio-border-strong">
          <h2 className="font-display font-black text-2xl text-studio-accent">HermiteCut</h2>
          <p className="text-studio-muted mt-2 mb-8">
            The app needs a licence key, not a sign-in. {POLAR_PORTAL_URL ? "Your key and downloads are in your Polar account." : "Lost your key or download? Write to us with the email you bought with."}
          </p>
          <div className="mt-auto grid gap-3">
            {POLAR_PORTAL_URL && <a className={`${btn} bg-studio-accent hover:bg-[#ff7f50] text-studio-bg`} href={POLAR_PORTAL_URL}>Get my key and downloads</a>}
            <a className={quiet} href="/contact?about=licence">Recover a lost key</a>
          </div>
        </section>
      </div>
    </div>
  );
}
