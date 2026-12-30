import { useEffect, useState } from "react";
import {
  hasAnalyticsIds,
  loadAnalytics,
  readConsent,
  writeConsent,
  type ConsentValue,
} from "@/lib/analytics";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasAnalyticsIds()) return;
    const current = readConsent();
    if (current === "granted") {
      loadAnalytics();
      return;
    }
    if (current !== "denied") setVisible(true);
  }, []);

  if (!visible) return null;

  const choose = (value: ConsentValue) => {
    writeConsent(value);
    setVisible(false);
    if (value === "granted") loadAnalytics();
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ivory/15 bg-charcoal-deep/95 px-5 py-4 backdrop-blur md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-base leading-relaxed text-ivory/75">
          We use optional analytics and advertising cookies to see which pages and
          campaigns lead to app downloads. You can accept or decline.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="min-h-11 rounded-xl border border-ivory/25 px-5 py-2.5 text-sm font-semibold text-ivory"
            onClick={() => choose("denied")}
          >
            Decline
          </button>
          <button
            type="button"
            className="min-h-11 rounded-xl bg-ivory px-5 py-2.5 text-sm font-semibold text-charcoal"
            onClick={() => choose("granted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
