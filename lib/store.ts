"use client";

import { useSyncExternalStore } from "react";
import type { CartItem } from "./pricing";
import { PROMO, type Delivery } from "./config";
import { promoOpen } from "./pricing";

export type Order = {
  number: string;
  placedAt: string;
  items: CartItem[];
  contact: { name: string; email: string; delivery: Delivery; address: string };
  totals: { pairs: number; subtotal: number; promo?: number; promoCode?: string | null; percent: number; discount: number; shipping: number; total: number };
};

const CART_KEY = "cleated-cart";
const ORDER_KEY = "cleated-last-order";
const PROMO_KEY = "cleated-promo";
const EMPTY: CartItem[] = [];

let cart: CartItem[] = EMPTY;
let order: Order | null = null;
let promo: string | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private mode, school filters). The cart still works for this visit.
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const saved = read<CartItem[]>(CART_KEY, EMPTY);
  cart = Array.isArray(saved) ? saved : EMPTY;
  order = read<Order | null>(ORDER_KEY, null);
  const savedPromo = read<string | null>(PROMO_KEY, null);
  promo = savedPromo === PROMO.code && promoOpen() ? savedPromo : null;
}

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setCart(next: CartItem[]) {
  cart = next;
  write(CART_KEY, cart);
  emit();
}

export const cartActions = {
  add(item: CartItem) {
    load();
    setCart([...cart, item]);
  },
  setQty(id: string, qty: number) {
    load();
    const clamped = Math.max(1, Math.min(50, Math.round(qty) || 1));
    setCart(cart.map((i) => (i.id === id ? { ...i, qty: clamped } : i)));
  },
  remove(id: string) {
    load();
    setCart(cart.filter((i) => i.id !== id));
  },
  placeOrder(details: Omit<Order, "number" | "placedAt">) {
    const now = new Date();
    order = { ...details, number: `CNE-${now.getTime().toString().slice(-6)}`, placedAt: now.toISOString() };
    write(ORDER_KEY, order);
    promo = null;
    write(PROMO_KEY, null);
    setCart(EMPTY);
  },
};

export type PromoResult = { ok: boolean; message: string };

export const promoActions = {
  apply(raw: string): PromoResult {
    load();
    const code = raw.trim().toUpperCase();
    if (!code) return { ok: false, message: "Type a code first." };
    if (code !== PROMO.code) return { ok: false, message: `We don't recognize ${code}. Check the spelling and try again.` };
    if (!promoOpen()) return { ok: false, message: `${PROMO.code} ended on ${PROMO.endsLabel}.` };
    promo = code;
    write(PROMO_KEY, promo);
    emit();
    return { ok: true, message: `${PROMO.code} is on: ${PROMO.perk.toLowerCase()} on every new boot matched to your scan.` };
  },
  clear() {
    load();
    promo = null;
    write(PROMO_KEY, null);
    emit();
  },
};

export function usePromo(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return promo;
    },
    () => null,
  );
}

export function useCart(): CartItem[] {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return cart;
    },
    () => EMPTY,
  );
}

export function useLastOrder(): Order | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return order;
    },
    () => null,
  );
}

// True only after hydration, so pages can avoid flashing "empty cart" before storage is read.
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
