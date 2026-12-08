import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, SEND_IN_CHECKLIST, SEND_IN_PACKING, SEND_IN_PRICE, SEND_IN_STEPS, SHIPPING } from "@/lib/config";
import { money } from "@/lib/pricing";

export const metadata: Metadata = { title: "Send in your pair" };

export default function SendIn() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Send in your pair</h1>
      <p className="mt-4 max-w-2xl text-xl text-slate">
        Keep the boots that already fit. You send them to us, we paint and seal your design, and they come back looking like nobody else&apos;s. {money(SEND_IN_PRICE)} per pair before add-ons.
      </p>

      <ol className="mt-12 grid gap-8 md:grid-cols-4">
        {SEND_IN_STEPS.map((step, i) => (
          <li key={step.title} className="border-t-[6px] border-navy pt-4">
            <p className="display text-5xl text-buoy" aria-hidden="true">{i + 1}</p>
            <h2 className="heading mt-2 text-2xl">{step.title}</h2>
            <p className="mt-2 text-slate">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <section className="border-2 border-navy bg-white p-7">
          <h2 className="heading text-3xl">Mail them in</h2>
          <p className="mt-2 text-slate">
            The mailing address is sent by email after you order, along with your order number to put in the box. You pay to ship them to us. Getting them back is {SHIPPING.ship.label.toLowerCase()} at a flat {money(SHIPPING.ship.price)}, or free if you pick them up.
          </p>
        </section>
        <section className="border-2 border-navy bg-white p-7">
          <h2 className="heading text-3xl">Hand them over</h2>
          <p className="mt-2 text-slate">
            Live nearby? Pick {SHIPPING.meetup.label.toLowerCase()} at checkout. We email you a time and a public spot, like a field or a school parking lot, for drop-off and again for pickup. No shipping cost either way.
          </p>
        </section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="bg-navy p-7 text-chalk">
          <h2 className="heading text-3xl text-gold">What to include</h2>
          <ul className="mt-4 space-y-2">
            {SEND_IN_CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3"><span className="text-gold" aria-hidden="true">✓</span>{item}</li>
            ))}
          </ul>
        </section>
        <section className="bg-navy p-7 text-chalk">
          <h2 className="heading text-3xl text-gold">Packing tips</h2>
          <ul className="mt-4 space-y-2">
            {SEND_IN_PACKING.map((item) => (
              <li key={item} className="flex gap-3"><span className="text-gold" aria-hidden="true">→</span>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-8 max-w-2xl text-slate">
        Turnaround starts when your boots arrive, usually {BUSINESS.turnaround}. If we find damage that would stop the paint from lasting, we email you before doing any work and you choose whether to go ahead or get them back with a full refund of the custom work.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/customize" className="btn btn-primary"><span>Design your pair</span></Link>
        <Link href="/returns" className="btn btn-ghost"><span>Refunds and returns</span></Link>
      </div>
    </div>
  );
}
