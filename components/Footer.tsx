import Link from "next/link";
import { BUSINESS } from "@/lib/config";
import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy text-chalk">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3"><LogoMark className="h-14 w-14" shape="#F5F6F1" letter="#10264A" /><span className="display text-5xl">Cleated</span></p>
          <p className="mt-3 max-w-sm text-chalk/80">
            Custom soccer cleats for players and teams in {BUSINESS.states.slice(0, -1).join(", ")} and {BUSINESS.states.at(-1)}.
          </p>
        </div>
        <div>
          <h2 className="heading text-xl text-gold">Shop</h2>
          <ul className="mt-3 space-y-1.5">
            <li><Link className="hover:underline" href="/customize">Design a pair</Link></li>
            <li><Link className="hover:underline" href="/gallery">Browse designs</Link></li>
            <li><Link className="hover:underline" href="/teams">Team orders</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="heading text-xl text-gold">Help</h2>
          <ul className="mt-3 space-y-1.5">
            <li><Link className="hover:underline" href="/about#faq">Questions and answers</Link></li>
            <li><Link className="hover:underline" href="/about#area">Where we deliver</Link></li>
            <li><Link className="hover:underline" href="/send-in">Sending in your pair</Link></li>
            <li><Link className="hover:underline" href="/sizing">Size guide</Link></li>
            <li><Link className="hover:underline" href="/returns">Refunds and returns</Link></li>
            <li><a className="hover:underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-chalk/20 px-5 py-4 text-center text-sm text-chalk/70">
        Cleated New England is a student business project. Prices and timelines are examples.
      </p>
    </footer>
  );
}
