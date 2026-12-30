import { createContext, useContext, useEffect } from "react";
import { applySeo, type SeoProps } from "@/seo/head";

/** Set while prerendering so the build can read the head tags of the page it rendered. */
export const SeoCollectorContext = createContext<{ current: SeoProps | null } | null>(null);

export default function Seo(props: SeoProps) {
  const collector = useContext(SeoCollectorContext);
  if (collector) collector.current = props;

  const serialized = JSON.stringify(props);
  useEffect(() => {
    applySeo(JSON.parse(serialized) as SeoProps);
  }, [serialized]);

  return null;
}
