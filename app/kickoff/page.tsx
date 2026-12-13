import type { Metadata } from "next";
import Link from "next/link";
import Cleat from "@/components/Cleat";
import FootScan from "@/components/FootScan";
import PromoStart from "@/components/PromoStart";
import { ADDONS, BOOT_TIERS, BUSINESS, DESIGNS, PROMO, TEAM_DISCOUNTS } from "@/lib/config";
import { money } from "@/lib/pricing";

const title = "Fit Before Kickoff";
const description = `Spring is coming. Get soccer boots matched to your feet from a 3D scan, with your name and number free on every new pair. Code ${PROMO.code}, ends ${PROMO.endsLabel}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/kickoff" },
  openGraph: { title: `${title} | Cleated New England`, description, url: "/kickoff" },
  twitter: { card: "summary_large_image", title: `${title} | Cleated New England`, description },
};

// From Connor's own player survey (December 2026, 13 answers). Counts, not just percentages, so the sample size is clear.
const SURVEY = [
  { big: "9 of 13", body: "players get foot pain from their cleats at least some of the time." },
  { big: "#1", body: "frustration with cleats was poor fit, ahead of support, blisters and durability." },
  { big: "8 of 13", body: "said a 3D foot scan is the feature they want most." },
];

const STEPS = [
  { title: "Scan", body: "Scan each foot with your phone. The scan reads length, width, arch and heel." },
  { title: "Match", body: "We match your scan to the boot model and width that fit your feet." },
  { title: "Fine-tune", body: "An insole fills the last small gaps, so the boot feels right from the first touch." },
  { title: "Make it yours", body: `Pick your colors and add your name and number, free with ${PROMO.code}. We paint and seal it by hand.` },
];

export default function Kickoff() {
  const nameNumber = money(ADDONS.nameNumber.price);
  const teamTiers = [...TEAM_DISCOUNTS].reverse();
  const top = TEAM_DISCOUNTS[0];
  const boot = DESIGNS.find((d) => d.id === "buoy")!;

  return (
    <>
      {/* Hero */}
      <section className="stage on-dark overflow-hidden text-chalk">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:pt-16 lg:grid-cols-[1fr_1.1fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="heading text-xl text-gold">Spring 2027 offer</p>
            <h1 className="display mt-3 text-[clamp(3.6rem,9vw,7.2rem)]">Fit before kickoff</h1>
            <p className="mt-6 max-w-md text-xl text-chalk/85">
              Spring games are coming. Get boots matched to your feet from a 3D scan, so they feel right at the first whistle, not weeks later.
            </p>
            <div className="mt-8 inline-block -skew-x-6 bg-gold px-5 py-4 text-deep">
              <p className="skew-x-6">
                <span className="display block text-4xl">Free name + number</span>
                <span className="mt-1 block font-semibold">On every new matched pair. Code {PROMO.code}. Ends {PROMO.endsLabel}.</span>
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <PromoStart href="/customize" className="btn btn-primary"><span>Start your pair</span></PromoStart>
              <Link href="#how" className="btn btn-ghost !text-chalk hover:!bg-chalk hover:!text-navy"><span>How it works</span></Link>
            </div>
          </div>
          <FootScan />
        </div>
      </section>

      {/* Offer strip */}
      <section aria-label="What you get" className="border-b-2 border-navy bg-white">
        <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-6 px-5 py-8 sm:grid-cols-3">
          <li>
            <p className="heading text-2xl">Name and number on us</p>
            <p className="text-slate">The {nameNumber} add-on is free on every new boot we match to your scan.</p>
          </li>
          <li>
            <p className="heading text-2xl">Ready in {BUSINESS.turnaround}</p>
            <p className="text-slate">Order by {PROMO.endsLabel} and most pairs are ready by late March.</p>
          </li>
          <li>
            <p className="heading text-2xl">Squads save up to {top.percent}%</p>
            <p className="text-slate">Team discounts stack with {PROMO.code}, so every player&apos;s name is free too.</p>
          </li>
        </ul>
      </section>

      {/* Survey */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-end">
          <h2 className="display text-5xl md:text-6xl">We asked players what hurts</h2>
          <p className="text-xl text-slate">
            Before we built Cleated, we asked players what bothers them most about their cleats. The answer was not the color. It was the fit.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {SURVEY.map((s) => (
            <li key={s.big} className="border-t-[6px] border-buoy bg-white p-6 shadow-[0_0_0_2px_var(--color-navy)]">
              <p className="display text-7xl text-buoy">{s.big}</p>
              <p className="mt-3 text-lg">{s.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate">Source: Cleated player survey, December 2026, 13 players.</p>
      </section>

      {/* How it works */}
      <section id="how" className="on-dark scroll-mt-28 bg-navy text-chalk">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <h2 className="display text-5xl md:text-6xl">From your phone to the pitch</h2>
          <p className="mt-4 max-w-2xl text-xl text-chalk/80">
            Four steps, and no break-in weeks at the end of them.
          </p>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t-[6px] border-gold pt-5">
                <p className="display text-7xl text-gold" aria-hidden="true">{i + 1}</p>
                <h3 className="heading mt-2 text-3xl">{step.title}</h3>
                <p className="mt-2 text-chalk/80">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-2xl border-l-[6px] border-gold pl-5 text-lg text-chalk/85">
            This is a fit match, not a boot built from scratch. We pick a real boot in the model and width your scan calls for.
          </p>
        </div>
      </section>

      {/* Players and parents */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 className="display text-5xl md:text-6xl">Why it&apos;s worth it</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="panel flex flex-col p-7 md:p-9">
            <h3 className="heading text-4xl text-buoy">For players</h3>
            <ul className="mt-4 space-y-3 text-lg">
              <li>No weeks of sore games waiting for a new pair to give.</li>
              <li>A boot shaped for your width, arch and heel, so cuts and first touches feel locked in.</li>
              <li>Your colors, your name and your number. Nobody else on the pitch has them.</li>
            </ul>
            <div className="mt-auto pt-6">
              <Cleat colors={boot.colors} name="Murphy" number="10" className="w-full max-w-sm" title="A Buoy design boot with a name and number" />
            </div>
          </article>
          <article className="panel flex flex-col p-7 md:p-9">
            <h3 className="heading text-4xl text-buoy">For parents</h3>
            <ul className="mt-4 space-y-3 text-lg">
              <li>One boot picked for their feet, not one they stop wearing because it hurts.</li>
              <li>Prices up front: {money(BOOT_TIERS[0].price)} Club, {money(BOOT_TIERS[1].price)} Pro or {money(BOOT_TIERS[2].price)} Elite, boot and custom work included.</li>
              <li>If a boot we supply doesn&apos;t fit, tell us within 7 days. We redo the design on a new boot, and you never pay for the custom work twice.</li>
              <li>Free local meetup, or flat-rate shipping anywhere we deliver.</li>
            </ul>
            <Link href="/returns" className="link mt-auto inline-block pt-6">Read our fit policy</Link>
          </article>
        </div>
      </section>

      {/* Teams */}
      <section className="border-y-2 border-navy bg-gold">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="display text-5xl md:text-6xl">Bringing the whole squad?</h2>
            <p className="mt-4 max-w-lg text-xl text-deep">
              Coaches and captains: one team design, every player scanned and matched to their own feet. The team discount applies on its own, and {PROMO.code} still makes every name and number free.
            </p>
            <Link href="/teams" className="btn btn-dark mt-8"><span>Price a team order</span></Link>
          </div>
          <ul className="flex flex-wrap gap-4">
            {teamTiers.map((d) => (
              <li key={d.minPairs} className="bg-navy px-6 py-4 text-chalk">
                <span className="display block text-6xl">{d.percent}% off</span>
                <span className="font-medium">{d.minPairs}+ pairs</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Terms */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="heading text-3xl">Offer details</h2>
        <p className="mt-3 max-w-3xl text-slate">
          Code {PROMO.code} takes the {nameNumber} name and number add-on off every new Club, Pro or Elite boot we match to your scan. It does not apply to send-in orders or to other add-ons. It works together with team discounts, which are worked out after the code. The offer ends {PROMO.endsLabel} at 11:59 pm Eastern. Tap Start your pair on this page and the code is added for you, or type it in your cart.
        </p>
      </section>

      {/* Final call */}
      <section className="stage on-dark text-chalk">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="display text-5xl md:text-7xl">Fit before kickoff.</h2>
            <p className="mt-4 text-xl text-chalk/80">Free name and number with {PROMO.code} until {PROMO.endsLabel}. Checkout here is a demo, so nothing is charged.</p>
          </div>
          <PromoStart href="/customize" className="btn btn-primary !text-2xl"><span>Start your pair</span></PromoStart>
        </div>
      </section>
    </>
  );
}
