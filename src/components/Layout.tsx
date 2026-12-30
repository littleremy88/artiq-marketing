import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import ConsentBanner from "@/components/ConsentBanner";
import PageSeo from "@/components/PageSeo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { captureUtmParams } from "@/lib/analytics";

export default function Layout() {
  useEffect(() => {
    captureUtmParams();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
      <PageSeo />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <ConsentBanner />
    </div>
  );
}
