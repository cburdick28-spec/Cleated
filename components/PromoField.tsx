"use client";

import { useState } from "react";
import { promoActions, usePromo } from "@/lib/store";

// The promo code box in the cart. A code applied on the campaign page shows here already.
export default function PromoField() {
  const active = usePromo();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  if (active) {
    return (
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-2 border-turf bg-turf/10 px-3 py-2">
        <p className="text-sm font-semibold text-turf">Code {active} applied</p>
        <button type="button" onClick={() => { promoActions.clear(); setResult(null); }} className="text-sm font-semibold underline decoration-buoy decoration-2 underline-offset-4">
          Remove<span className="sr-only"> code {active}</span>
        </button>
      </div>
    );
  }

  return (
    <form
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        setResult(promoActions.apply(value));
      }}
    >
      <label htmlFor="promo" className="font-medium">Promo code</label>
      <div className="mt-1 flex gap-2">
        <input id="promo" className="field uppercase" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" maxLength={20} />
        <button type="submit" className="border-2 border-navy px-4 font-semibold hover:bg-navy hover:text-chalk">Apply</button>
      </div>
      {result && !result.ok && <p role="alert" className="mt-2 text-sm font-semibold text-buoy">{result.message}</p>}
    </form>
  );
}
