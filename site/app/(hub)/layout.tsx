import { StudioFooter, StudioHeader } from "@/components/studio/chrome";
import { RegionProvider } from "@/components/studio/pricing";
import "../studio.css";

/** Contact, pricing and account: the pages every Hermite Labs product shares. */
export default function HubLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <RegionProvider>
      <div className="studio">
        <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-3 focus:bg-studio-accent focus:text-studio-bg" href="#main">Skip to content</a>
        <StudioHeader current="hub" />
        <main id="main" className="border-b border-studio-border">{children}</main>
        <StudioFooter />
      </div>
    </RegionProvider>
  );
}
