import type { Metadata } from "next";
import Link from "next/link";
import Cleat from "@/components/Cleat";
import TeamCalculator from "@/components/TeamCalculator";
import { ADDONS, DESIGNS, TEAM_DISCOUNTS } from "@/lib/config";
import { money } from "@/lib/pricing";

export const metadata: Metadata = { title: "Team orders" };

const SQUAD = [
  { name: "Reyes", number: "9" },
  { name: "Okafor", number: "4" },
  { name: "Sullivan", number: "17" },
];

export default function Teams() {
  const design = DESIGNS.find((d) => d.id === "pitch")!;
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Team orders</h1>
      <p className="mt-4 max-w-2xl text-xl text-slate">
        One design for the whole squad, with each player&apos;s own name, number and size. Built for club, high school and town teams.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {SQUAD.map((p) => (
          <div key={p.name} className="border-2 border-navy bg-white p-3">
            <Cleat colors={design.colors} name={p.name} number={p.number} className="w-full" title={`Team design for ${p.name}, number ${p.number}`} />
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[...TEAM_DISCOUNTS].reverse().map((d) => (
          <div key={d.minPairs} className="border-t-[6px] border-navy pt-4">
            <p className="display text-7xl text-buoy">{d.percent}% off</p>
            <p className="mt-1 text-xl">{d.minPairs} pairs or more</p>
          </div>
        ))}
        <div className="border-t-[6px] border-navy pt-4">
          <p className="heading text-3xl">How a team order runs</p>
          <p className="mt-2 text-slate">
            Design one pair, set the number of pairs, and check out. The discount applies on its own. We then email you for the roster of sizes, names and numbers. Names and numbers are {money(ADDONS.nameNumber.price)} a pair.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <TeamCalculator />
      </div>

      <Link href={`/customize?preset=${design.id}`} className="btn btn-primary mt-10"><span>Design the team boot</span></Link>
    </div>
  );
}
