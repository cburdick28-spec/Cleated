import Link from "next/link";
import { BUSINESS } from "@/lib/config";
import LogoMark from "./LogoMark";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/customize", label: "Design a pair" },
      { href: "/gallery", label: "Browse designs" },
      { href: "/teams", label: "Team orders" },
      { href: "/#pricing", label: "Prices" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/send-in", label: "Sending in your pair" },
      { href: "/sizing", label: "Size guide" },
      { href: "/returns", label: "Refunds and returns" },
      { href: "/about#faq", label: "Questions and answers" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Cleated" },
      { href: "/about#mission", label: "Mission and values" },
      { href: "/about#area", label: "Where we deliver" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-deep text-chalk">
      <div className="h-2 bg-[linear-gradient(90deg,var(--color-buoy)_0_33%,var(--color-gold)_33%_66%,var(--color-turf)_66%)]" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Cleated New England, home">
            <LogoMark className="h-14 w-14" shape="#F5F6F1" letter="#10264A" />
            <span className="flex flex-col">
              <span className="display text-5xl leading-[0.8]">Cleated</span>
              <span className="heading text-base tracking-wide text-gold">New England</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-chalk/75">
            Soccer boots matched to your feet from a 3D scan, then customized by hand for players and teams across the Northeast.
          </p>
          <p className="mt-6 font-medium">Questions or a team idea?</p>
          <a href={`mailto:${BUSINESS.email}`} className="break-all text-gold underline decoration-2 underline-offset-4 hover:text-chalk">{BUSINESS.email}</a>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="heading text-xl text-gold">{col.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link className="text-chalk/85 hover:text-chalk hover:underline" href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-chalk/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-sm text-chalk/65">
          <p>© 2026 Cleated New England</p>
          <p>A student business project. Checkout is a demo and prices are examples.</p>
        </div>
      </div>
    </footer>
  );
}
