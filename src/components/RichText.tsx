import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const INLINE_MARK = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

const linkClass =
  "text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold";

/** Renders copy that uses `[label](href)` links and `**emphasis**`. */
export default function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_MARK)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));
    const [whole, label, href, strong] = match;

    if (strong !== undefined) {
      nodes.push(
        <strong key={start} className="font-semibold text-ivory">
          {strong}
        </strong>
      );
    } else if (href.startsWith("/")) {
      nodes.push(
        <Link key={start} to={href} className={linkClass}>
          {label}
        </Link>
      );
    } else {
      nodes.push(
        <a key={start} href={href} className={linkClass}>
          {label}
        </a>
      );
    }
    cursor = start + whole.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

/** The same copy with the inline marks removed, for structured data and word counts. */
export const plainText = (text: string): string =>
  text.replace(INLINE_MARK, (_whole, label?: string, _href?: string, strong?: string) =>
    label ?? strong ?? ""
  );
