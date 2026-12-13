"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label={`${site.name} home`} className="shrink-0">
          <Image src="/logo.svg" alt={site.name} width={160} height={45} priority />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/80 transition hover:text-volt"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-volt px-5 py-2 text-sm font-semibold text-navy transition hover:bg-white"
          >
            Book a call
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy px-5 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-4 text-white/90"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-full bg-volt py-3 text-center font-semibold text-navy"
          >
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
}
