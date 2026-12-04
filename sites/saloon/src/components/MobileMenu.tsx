import { useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Drawer, DrawerClose } from "./ui/Drawer";

const links = [
  { href: "#acasa", label: "Acasă" },
  { href: "#despre", label: "Despre" },
  { href: "#servicii", label: "Servicii" },
  { href: "#galerie", label: "Galerie" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
];

const rise =
  "motion-safe:[transition:opacity_420ms_var(--ease-house)_calc(80ms+var(--i)*45ms),translate_420ms_var(--ease-house)_calc(80ms+var(--i)*45ms),color_var(--dur-quick)_var(--ease-house),background-color_var(--dur-base)_var(--ease-house)] group-data-starting-style:translate-y-[10px] group-data-starting-style:opacity-0";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const leftByLink = useRef(false);
  const follow = () => {
    leftByLink.current = true;
    setOpen(false);
  };

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        leftByLink.current = false;
        setOpen(next);
      }}
      title="Meniu de navigare"
      finalFocus={() => !leftByLink.current}
      trigger={
        <button
          type="button"
          aria-label="Deschide meniul"
          className="min-[901px]:hidden inline-flex items-center justify-center w-12 h-12 justify-self-end rounded-full text-on-surface hover:bg-surface-container transition-colors duration-(--dur-quick) ease-(--ease-house)"
        >
          <List size={28} weight="light" aria-hidden="true" />
        </button>
      }
      viewportClassName="fixed inset-0 z-50"
      popupClassName="flex h-full flex-col bg-surface-container-high shadow-(--shadow-card)"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-outline-variant">
        <span className="wordmark text-2xl">Unghii by Ana</span>
        <DrawerClose
          aria-label="Închide meniul"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface hover:bg-surface-container-lowest transition-colors duration-(--dur-quick) ease-(--ease-house)"
        >
          <X size={22} weight="light" aria-hidden="true" />
        </DrawerClose>
      </div>
      <nav className="flex-1 flex flex-col items-center justify-center gap-5 px-6">
        {links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={follow}
            className={`${rise} inline-flex min-h-11 items-center font-display text-[2rem] leading-[2.375rem] text-on-surface no-underline hover:underline underline-offset-4`}
            style={{ "--i": i } as React.CSSProperties}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#programari"
          onClick={follow}
          className={`${rise} btn btn-pill mt-2`}
          style={{ "--i": links.length } as React.CSSProperties}
        >
          Programează-te
        </a>
      </nav>
    </Drawer>
  );
}
