"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  useEffect(() => {
    // Event delegation: fire GA4 events on any element with data-track-event attribute
    const handleClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-track-event]");
      if (!el) return;
      const event = el.dataset.trackEvent;
      const label =
        el.dataset.trackLabel ?? el.innerText?.trim().slice(0, 80) ?? "";
      if (event) trackEvent(event, { event_label: label });
    };
    document.addEventListener("click", handleClick, { capture: true });
    return () =>
      document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">{`
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_ID}',{page_path:window.location.pathname});
`}</Script>
    </>
  );
}
