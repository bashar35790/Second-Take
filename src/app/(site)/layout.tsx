import { Suspense, type ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { getSiteSettings } from "@/sanity/queries";

async function SiteHeader() {
  const settings = await getSiteSettings();
  return <Header settings={settings} />;
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<Header />}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
    </div>
  );
}
