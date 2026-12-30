import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applySeo } from "@/seo/applySeo";
import { getPageSeo } from "@/seo/pages";

export default function PageSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(getPageSeo(pathname));
  }, [pathname]);

  return null;
}
