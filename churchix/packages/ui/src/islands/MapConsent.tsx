import { useState } from "react";

const CONTROL =
  "inline-flex min-h-12 items-center justify-center rounded border px-5 font-body-md text-body-md font-semibold " +
  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest ";

// Outside the component, so React calls it once, when the map appears: the button that had the focus is gone.
function takeFocus(map: HTMLIFrameElement | null) {
  map?.focus();
}

interface Props {
  src: string;
  href: string;
  title: string;
}

/** Google's map, asked for only on a click. The choice isn't kept, so a reload asks again. */
export default function MapConsent({ src, href, title }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative grid h-full min-h-[320px] w-full place-items-center px-5 py-6">
      {/* Stays in the layout once the map is there, so the box keeps its height at any width and text size. */}
      <div className={"flex max-w-[28rem] flex-col items-center gap-4 text-center" + (loaded ? " invisible" : "")}>
        <svg
          width={32}
          height={32}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-secondary-strong"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <p className="m-0 font-body-md text-body-md text-on-surface-variant">
          Harta Google nu se încarcă automat, ca să vă protejăm confidențialitatea.{" "}
          <span className="noscript:hidden">
            Dacă apăsați „Încarcă harta”, Google primește adresa dumneavoastră IP și poate salva{" "}
            <span className="whitespace-nowrap">cookie-uri</span> în browser.
          </span>
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className={
              CONTROL +
              "border-transparent bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong " +
              "noscript:hidden"
            }
          >
            Încarcă harta
          </button>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={CONTROL + "border-outline bg-transparent text-primary no-underline hover:bg-surface-container"}
          >
            Deschide în Google Maps
          </a>
        </div>
      </div>
      {loaded && (
        <iframe
          ref={takeFocus}
          className="absolute inset-0 h-full w-full border-0"
          src={src}
          title={title}
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
