"use client";

import Link from "next/link";
import Cleat from "@/components/Cleat";
import { itemDetails, itemTitle } from "@/components/ItemSummary";
import { TEAM_DISCOUNTS } from "@/lib/config";
import { cartTotals, money, unitPrice } from "@/lib/pricing";
import { cartActions, useCart, useHydrated, usePromo } from "@/lib/store";
import PromoField from "@/components/PromoField";

export default function CartPage() {
  const items = useCart();
  const hydrated = useHydrated();
  const promo = usePromo();
  const totals = cartTotals(items, 0, promo);
  const nextTier = [...TEAM_DISCOUNTS].reverse().find((d) => totals.pairs < d.minPairs);

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Your cart</h1>

      {!hydrated ? (
        <p className="mt-8 text-slate">Loading your cart...</p>
      ) : items.length === 0 ? (
        <div className="mt-8 border-2 border-navy bg-white p-8">
          <p className="text-xl">Nothing in here yet. Design a pair and it will show up in your cart.</p>
          <Link href="/customize" className="btn btn-primary mt-6"><span>Design your pair</span></Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="grid gap-4 border-2 border-navy bg-white p-4 sm:grid-cols-[180px_1fr]">
                <Cleat colors={item.colors} name={item.name} number={item.number} className="w-full self-center" title="Your design" />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="heading text-2xl">{itemTitle(item)}</h2>
                    <p className="font-semibold">{money(unitPrice(item) * item.qty)}</p>
                  </div>
                  <p className="mt-1 text-slate">{itemDetails(item).join(", ")}</p>
                  {item.notes && <p className="mt-1 text-sm text-slate">Notes: {item.notes}</p>}
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 font-medium">
                      Pairs
                      <input type="number" min={1} max={50} value={item.qty} onChange={(e) => cartActions.setQty(item.id, Number(e.target.value))} className="field !w-20" />
                    </label>
                    <span className="text-slate">{money(unitPrice(item))} each</span>
                    <button type="button" onClick={() => cartActions.remove(item.id)} className="ml-auto font-semibold underline decoration-buoy decoration-2 underline-offset-4">
                      Remove<span className="sr-only"> {itemTitle(item)}</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="self-start border-2 border-navy bg-white p-6" aria-live="polite">
            <h2 className="heading text-3xl">Summary</h2>
            <dl className="mt-4 space-y-2">
              <div className="flex justify-between"><dt>{totals.pairs} {totals.pairs === 1 ? "pair" : "pairs"}</dt><dd className="font-semibold">{money(totals.subtotal)}</dd></div>
              {totals.promo > 0 && (
                <div className="flex justify-between font-semibold text-turf"><dt>{totals.promoCode}: free name and number</dt><dd>-{money(totals.promo)}</dd></div>
              )}
              {totals.percent > 0 && (
                <div className="flex justify-between font-semibold text-turf"><dt>Team discount ({totals.percent}%)</dt><dd>-{money(totals.discount)}</dd></div>
              )}
              <div className="flex justify-between text-slate"><dt>Delivery</dt><dd>Chosen at checkout</dd></div>
            </dl>
            <p className="mt-4 flex items-baseline justify-between border-t-2 border-fog pt-3">
              <span className="heading text-2xl">Total</span>
              <span className="display text-5xl">{money(totals.total)}</span>
            </p>
            <PromoField />
            {promo && totals.promo === 0 && (
              <p className="mt-2 text-sm text-slate">The code takes the name and number off new boots we match to your scan. Add a name or number to a supplied pair to use it.</p>
            )}
            {nextTier && totals.pairs >= 5 && (
              <p className="mt-3 bg-gold/40 p-3 text-sm font-medium">
                Add {nextTier.minPairs - totals.pairs} more {nextTier.minPairs - totals.pairs === 1 ? "pair" : "pairs"} to save {nextTier.percent}% on the whole order.
              </p>
            )}
            <Link href="/checkout" className="btn btn-primary mt-6 w-full"><span>Check out</span></Link>
            <Link href="/customize" className="mt-4 block text-center font-semibold underline decoration-buoy decoration-2 underline-offset-4">Design another pair</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
