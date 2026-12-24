/**
 * Site-wide settings. Change values here, not in the pages.
 */
/** The hub. Vercel serves it on www (the bare domain redirects there). */
export const HUB_URL = "https://www.hermitelabs.com";
export const FLOW_URL = "https://flow.hermitelabs.com";
export const CUT_URL = "https://cut.hermitelabs.com";

/** The HermiteCut repository is private: never link visitors to it. */
export const CUT_REPO = "https://github.com/gafaraleshe/HermiteCut";
/**
 * HermiteCut is paid and its GitHub Releases are private, so every download
 * goes to the buyer's Polar account (the customer portal), or to the purchase
 * section until that link is set.
 */
export const CUT_DOWNLOAD = process.env.NEXT_PUBLIC_POLAR_PORTAL_URL || `${CUT_URL}/#purchase`;
export const CUT_DOWNLOAD_WIN = CUT_DOWNLOAD;
export const CUT_DOWNLOAD_MAC = CUT_DOWNLOAD;
export const CUT_DOWNLOAD_MAC_INTEL = CUT_DOWNLOAD;
export const CUT_DOCS = process.env.NEXT_PUBLIC_CUT_DOCS_URL || `${CUT_URL}/#faq`;
/** The studio's working inbox. hermitelabs.com itself cannot receive email. */
export const CONTACT_EMAIL = "contact@shotbygafar.com";
/** HermiteFlow delivers the contact form for every site (server/contact.ts there). */
export const CONTACT_API = process.env.NEXT_PUBLIC_CONTACT_API || `${FLOW_URL}/api/contact`;
export const CUT_SUPPORT = process.env.NEXT_PUBLIC_CUT_SUPPORT_URL || `${HUB_URL}/contact`;
/** Where "tell me when it's on sale" goes until checkout is live. */
export const CUT_NOTIFY = `${HUB_URL}/contact?about=launch`;
/** Must match shared/plans.ts in the HermiteFlow repository. */
export const FLOW_PRICE = { monthly: 12, annual: 120, freeClients: 5, freeInvoices: 20 };

/**
 * ─── CHECKOUT ───────────────────────────────────────────────────────────────
 * The Polar checkout link for HermiteCut. While this is empty, every "Buy"
 * button becomes "Tell me when it's on sale" and opens the contact form. Paste the link from
 * Polar (Products → HermiteCut → Checkout link), or set
 * NEXT_PUBLIC_POLAR_CHECKOUT_URL in Vercel, then redeploy.
 */
export const POLAR_CHECKOUT_URL = process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL || "";
/** Where buyers find their licence key and downloads (Polar customer portal). */
export const POLAR_PORTAL_URL = process.env.NEXT_PUBLIC_POLAR_PORTAL_URL || "";
/** Buying is on once the checkout link is set. */
export const CHECKOUT_LIVE = Boolean(POLAR_CHECKOUT_URL);
/**
 * HermiteCut's one-time price by region (the owner's pricing, Nov 2026):
 * £30 in the UK and elsewhere, $50 in the US. Override in Vercel with
 * NEXT_PUBLIC_CUT_PRICE_GBP / NEXT_PUBLIC_CUT_PRICE_USD.
 */
export const CUT_PRICE_GBP = process.env.NEXT_PUBLIC_CUT_PRICE_GBP || "£30";
export const CUT_PRICE_USD = process.env.NEXT_PUBLIC_CUT_PRICE_USD || "$50";
/** Optional second Polar link for US buyers; the main link is used if empty. */
export const POLAR_CHECKOUT_URL_USD = process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL_USD || "";
/** Kept for older pages: the UK price, shown only once checkout is live. */
export const CUT_PRICE = POLAR_CHECKOUT_URL ? CUT_PRICE_GBP : "";

export const COMPANY = {
  name: "Gaffy Studios Ltd",
  brand: "Hermite Labs",
  // TODO(owner): registered office address and company number for the legal pages.
  address: "",
  companyNumber: "",
  email: CONTACT_EMAIL,
};

export const CREDIT = { label: "Made by Gafar · Gaffy Studios", href: "https://gaffystudios.com/" };
