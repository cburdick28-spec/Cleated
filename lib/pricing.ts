import { ADDONS, BOOT_TIERS, PROMO, SEND_IN_PRICE, TEAM_DISCOUNTS, type CleatColors, type GroundId, type Mode, type TierId } from "./config";

export type CartItem = {
  id: string;
  mode: Mode;
  tier: TierId;
  bootModel: string; // send-in only: what boot the customer is mailing us
  size: string;
  ground: GroundId;
  colors: CleatColors;
  name: string;
  number: string;
  artwork: boolean;
  rush: boolean;
  notes: string;
  qty: number;
};

export type PriceLine = { label: string; amount: number };

export function priceLines(item: Pick<CartItem, "mode" | "tier" | "name" | "number" | "artwork" | "rush">): PriceLine[] {
  const lines: PriceLine[] = [];
  if (item.mode === "send-in") {
    lines.push({ label: "Customize your own pair", amount: SEND_IN_PRICE });
  } else {
    const tier = BOOT_TIERS.find((t) => t.id === item.tier) ?? BOOT_TIERS[0];
    lines.push({ label: `${tier.name} boot, customized`, amount: tier.price });
  }
  if (item.name.trim() || item.number.trim()) lines.push({ label: ADDONS.nameNumber.label, amount: ADDONS.nameNumber.price });
  if (item.artwork) lines.push({ label: ADDONS.artwork.label, amount: ADDONS.artwork.price });
  if (item.rush) lines.push({ label: ADDONS.rush.label, amount: ADDONS.rush.price });
  return lines;
}

export function unitPrice(item: Parameters<typeof priceLines>[0]): number {
  return priceLines(item).reduce((sum, l) => sum + l.amount, 0);
}

export function teamDiscountPercent(pairs: number): number {
  return TEAM_DISCOUNTS.find((d) => pairs >= d.minPairs)?.percent ?? 0;
}

// True while the campaign code is running.
export function promoOpen(now = new Date()): boolean {
  return now.getTime() < new Date(PROMO.endsAt).getTime();
}

// What the campaign code takes off one pair: the name and number add-on, on new boots we supply.
export function promoPerPair(item: Pick<CartItem, "mode" | "name" | "number">): number {
  if (item.mode !== "supplied") return 0;
  return item.name.trim() || item.number.trim() ? ADDONS.nameNumber.price : 0;
}

export function cartTotals(items: CartItem[], shipping = 0, promoCode: string | null = null) {
  const pairs = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + unitPrice(i) * i.qty, 0);
  const promo = promoCode ? items.reduce((sum, i) => sum + promoPerPair(i) * i.qty, 0) : 0;
  const percent = teamDiscountPercent(pairs);
  // The team discount applies to what is left after the code.
  const discount = Math.round((subtotal - promo) * percent) / 100;
  const total = subtotal - promo - discount + (pairs > 0 ? shipping : 0);
  return { pairs, subtotal, promo, promoCode: promo > 0 ? promoCode : null, percent, discount, shipping: pairs > 0 ? shipping : 0, total };
}

export function money(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
}
