import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Fields = {
  artist: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  edition: string;
  number: string;
  issued: string;
  statement: string;
};

const initialFields: Fields = {
  artist: "",
  title: "",
  year: "",
  medium: "",
  dimensions: "",
  edition: "Original, one of a kind",
  number: "",
  issued: "",
  statement:
    "I certify that this is an authentic work created by me, and that the details on this certificate are accurate.",
};

const fieldLabels: { key: keyof Fields; label: string; placeholder: string }[] = [
  { key: "artist", label: "Artist name", placeholder: "Your full name" },
  { key: "title", label: "Title of the work", placeholder: "Untitled (Harbor at Dusk)" },
  { key: "year", label: "Year completed", placeholder: "2026" },
  { key: "medium", label: "Medium", placeholder: "Oil on linen" },
  { key: "dimensions", label: "Dimensions", placeholder: "24 × 36 in (61 × 91 cm)" },
  { key: "edition", label: "Edition", placeholder: "Print 3 of 25" },
  { key: "number", label: "Certificate number", placeholder: "2026-014" },
  { key: "issued", label: "Date issued", placeholder: "December 30, 2026" },
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-ivory/15 bg-charcoal px-3 py-2.5 text-base text-ivory outline-none transition placeholder:text-ivory/25 focus:border-gold";

const BLANK = "\u00A0";

function Certificate({ fields }: { fields: Fields }) {
  const rows: [string, string][] = [
    ["Title", fields.title],
    ["Artist", fields.artist],
    ["Year", fields.year],
    ["Medium", fields.medium],
    ["Dimensions", fields.dimensions],
    ["Edition", fields.edition],
    ["Certificate no.", fields.number],
  ];

  return (
    <div className="certificate-sheet bg-[#fbf8f1] p-3 text-[#1c1c1a]">
      <div className="border border-[#1c1c1a] p-1">
        <div className="border border-[#1c1c1a]/50 px-6 py-9 sm:px-10 sm:py-12">
          <p className="text-center text-[11px] uppercase tracking-[0.35em]">
            {fields.artist || "Artist name"}
          </p>
          <p className="mt-4 text-center font-display text-3xl font-semibold tracking-wide sm:text-4xl">
            Certificate of Authenticity
          </p>
          <div className="mx-auto mt-5 h-px w-16 bg-[#1c1c1a]" />

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm sm:text-base">
            {rows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="pt-0.5 text-[11px] uppercase tracking-[0.2em] sm:text-xs">
                  {label}
                </dt>
                <dd className="m-0 min-h-[1.6em] border-b border-[#1c1c1a]/35 pb-1">
                  {value || BLANK}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm leading-relaxed sm:text-base">{fields.statement}</p>

          <div className="mt-14 grid grid-cols-2 gap-8 text-[11px] uppercase tracking-[0.2em] sm:text-xs">
            <div>
              <div className="h-7 border-b border-[#1c1c1a]" />
              <p className="mt-2">Artist signature</p>
            </div>
            <div>
              <div className="flex h-7 items-end border-b border-[#1c1c1a] pb-1 text-sm normal-case tracking-normal sm:text-base">
                {fields.issued || BLANK}
              </div>
              <p className="mt-2">Date issued</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Fill-in certificate of authenticity with a live preview that prints on its own page. */
export default function CertificateBuilder() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [printRoot, setPrintRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setFields((current) =>
      current.issued
        ? current
        : {
            ...current,
            issued: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          }
    );

    // The printable copy lives outside #root so print styles can hide the rest of the site.
    const node = document.createElement("div");
    node.className = "print-sheet";
    document.body.appendChild(node);
    document.body.classList.add("has-print-sheet");
    setPrintRoot(node);

    return () => {
      document.body.classList.remove("has-print-sheet");
      node.remove();
    };
  }, []);

  const update = (key: keyof Fields, value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
      <form
        className="rounded-2xl border border-ivory/10 bg-charcoal-lift/40 p-5 md:p-7"
        onSubmit={(event) => {
          event.preventDefault();
          window.print();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {fieldLabels.map(({ key, label, placeholder }) => (
            <label key={key} className="block text-sm text-ivory/60">
              {label}
              <input
                type="text"
                value={fields[key]}
                placeholder={placeholder}
                onChange={(event) => update(key, event.target.value)}
                className={inputClass}
              />
            </label>
          ))}
          <label className="block text-sm text-ivory/60 sm:col-span-2">
            Statement
            <textarea
              rows={3}
              value={fields.statement}
              onChange={(event) => update("statement", event.target.value)}
              className={inputClass}
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-ivory px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:bg-gold-soft sm:w-auto"
        >
          Print or save as PDF
        </button>
        <p className="mt-3 text-sm leading-relaxed text-ivory/45">
          Nothing you type here is sent anywhere. To save a PDF, choose “Save as PDF” as the
          printer. Leave fields empty to print a blank certificate and fill it in by hand.
        </p>
      </form>

      <div className="overflow-hidden rounded-lg shadow-2xl shadow-black/40">
        <Certificate fields={fields} />
      </div>

      {printRoot && createPortal(<Certificate fields={fields} />, printRoot)}
    </div>
  );
}
