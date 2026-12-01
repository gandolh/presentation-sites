import { useState } from "react";

interface Props {
  iban: string;
  label?: string;
  className?: string;
  variant?: "outline" | "fill";
  iconClassName?: string;
}

export default function CopyIban({
  iban,
  label = "Copiază IBAN",
  className = "",
  variant = "outline",
  iconClassName = "",
}: Props) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(iban);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = iban;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* give up silently */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={() => void onCopy()}
      aria-label={label}
      title={label}
      className={
        "inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded border px-5 " +
        "font-body-md text-body-md font-semibold whitespace-nowrap " +
        "transition-colors duration-200 " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
        "focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest " +
        (variant === "fill"
          ? "border-transparent bg-primary text-on-primary hover:bg-primary-strong active:bg-primary-strong "
          : "border-outline bg-transparent text-primary hover:bg-surface-container ") +
        className
      }
    >
      <svg
        width={20}
        height={20}
        viewBox="0 -960 960 960"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={iconClassName}
        style={{ flexShrink: 0 }}
      >
        <path d="M300-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300Zm0-60h440v-560H300v560ZM180-80q-24 0-42-18t-18-42v-620h60v620h500v60H180Zm120-180v-560 560Z" />
      </svg>
      <span aria-live="polite">{copied ? "Copiat!" : "Copiază"}</span>
    </button>
  );
}
