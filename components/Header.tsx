"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, useHydrated } from "@/lib/store";
import LogoMark from "./LogoMark";

const NAV = [
  { href: "/customize", label: "Customize" },
  { href: "/gallery", label: "Designs" },
  { href: "/teams", label: "Teams" },
  { href: "/about", label: "About" },
];

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const pairs = useCart().reduce((n, i) => n + i.qty, 0);
  const [open, setOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const count = hydrated ? pairs : 0;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-navy bg-chalk/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Cleated New England, home">
          <LogoMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
          <span className="flex flex-col">
            <span className="display text-[2rem] leading-[0.8] sm:text-4xl">Cleated</span>
            <span className="heading text-[0.8rem] tracking-wide text-buoy sm:text-sm">New England</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex gap-7">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`heading border-b-[3px] pb-0.5 text-xl transition-colors ${active ? "border-buoy" : "border-transparent hover:border-navy"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <span className="hidden lg:block">
            <Link href="/customize" className="btn btn-primary !px-4 !py-2 !text-lg">
              <span>Design yours</span>
            </Link>
          </span>
          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center bg-navy text-chalk transition-colors hover:bg-deep"
            aria-label={`Cart, ${count} ${count === 1 ? "pair" : "pairs"}`}
          >
            <BagIcon />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-chalk bg-buoy px-1 text-xs font-semibold text-white" aria-hidden="true">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h11" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="menu-in border-t-2 border-navy bg-chalk md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href} className="border-b border-fog last:border-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`display flex items-center justify-between py-3 text-4xl ${active ? "text-buoy" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto max-w-6xl px-5 pb-5">
            <Link href="/customize" className="btn btn-primary w-full"><span>Design your pair</span></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
