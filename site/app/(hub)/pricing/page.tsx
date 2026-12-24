import type { Metadata } from "next";
import { BuyButton, Price, RegionToggle } from "@/components/studio/pricing";
import { counts } from "@/lib/cut";
import { CHECKOUT_LIVE, CUT_PRICE_GBP, CUT_PRICE_USD, CUT_URL, FLOW_PRICE, FLOW_URL, HUB_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Pricing",
  description: `HermiteCut is ${CUT_PRICE_GBP} (${CUT_PRICE_USD} in the US), once. HermiteFlow is free to start, then £${FLOW_PRICE.monthly} a month.`,
  alternates: { canonical: `${HUB_URL}/pricing` },
};

const primary = "block py-4 px-6 rounded-xl text-center font-display font-black text-base transition-colors";
const list = "mt-8 divide-y divide-studio-border border-y border-studio-border text-studio-text";
const big = "font-display font-black text-6xl tracking-tight text-studio-text";

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
      <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tight text-studio-text max-w-[16ch]">Buy the plugin once. Start the CRM free.</h1>
      <div className="mt-12 sm:mt-16 grid lg:grid-cols-2 rounded-2xl border border-studio-border-strong overflow-hidden">
        <section className="p-6 sm:p-10 flex flex-col bg-studio-surface" aria-labelledby="cut">
          <div className="flex items-center justify-between gap-3">
            <h2 id="cut" className="font-display font-black text-2xl text-studio-accent">HermiteCut</h2>
            <RegionToggle />
          </div>
          <p className="text-studio-muted mt-1 mb-8">Effects, motion and sound for DaVinci Resolve</p>
          <p className="flex items-baseline gap-3"><span className={big}><Price /></span><span className="text-studio-muted">one payment</span></p>
          <ul className={list}>
            <li className="py-3">{counts.templates} templates and {counts.sounds} sound effects</li>
            <li className="py-3">Two computers, Windows or Mac</li>
            <li className="py-3">Every version 2 update</li>
            <li className="py-3">14-day refunds</li>
          </ul>
          <div className="mt-10 lg:mt-auto lg:pt-10">
            <BuyButton className={`${primary} bg-studio-accent hover:bg-[#ff7f50] text-studio-bg`} />
            <p className="text-sm text-studio-muted mt-3">
              {CHECKOUT_LIVE ? "Tax is worked out at checkout by Polar." : "Not on sale yet. We'll email you once, when it is."}{" "}
              <a className="underline" href={CUT_URL}>See what it does</a>
            </p>
          </div>
        </section>
        <section className="p-6 sm:p-10 flex flex-col border-t lg:border-t-0 lg:border-l border-studio-border-strong" aria-labelledby="flow">
          <h2 id="flow" className="font-display font-black text-2xl text-studio-flow">HermiteFlow</h2>
          <p className="text-studio-muted mt-1 mb-8">Bookings, clients and invoices for studios</p>
          <p className="flex items-baseline gap-3"><span className={big}>£0</span><span className="text-studio-muted">to start, no card</span></p>
          <ul className={list}>
            <li className="py-3">{FLOW_PRICE.freeClients} clients and {FLOW_PRICE.freeInvoices} invoices a month, free</li>
            <li className="py-3">Pro: £{FLOW_PRICE.monthly} a month, or £{FLOW_PRICE.annual} a year, with no limits</li>
            <li className="py-3">VAT, PDFs and email on both plans</li>
            <li className="py-3">Cancel any time</li>
          </ul>
          <div className="mt-10 lg:mt-auto lg:pt-10">
            <a href={`${FLOW_URL}/signup`} className={`${primary} bg-studio-text hover:bg-white text-studio-bg`}>Create free account</a>
            <p className="text-sm text-studio-muted mt-3"><a className="underline" href={`${FLOW_URL}/pricing`}>Compare the plans</a></p>
          </div>
        </section>
      </div>
      <p className="text-studio-muted mt-8">Question before you buy? <a className="text-studio-text underline underline-offset-4" href="/contact">Ask us</a>.</p>
    </div>
  );
}
