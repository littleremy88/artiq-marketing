import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { trackAppStoreClick } from "@/lib/analytics";
import { getIosStoreUrl } from "@/lib/appStore";
import { isAppleMobile } from "@/lib/device";

type GetAppLinkProps = {
  button: string;
  page: string;
  className?: string;
  children: ReactNode;
};

export default function GetAppLink({ button, page, className, children }: GetAppLinkProps) {
  const [appleMobile, setAppleMobile] = useState(false);

  useEffect(() => {
    setAppleMobile(isAppleMobile());
  }, []);

  if (appleMobile) {
    return (
      <a
        href={getIosStoreUrl()}
        className={className}
        onClick={() => trackAppStoreClick(page, button)}
        target="_blank"
        rel="noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link to="/download" className={className}>
      {children}
    </Link>
  );
}
