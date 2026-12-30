import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import { contentPages } from "@/content";
import ContentPage from "@/pages/ContentPage";
import Download from "@/pages/Download";
import Guides from "@/pages/Guides";
import Home from "@/pages/Home";
import HowItWorks from "@/pages/HowItWorks";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

/** Route table without a router, so the same tree renders in the browser and at build time. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="download" element={<Download />} />
        <Route path="guides" element={<Guides />} />
        {contentPages.map((page) => (
          <Route
            key={page.path}
            path={page.path.slice(1)}
            element={<ContentPage key={page.path} page={page} />}
          />
        ))}
        <Route path="waitlist" element={<Navigate to="/download" replace />} />
        <Route path="auth" element={<Navigate to="/download" replace />} />
        <Route path="account" element={<Navigate to="/download" replace />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
