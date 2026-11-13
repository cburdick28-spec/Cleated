import Link from "next/link";
import HeroCleat from "@/components/HeroCleat";
import DesignCard from "@/components/DesignCard";
import { BOOT_TIERS, BUSINESS, DESIGNS, SEND_IN_PRICE, TEAM_DISCOUNTS } from "@/lib/config";
import { money } from "@/lib/pricing";

const STEPS = [
  { title: "Design it", body: "Pick every color, add your name and number, and watch the boot change as you go." },
  { title: "We build it", body: `We prep, paint and seal each pair by hand. Most orders take ${BUSINESS.turnaround}.` },
  { title: "Lace up", body: "Meet us locally or get them shipped, then go be the one everybody asks about." },
];

export default function Home() {
  const lowestTeam = TEAM_DISCOUNTS.at(-1)!;
  return (
    <>
      <section className="pitch-lines overflow-hidden border-b-2 border-navy">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1fr_1.2fr] md:py-20">
          <div>
            <h1 className="display text-[clamp(3.6rem,9vw,7.2rem)]">
              Nobody else on the pitch has your boots
            </h1>
            <p className="mt-6 max-w-md text-xl">
              Custom soccer cleats, designed by you and hand-finished in New England. Send us your pair or let us supply the boot.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/customize" className="btn btn-primary"><span>Design your pair</span></Link>
              <Link href="/gallery" className="btn btn-ghost"><span>Browse designs</span></Link>
            </div>
          </div>
          <HeroCleat />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="display text-5xl md:text-6xl">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-[6px] border-navy pt-4">
              <p className="display text-6xl text-buoy" aria-hidden="true">{i + 1}</p>
              <h3 className="heading mt-2 text-3xl">{step.title}</h3>
              <p className="mt-2 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy text-chalk">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="display text-5xl md:text-6xl">Two ways to get Cleated</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border-2 border-chalk/40 p-7">
              <h3 className="heading text-4xl text-gold">Send in your pair</h3>
              <p className="mt-3 text-chalk/85">
                Already love how your boots fit? Keep them. Mail or hand them over and we turn them into your design.
              </p>
              <p className="display mt-6 text-6xl">{money(SEND_IN_PRICE)}</p>
              <p className="text-chalk/70">per pair, before add-ons</p>
            </div>
            <div className="border-2 border-chalk/40 p-7">
              <h3 className="heading text-4xl text-gold">We supply the boot</h3>
              <p className="mt-3 text-chalk/85">
                Choose a tier and a size. We source a brand-new boot and customize it before it ever touches grass.
              </p>
              <p className="display mt-6 text-6xl">From {money(BOOT_TIERS[0].price)}</p>
              <p className="text-chalk/70">boot and custom work included</p>
            </div>
          </div>
          <Link href="/customize" className="btn btn-primary mt-10"><span>Start designing</span></Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-5xl md:text-6xl">Start from a design</h2>
          <Link href="/gallery" className="font-semibold underline decoration-buoy decoration-2 underline-offset-4">See all {DESIGNS.length} designs</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DESIGNS.slice(1, 5).map((d) => (
            <DesignCard key={d.id} design={d} />
          ))}
        </div>
      </section>

      <section className="border-y-2 border-navy bg-gold">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-14">
          <div className="max-w-2xl">
            <h2 className="display text-5xl md:text-6xl">Whole squad, one look</h2>
            <p className="mt-4 text-xl text-deep">
              Club and school teams save {lowestTeam.percent}% on {lowestTeam.minPairs} pairs or more. Same design, every player&apos;s own name and number.
            </p>
          </div>
          <Link href="/teams" className="btn btn-dark"><span>Price a team order</span></Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="display text-5xl md:text-6xl">Made for fields around here</h2>
        <p className="mt-4 max-w-2xl text-xl text-slate">
          We only take orders from the Northeast, which keeps delivery quick and lets us meet a lot of customers in person.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {BUSINESS.states.map((s) => (
            <li key={s} className="heading -skew-x-6 border-2 border-navy px-4 py-2 text-xl">{s}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
