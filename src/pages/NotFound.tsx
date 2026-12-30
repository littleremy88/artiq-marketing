import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="pt-24">
      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
        <p className="font-display text-sm tracking-[0.2em] text-gold">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-wide text-ivory md:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ivory/60">
          That address is not a page on Artiq. Try one of these instead.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft"
          >
            Home
          </Link>
          <Link
            to="/how-it-works"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
          >
            How it works
          </Link>
          <Link
            to="/download"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ivory/25 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
          >
            Download
          </Link>
        </div>
      </section>
    </div>
  );
}
