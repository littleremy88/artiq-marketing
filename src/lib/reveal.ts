/**
 * Fade-in starts at opacity 0, which hides text when JavaScript has not run.
 * Skip the hidden start during prerender and while hydrating that HTML.
 */
export function revealInitial<T extends Record<string, unknown>>(hidden: T): false | T {
  if (typeof window === "undefined") return false;
  const root = document.getElementById("root");
  if (root && root.childNodes.length > 0) return false;
  return hidden;
}
