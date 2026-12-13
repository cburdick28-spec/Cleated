"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { itemDetails, itemTitle } from "@/components/ItemSummary";
import { BUSINESS, PAYMENTS_LIVE, SHIPPING, type Delivery } from "@/lib/config";
import { cartTotals, money, unitPrice } from "@/lib/pricing";
import { cartActions, useCart, useHydrated, usePromo } from "@/lib/store";

export default function CheckoutPage() {
  const items = useCart();
  const hydrated = useHydrated();
  const router = useRouter();
  const [delivery, setDelivery] = useState<Delivery>("meetup");
  const [placing, setPlacing] = useState(false);
  const promo = usePromo();
  const totals = cartTotals(items, SHIPPING[delivery].price, promo);

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const address = delivery === "ship"
      ? [data.get("street"), data.get("city"), data.get("state"), data.get("zip")].map((v) => String(v ?? "").trim()).filter(Boolean).join(", ")
      : "";
    setPlacing(true);
    cartActions.placeOrder({
      items,
      contact: { name: String(data.get("name") ?? "").trim(), email: String(data.get("email") ?? "").trim(), delivery, address },
      totals,
    });
    router.push("/checkout/confirmed");
  }

  if (!hydrated) return <p className="mx-auto max-w-6xl px-5 py-14 text-slate">Loading checkout...</p>;

  if (items.length === 0 && !placing) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h1 className="display text-6xl md:text-7xl">Checkout</h1>
        <div className="mt-8 border-2 border-navy bg-white p-8">
          <p className="text-xl">Your cart is empty, so there is nothing to check out yet.</p>
          <Link href="/customize" className="btn btn-primary mt-6"><span>Design your pair</span></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Checkout</h1>
      <form onSubmit={placeOrder} className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-10">
          <section className="border-t-[6px] border-navy pt-4">
            <h2 className="heading text-3xl">Your details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block font-medium">Full name<input name="name" required autoComplete="name" className="field mt-1" /></label>
              <label className="block font-medium">Email<input name="email" type="email" required autoComplete="email" className="field mt-1" /></label>
            </div>
          </section>

          <section className="border-t-[6px] border-navy pt-4">
            <h2 className="heading text-3xl">Delivery</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(Object.keys(SHIPPING) as Delivery[]).map((key) => (
                <label key={key} className="flex cursor-pointer items-start gap-3 border-2 border-fog bg-white p-4 has-[:checked]:border-navy">
                  <input type="radio" name="delivery" value={key} checked={delivery === key} onChange={() => setDelivery(key)} className="mt-1.5 h-4 w-4 accent-[var(--color-navy)]" />
                  <span>
                    <span className="flex justify-between gap-4 font-semibold"><span>{SHIPPING[key].label}</span><span>{SHIPPING[key].price ? money(SHIPPING[key].price) : "Free"}</span></span>
                    <span className="block text-sm text-slate">{SHIPPING[key].blurb}</span>
                  </span>
                </label>
              ))}
            </div>
            {delivery === "ship" && (
              <div className="mt-4 grid gap-4 sm:grid-cols-6">
                <label className="block font-medium sm:col-span-6">Street address<input name="street" required autoComplete="street-address" className="field mt-1" /></label>
                <label className="block font-medium sm:col-span-3">City<input name="city" required autoComplete="address-level2" className="field mt-1" /></label>
                <label className="block font-medium sm:col-span-2">State
                  <select name="state" required autoComplete="address-level1" className="field mt-1" defaultValue="">
                    <option value="" disabled>Choose</option>
                    {BUSINESS.states.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <label className="block font-medium sm:col-span-1">ZIP<input name="zip" required inputMode="numeric" pattern="[0-9]{5}" title="5-digit ZIP code" autoComplete="postal-code" className="field mt-1" /></label>
              </div>
            )}
          </section>

          <section className="border-t-[6px] border-navy pt-4">
            <h2 className="heading text-3xl">Payment</h2>
            {PAYMENTS_LIVE ? (
              <p className="mt-4">You will pay securely on the next step.</p>
            ) : (
              <p className="mt-4 border-2 border-gold bg-gold/25 p-4">
                <span className="font-semibold">This is a demo checkout.</span> Cleated New England is a student business project, so we do not ask for a card, no money is taken and nothing ships.
              </p>
            )}
          </section>
        </div>

        <aside className="self-start border-2 border-navy bg-white p-6" aria-live="polite">
          <h2 className="heading text-3xl">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span>
                  <span className="font-semibold">{item.qty} x {itemTitle(item)}</span>
                  <span className="block text-sm text-slate">{itemDetails(item).join(", ")}</span>
                </span>
                <span className="font-semibold">{money(unitPrice(item) * item.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t-2 border-fog pt-3">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(totals.subtotal)}</dd></div>
            {totals.promo > 0 && <div className="flex justify-between font-semibold text-turf"><dt>{totals.promoCode}: free name and number</dt><dd>-{money(totals.promo)}</dd></div>}
            {totals.percent > 0 && <div className="flex justify-between font-semibold text-turf"><dt>Team discount ({totals.percent}%)</dt><dd>-{money(totals.discount)}</dd></div>}
            <div className="flex justify-between"><dt>{SHIPPING[delivery].label}</dt><dd>{totals.shipping ? money(totals.shipping) : "Free"}</dd></div>
          </dl>
          <p className="mt-4 flex items-baseline justify-between border-t-2 border-fog pt-3">
            <span className="heading text-2xl">Total</span>
            <span className="display text-5xl">{money(totals.total)}</span>
          </p>
          <button type="submit" disabled={placing} className="btn btn-primary mt-6 w-full">
            <span>{PAYMENTS_LIVE ? "Continue to payment" : "Place demo order"}</span>
          </button>
          <Link href="/cart" className="mt-4 block text-center font-semibold underline decoration-buoy decoration-2 underline-offset-4">Back to cart</Link>
        </aside>
      </form>
    </div>
  );
}
