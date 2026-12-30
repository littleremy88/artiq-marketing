import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import QRCode from "qrcode";
import { ANDROID_LIVE, getAndroidStoreUrl, getIosStoreUrl } from "@/lib/appStore";
import { trackAppStoreClick } from "@/lib/analytics";
import { revealInitial } from "@/lib/reveal";

export default function Download() {
  const iosUrl = getIosStoreUrl();
  const androidUrl = getAndroidStoreUrl();
  const [qrSvg, setQrSvg] = useState<string>("");

  useEffect(() => {
    QRCode.toString(iosUrl, {
      type: "svg",
      margin: 1,
      width: 196,
      color: { dark: "#1C1C1A", light: "#F3EBDD" },
    }).then(setQrSvg);
  }, [iosUrl]);

  return (
    <div className="pt-24">
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(184,154,90,0.16), transparent 55%), #1C1C1A",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
          <motion.div
            initial={revealInitial({ opacity: 0, y: 18 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl font-semibold tracking-wide text-ivory md:text-5xl">
              Get Artiq Gallery
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ivory/60">
              The full gallery experience — feed, collecting, messaging, and
              selling — lives in the Artiq Gallery app for iPhone and iPad.
            </p>

            <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <a
                href={iosUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackAppStoreClick("/download", "download-app-store")}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ivory px-8 py-4 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
              >
                Download on the App Store
              </a>
              {ANDROID_LIVE && androidUrl ? (
                <a
                  href={androidUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ivory/25 px-8 py-4 text-sm font-semibold text-ivory transition hover:border-ivory/50"
                >
                  Get it on Google Play
                </a>
              ) : null}
            </div>

            <div className="mx-auto mt-12 hidden max-w-xs flex-col items-center md:flex">
              <div
                className="rounded-2xl bg-ivory p-3"
                aria-hidden={!qrSvg}
                dangerouslySetInnerHTML={qrSvg ? { __html: qrSvg } : undefined}
              />
              <p className="mt-4 text-base text-ivory/60">
                Scan to open Artiq Gallery on the App Store.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
