"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/store";
import LogoMark from "./LogoMark";

const NAV = [
  { href: "/customize", label: "Customize" },
  { href: "/gallery", label: "Designs" },
  { href: "/teams", label: "Teams" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const pairs = useCart().reduce((n, i) => n + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-navy bg-chalk">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Cleated New England, home">
          <LogoMark className="h-11 w-11 shrink-0" />
          <span className="flex flex-col">
            <span className="display text-4xl leading-[0.8]">Cleated</span>
            <span className="heading text-sm tracking-wide text-buoy">New England</span>
          </span>
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full gap-6 sm:order-none sm:ml-auto sm:w-auto">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`heading border-b-[3px] pb-0.5 text-xl ${active ? "border-buoy" : "border-transparent hover:border-navy"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/cart" className="btn btn-dark ml-auto !px-4 !py-2 !text-lg sm:ml-0">
          <span>
            Cart<span className="sr-only">, </span> ({pairs}
            <span className="sr-only"> {pairs === 1 ? "pair" : "pairs"}</span>)
          </span>
        </Link>
      </div>
    </header>
  );
}
