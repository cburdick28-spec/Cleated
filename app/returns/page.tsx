import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = { title: "Refunds and returns" };

const POLICY = [
  {
    title: "Before we start painting",
    body: "Changed your mind? Cancel any time before work begins and you get a full refund. We email you before we start, so you always know where your order stands.",
  },
  {
    title: "After we start",
    body: "Every pair is made to order with your colors, name and number, so we cannot take back a finished custom pair just because you changed your mind.",
  },
  {
    title: "If we get it wrong",
    body: "Wrong colors, a misspelled name, the wrong number or paint that fails in the first 30 days of normal play? We fix it for free, or refund the custom work if we cannot fix it.",
  },
  {
    title: "If a supplied boot does not fit",
    body: "Tell us within 7 days of getting them, worn indoors only. We redo your design on a new boot in the right size and charge you only for the new boot, not the custom work again. Check the size guide before you order to avoid this.",
  },
  {
    title: "Your boots in our care",
    body: "If we damage a pair you sent in, we replace it with the same or a similar model and still do your design. Insure valuable boots when you mail them to us, since we cannot cover loss in transit before they arrive.",
  },
  {
    title: "How refunds work",
    body: "Refunds go back to the original payment method within 5 to 10 business days of us approving them. Shipping costs are not refunded unless the mistake was ours.",
  },
];

export default function Returns() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Refunds and returns</h1>
      <p className="mt-4 max-w-2xl text-xl text-slate">
        Custom work cannot be resold, so our policy is simple: we make it right when the mistake is ours, and you can cancel for free until the paint goes on.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {POLICY.map((item) => (
          <section key={item.title} className="border-2 border-navy bg-white p-6">
            <h2 className="heading text-3xl">{item.title}</h2>
            <p className="mt-2 text-slate">{item.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 bg-gold p-6 text-deep">
        <h2 className="heading text-3xl">Start a return or a fix</h2>
        <p className="mt-2">
          Email <a href={`mailto:${BUSINESS.email}`} className="font-semibold underline underline-offset-4">{BUSINESS.email}</a> with your order number and a photo of the problem. We reply within 2 business days.
        </p>
      </div>

      <p className="mt-6 text-sm text-slate">
        Cleated New England is a student business project, so this policy is an example of how the business would run. Questions about sizing first? Read the <Link href="/sizing" className="font-semibold underline decoration-buoy decoration-2 underline-offset-4">size guide</Link>.
      </p>
    </div>
  );
}
