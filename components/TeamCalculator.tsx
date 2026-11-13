"use client";

import { useState } from "react";
import { BOOT_TIERS, SEND_IN_PRICE, TEAM_DISCOUNTS } from "@/lib/config";
import { money, teamDiscountPercent } from "@/lib/pricing";

const OPTIONS = [
  { id: "send-in", label: "Players send in their own boots", price: SEND_IN_PRICE },
  ...BOOT_TIERS.map((t) => ({ id: t.id, label: `We supply ${t.name} boots`, price: t.price })),
];

export default function TeamCalculator() {
  const [pairs, setPairs] = useState(16);
  const [option, setOption] = useState(OPTIONS[0].id);
  const price = OPTIONS.find((o) => o.id === option)!.price;
  const percent = teamDiscountPercent(pairs);
  const full = price * pairs;
  const total = full * (1 - percent / 100);
  const next = [...TEAM_DISCOUNTS].reverse().find((d) => pairs < d.minPairs);

  return (
    <div className="border-2 border-navy bg-white p-6 md:p-8">
      <h2 className="heading text-4xl">Price your team order</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <label className="block font-medium">
            Number of pairs: <span className="display text-4xl">{pairs}</span>
            <input type="range" min={1} max={40} value={pairs} onChange={(e) => setPairs(Number(e.target.value))} className="mt-2 block w-full accent-[var(--color-buoy)]" />
          </label>
          <label className="block font-medium">
            Boots
            <select className="field mt-1" value={option} onChange={(e) => setOption(e.target.value)}>
              {OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label} ({money(o.price)} a pair)</option>)}
            </select>
          </label>
        </div>
        <div aria-live="polite">
          <dl className="space-y-2">
            <div className="flex justify-between"><dt>{pairs} x {money(price)}</dt><dd>{money(full)}</dd></div>
            <div className={`flex justify-between font-semibold ${percent ? "text-turf" : "text-slate"}`}>
              <dt>Team discount ({percent}%)</dt><dd>-{money(full - total)}</dd>
            </div>
          </dl>
          <p className="mt-3 flex items-baseline justify-between border-t-2 border-fog pt-3">
            <span className="heading text-2xl">Team total</span>
            <span className="display text-6xl">{money(total)}</span>
          </p>
          <p className="mt-1 text-right text-slate">{money(total / pairs)} per player</p>
          {next && (
            <p className="mt-4 bg-gold/40 p-3 text-sm font-medium">
              {next.minPairs - pairs} more {next.minPairs - pairs === 1 ? "pair" : "pairs"} gets the team {next.percent}% off.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
