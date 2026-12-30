import { Outlet } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-charcoal text-ivory">
      <ScrollToTop />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
