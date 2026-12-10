"use client";

import { useState } from "react";
import Link from "next/link";
import Cleat from "./Cleat";
import { DESIGNS } from "@/lib/config";

const PICKS = DESIGNS.slice(0, 5);

export default function HeroCleat() {
  const [active, setActive] = useState(PICKS[0]);
  const [number, setNumber] = useState("10");
  return (
    <div>
      {/* The pitch: slanted like the Cleated badge, with the heel number huge behind the boot. */}
      <div
        className="stage-turf relative overflow-hidden px-6 pb-6 pt-10 sm:px-10"
        style={{ clipPath: "polygon(5% 0, 100% 0, 95% 100%, 0 100%)" }}
      >
        <div className="stage-chalk pointer-events-none absolute inset-x-0 bottom-0 h-1/2" aria-hidden="true" />
        <p
          className="ghost-number number-in pointer-events-none absolute -top-2 right-[6%] text-[clamp(10rem,24vw,19rem)]"
          aria-hidden="true"
        >
          {number || "00"}
        </p>
        <div className="cleat-in relative">
          <Cleat
            colors={active.colors}
            number={number}
            className="w-full drop-shadow-[0_14px_18px_rgba(10,26,53,0.35)]"
            title={`Cleat in the ${active.name} colorway${number ? `, number ${number} on the heel` : ""}`}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <fieldset className="flex flex-wrap items-center gap-3">
          <legend className="sr-only">Try a colorway</legend>
          {PICKS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setActive(d)}
              aria-pressed={active.id === d.id}
              aria-label={d.name}
              title={d.name}
              className={`h-10 w-10 -skew-x-6 border-2 transition-transform ${active.id === d.id ? "scale-110 border-gold shadow-[4px_4px_0_var(--color-gold)]" : "border-chalk/60 hover:scale-105 hover:border-chalk"}`}
              style={{ background: `linear-gradient(115deg, ${d.colors.upper} 0 58%, ${d.colors.accent} 58%)` }}
            />
          ))}
        </fieldset>
        <label className="ml-auto flex items-center gap-2 font-medium text-chalk/90">
          Your number
          <input
            inputMode="numeric"
            value={number}
            onChange={(e) => setNumber(e.target.value.replace(/\D/g, "").slice(0, 2))}
            placeholder="10"
            aria-describedby="hero-number-hint"
            className="field !w-16 !border-chalk/40 !bg-deep text-center !text-chalk focus-visible:!border-gold"
          />
        </label>
      </div>
      <p id="hero-number-hint" className="sr-only">Shows on the heel of the boot preview.</p>
      <p className="mt-4 text-chalk/80" aria-live="polite">
        <span className="font-semibold text-chalk">{active.name}.</span> {active.story}{" "}
        <Link
          href={`/customize?preset=${active.id}${number ? `&number=${number}` : ""}`}
          className="font-semibold text-gold underline decoration-2 underline-offset-4 hover:text-chalk"
        >
          Start from this one
        </Link>
      </p>
    </div>
  );
}
