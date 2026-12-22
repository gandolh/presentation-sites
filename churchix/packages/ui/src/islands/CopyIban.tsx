import { useState } from "react";

/** The older way, for a browser that refuses the clipboard. It reports whether the copy happened. */
function copyThroughTextarea(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "absolute";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    ta.remove();
  }
}

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyThroughTextarea(text);
  }
}

/** Selects the number where the page writes it: the nearest element around the button whose whole text it is. */
function selectOnPage(text: string, from: Element): boolean {
  for (let box = from.parentElement; box; box = box.parentElement) {
    const written = [...box.querySelectorAll("*")].find((el) => el.textContent.trim() === text);
    if (written) {
      window.getSelection()?.selectAllChildren(written);
      return true;
    }
  }
  return false;
}

const LABELS = { idle: "Copiază", copied: "Copiat!", selected: "Selectat. Copiază-l de aici." };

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
  const [result, setResult] = useState<"idle" | "copied" | "selected">("idle");

  async function onCopy(button: HTMLButtonElement) {
    if (await copy(iban)) {
      setResult("copied");
      window.setTimeout(() => setResult("idle"), 2000);
    } else if (selectOnPage(iban, button)) {
      // Stays up: the donor still has to copy it by hand.
      setResult("selected");
    }
  }

  return (
    <button
      type="button"
      onClick={(event) => void onCopy(event.currentTarget)}
      aria-label={label}
      title={label}
      className={
        "inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded border px-5 " +
        "font-body-md text-body-md font-semibold " +
        (result === "selected" ? "py-2 text-center " : "whitespace-nowrap ") +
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
      <span aria-live="polite">{LABELS[result]}</span>
    </button>
  );
}
