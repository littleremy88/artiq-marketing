import CertificateBuilder from "@/components/CertificateBuilder";
import PricingCalculator from "@/components/PricingCalculator";
import RichText from "@/components/RichText";
import type { Block } from "@/content/types";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="pt-3 font-display text-xl font-semibold text-ivory md:text-2xl">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-5 marker:text-gold/70">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2 pl-5 marker:text-gold/70">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "steps":
      return (
        <ol className="m-0 list-none space-y-6 p-0">
          {block.items.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[auto_1fr] gap-x-5">
              <span className="font-display text-3xl font-semibold leading-none text-gold/50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ivory">{step.title}</h3>
                <p className="mt-1.5">
                  <RichText text={step.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div>
          <p className="mb-2 text-sm text-ivory/45 md:hidden">Swipe sideways to see every column.</p>
          <div className="overflow-x-auto rounded-xl border border-ivory/10">
            <table className="w-full min-w-[34rem] border-collapse text-left text-[15px]">
              <thead>
                <tr className="bg-charcoal-lift/60 text-ivory">
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-ivory/10 align-top">
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={index} scope="row" className="px-4 py-3 font-semibold text-ivory">
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td key={index} className="px-4 py-3">
                          <RichText text={cell} />
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "callout":
      return (
        <aside className="rounded-xl border border-gold/30 bg-gold/[0.07] px-5 py-4">
          {block.title && (
            <p className="font-display text-lg font-semibold text-ivory">{block.title}</p>
          )}
          <p className={block.title ? "mt-1.5" : undefined}>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case "example":
      return (
        <figure className="m-0 border-l-2 border-gold/60 pl-5">
          <figcaption className="text-xs uppercase tracking-[0.2em] text-gold">
            {block.label}
          </figcaption>
          <blockquote className="m-0 mt-2 italic text-ivory/85">{block.text}</blockquote>
        </figure>
      );
    case "widget":
      return block.widget === "pricing-calculator" ? (
        <PricingCalculator />
      ) : (
        <CertificateBuilder />
      );
  }
}

export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-ivory/75">
      {blocks.map((block, index) => (
        <div key={index} className={block.type === "widget" ? undefined : "max-w-3xl"}>
          <BlockView block={block} />
        </div>
      ))}
    </div>
  );
}
