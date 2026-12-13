"use client";

import Link from "next/link";
import Cleat from "@/components/Cleat";
import { itemDetails, itemTitle } from "@/components/ItemSummary";
import { BUSINESS, PAYMENTS_LIVE, SHIPPING } from "@/lib/config";
import { money, unitPrice } from "@/lib/pricing";
import { useHydrated, useLastOrder } from "@/lib/store";

export default function ConfirmedPage() {
  const order = useLastOrder();
  const hydrated = useHydrated();

  if (!hydrated) return <p className="mx-auto max-w-4xl px-5 py-14 text-slate">Loading your order...</p>;

  if (!order) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-14">
        <h1 className="display text-6xl">No order found</h1>
        <p className="mt-4 text-xl text-slate">We could not find a recent order on this device. Design a pair to place one.</p>
        <Link href="/customize" className="btn btn-primary mt-6"><span>Design your pair</span></Link>
      </div>
    );
  }

  const rush = order.items.some((i) => i.rush);
  return (
    <div className="mx-auto max-w-4xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">{PAYMENTS_LIVE ? "Order placed" : "Demo order placed"}</h1>
      <p className="mt-4 text-xl">
        Thanks, {order.contact.name.split(" ")[0] || "player"}. Your order number is <span className="font-semibold">{order.number}</span>.
      </p>
      {!PAYMENTS_LIVE && (
        <p className="mt-4 border-2 border-gold bg-gold/25 p-4">
          This was a demo, so no payment was taken, no email was sent and nothing will ship. On the real store, a confirmation would go to {order.contact.email} and your boots would be ready in about {rush ? BUSINESS.rushTurnaround : BUSINESS.turnaround}.
        </p>
      )}

      <ul className="mt-8 space-y-4">
        {order.items.map((item) => (
          <li key={item.id} className="grid items-center gap-4 border-2 border-navy bg-white p-4 sm:grid-cols-[160px_1fr_auto]">
            <Cleat colors={item.colors} name={item.name} number={item.number} className="w-full" title="Your design" />
            <div>
              <h2 className="heading text-2xl">{item.qty} x {itemTitle(item)}</h2>
              <p className="text-slate">{itemDetails(item).join(", ")}</p>
            </div>
            <p className="font-semibold">{money(unitPrice(item) * item.qty)}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-6 max-w-sm space-y-2">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(order.totals.subtotal)}</dd></div>
        {!!order.totals.promo && <div className="flex justify-between font-semibold text-turf"><dt>{order.totals.promoCode}: free name and number</dt><dd>-{money(order.totals.promo)}</dd></div>}
        {order.totals.percent > 0 && <div className="flex justify-between font-semibold text-turf"><dt>Team discount ({order.totals.percent}%)</dt><dd>-{money(order.totals.discount)}</dd></div>}
        <div className="flex justify-between"><dt>{SHIPPING[order.contact.delivery].label}</dt><dd>{order.totals.shipping ? money(order.totals.shipping) : "Free"}</dd></div>
        <div className="flex items-baseline justify-between border-t-2 border-navy pt-2"><dt className="heading text-2xl">Total</dt><dd className="display text-4xl">{money(order.totals.total)}</dd></div>
      </dl>
      {order.contact.address && <p className="mt-4 text-slate">Shipping to {order.contact.address}.</p>}

      <Link href="/customize" className="btn btn-dark mt-10"><span>Design another pair</span></Link>
    </div>
  );
}
