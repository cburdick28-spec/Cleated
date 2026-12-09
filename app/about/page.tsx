import type { Metadata } from "next";
import Link from "next/link";
import { ADDONS, BUSINESS, SEND_IN_PRICE, SHIPPING } from "@/lib/config";
import { money } from "@/lib/pricing";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  { name: "One of one", body: "Every pair is designed by the player who wears it." },
  { name: "Local first", body: "We only serve the Northeast, so delivery is fast and often in person." },
  { name: "Built to play", body: "Prepped, painted and sealed for real games. If we get a design wrong, we fix it free." },
  { name: "Team spirit", body: "Team pricing so a whole squad can wear one look." },
];

const FAQ = [
  { q: "How long does an order take?", a: `Most pairs are ready in ${BUSINESS.turnaround}. A rush order takes ${BUSINESS.rushTurnaround} and costs ${money(ADDONS.rush.price)} extra.` },
  { q: "Can I send in boots I have already worn?", a: `Yes. Clean them first and make sure the upper is not cracked or peeling. Sending in your own pair costs ${money(SEND_IN_PRICE)} before add-ons.` },
  { q: "Will the design hold up in a real game?", a: "Each pair is prepped, painted with flexible leather and synthetic paint, and sealed. Normal scuffs happen, like on any boot, so we include care steps with every order." },
  { q: "How do I get my boots?", a: `${SHIPPING.meetup.label} is free and arranged by email. ${SHIPPING.ship.label} is a flat ${money(SHIPPING.ship.price)} anywhere we deliver.` },
  { q: "Can I return a custom pair?", a: "You can cancel for a full refund until we start painting. After that, custom pairs are made to order, so we cannot take them back, but if we get your design wrong, we fix it for free. The refunds and returns page has the details." },
  { q: "Do you take orders from outside the Northeast?", a: "Not right now. Staying local keeps delivery fast and lets us meet customers in person." },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">About Cleated</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-2xl space-y-4 text-xl">
          <p>
            Every team in the league buys from the same few boot releases, so half the field ends up wearing the same pair. Cleated New England exists so your boots look like nobody else&apos;s.
          </p>
          <p className="text-slate">
            You design the colorway, we do the work by hand, and because we only serve the Northeast, your pair gets to you fast. Often we hand it over in person.
          </p>
        </div>
        <div className="self-start border-2 border-navy bg-white p-6">
          <h2 className="heading text-3xl">Get in touch</h2>
          <p className="mt-2 text-slate">Questions about an order, a team deal or an idea that does not fit the designer?</p>
          <a href={`mailto:${BUSINESS.email}`} className="mt-3 block break-all font-semibold underline decoration-buoy decoration-2 underline-offset-4">{BUSINESS.email}</a>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="display text-5xl">What we stand for</h2>
        <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <li key={v.name} className="border-t-[6px] border-navy pt-4">
              <h3 className="heading text-3xl text-buoy">{v.name}</h3>
              <p className="mt-2 text-slate">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="area" className="mt-16 scroll-mt-28">
        <h2 className="display text-5xl">Where we deliver</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {BUSINESS.states.map((s) => (
            <li key={s} className="heading -skew-x-6 border-2 border-navy bg-white px-4 py-2 text-xl">{s}</li>
          ))}
        </ul>
      </section>

      <section id="faq" className="mt-16 scroll-mt-28">
        <h2 className="display text-5xl">Questions and answers</h2>
        <div className="mt-6 max-w-3xl divide-y-2 divide-fog border-y-2 border-navy">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="display text-3xl text-buoy transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Link href="/customize" className="btn btn-primary mt-12"><span>Design your pair</span></Link>
    </div>
  );
}
