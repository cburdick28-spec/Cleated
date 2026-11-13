"use client";

import { useState } from "react";
import Link from "next/link";
import Cleat from "./Cleat";
import { DESIGNS } from "@/lib/config";

const PICKS = DESIGNS.slice(0, 5);

export default function HeroCleat() {
  const [active, setActive] = useState(PICKS[0]);
  return (
    <div>
      <div className="cleat-in">
        <Cleat colors={active.colors} number="10" className="w-full drop-shadow-[0_18px_0_rgba(16,38,74,0.06)]" title={`Cleat in the ${active.name} colorway`} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className="mr-1 font-medium">Try a colorway</p>
        {PICKS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setActive(d)}
            aria-pressed={active.id === d.id}
            aria-label={d.name}
            title={d.name}
            className={`h-10 w-10 -skew-x-6 border-2 border-navy transition-transform ${active.id === d.id ? "scale-110 shadow-[4px_4px_0_var(--color-navy)]" : "hover:scale-105"}`}
            style={{ background: `linear-gradient(115deg, ${d.colors.upper} 0 58%, ${d.colors.accent} 58%)` }}
          />
        ))}
      </div>
      <p className="mt-4 text-slate">
        <span className="font-semibold text-navy">{active.name}.</span> {active.story}{" "}
        <Link href={`/customize?preset=${active.id}`} className="font-semibold text-navy underline decoration-buoy decoration-2 underline-offset-4">
          Start from this one
        </Link>
      </p>
    </div>
  );
}
