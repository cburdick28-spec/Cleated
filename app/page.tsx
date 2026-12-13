import Link from "next/link";
import Cleat from "@/components/Cleat";
import HeroCleat from "@/components/HeroCleat";
import FootScan from "@/components/FootScan";
import DesignCard from "@/components/DesignCard";
import { ADDONS, BOOT_TIERS, BUSINESS, DESIGNS, PROMO, SEND_IN_PRICE, SHIPPING, TEAM_DISCOUNTS } from "@/lib/config";
import { FAQ, MISSION } from "@/lib/content";
import { money } from "@/lib/pricing";

// The problems Cleated exists to fix. No statistics: these are the everyday complaints.
const PROBLEMS = [
  { title: "Too narrow", body: "Pinched toes and numb feet by the second half." },
  { title: "Too wide", body: "Your foot slides inside the boot, so cuts and first touches feel loose." },
  { title: "Blisters", body: "Rubbing at the heel and toes from a shape that was never yours." },
  { title: "Break-in", body: "Weeks of sore games before a new pair finally feels right." },
];

const FIT_STEPS = [
  { title: "Scan", body: "Scan each foot with your phone. The 3D scan reads length, width, arch and heel." },
  { title: "Match", body: "We match your scan to the boot model and width that fit your feet." },
  { title: "Fine-tune", body: "An insole fills the last small gaps, so the boot feels right from the first touch." },
  { title: "Make it yours", body: "Pick your colors, name and number. Then we paint and seal it by hand." },
];

const PAINT_STEPS = [
  { title: "Design it", body: "Pick every color and add your name and number." },
  { title: "We build it", body: `We prep, paint and seal each pair by hand. Most orders take ${BUSINESS.turnaround}.` },
  { title: "Lace up", body: "Meet us locally or get them shipped." },
];

const PROMISES = [
  {
    title: "Matched to your scan",
    body: "Boot model and width picked from your 3D foot scan.",
    icon: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M4 12h16" /></>,
  },
  {
    title: `Ready in ${BUSINESS.turnaround}`,
    body: `Or rush it in ${BUSINESS.rushTurnaround} for ${money(ADDONS.rush.price)}.`,
    icon: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2M9 2h6" /></>,
  },
  {
    title: "Free local meetup",
    body: `Or flat-rate ${money(SHIPPING.ship.price)} shipping in the Northeast.`,
    icon: <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  },
  {
    title: "Our mistake, our fix",
    body: "A wrong design is redone free, and a supplied boot that doesn't fit can be swapped.",
    href: "/returns",
    icon: <path d="M20 6 9 17l-5-5" />,
  },
];

const ROSTER = [
  { name: "Reyes", number: "9" },
  { name: "Okafor", number: "4" },
  { name: "Sullivan", number: "17" },
];

const TEAM_STEPS = [
  "Coach or captain designs one boot for the squad.",
  "Set the number of pairs and check out. The discount applies on its own.",
  "We get each player's foot scan, name and number.",
  "Pairs come back together, ready for the first whistle.",
];

export default function Home() {
  const lowestTeam = TEAM_DISCOUNTS.at(-1)!;
  const teamTiers = [...TEAM_DISCOUNTS].reverse();
  const teamDesign = DESIGNS.find((d) => d.id === "pitch")!;

  return (
    <>
      {/* Hero */}
      <section className="stage on-dark overflow-hidden text-chalk">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:pt-16 lg:grid-cols-[1fr_1.1fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="heading text-xl text-gold">3D foot scan + custom boots</p>
            <h1 className="display mt-3 text-[clamp(3.4rem,8.5vw,6.8rem)]">
              Boots that fit from day one
            </h1>
            <p className="mt-6 max-w-md text-xl text-chalk/85">
              Normal boots come in one shape. Your feet don&apos;t. We scan both feet, match you to the boot that fits, then paint it however you want.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/customize" className="btn btn-primary"><span>Start your pair</span></Link>
              <Link href="#fit" className="btn btn-ghost !text-chalk hover:!bg-chalk hover:!text-navy"><span>How the scan works</span></Link>
            </div>
            <p className="mt-8 text-chalk/70">
              From {money(BOOT_TIERS[0].price)} for a new pair, or {money(SEND_IN_PRICE)} to customize boots you already own.
            </p>
            <Link href="/kickoff" className="mt-5 inline-flex items-center gap-3 border-l-[6px] border-gold bg-chalk/10 py-2 pl-4 pr-5 font-semibold text-chalk hover:bg-chalk/15">
              <span><span className="text-gold">{PROMO.campaign}:</span> free name and number with code {PROMO.code}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <FootScan />
        </div>
      </section>

      {/* Promises */}
      <section aria-label="What every order gets" className="border-b-2 border-navy bg-white">
        <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <li key={p.title} className="flex gap-3">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-7 w-7 shrink-0 text-buoy" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {p.icon}
              </svg>
              <div>
                <p className="heading text-xl">{p.title}</p>
                <p className="text-[0.95rem] text-slate">
                  {p.body}{" "}
                  {p.href && <Link href={p.href} className="link text-navy">Our policy</Link>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* The problem */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-end">
          <h2 className="display text-5xl md:text-6xl">Normal boots, normal problems</h2>
          <p className="text-xl text-slate">
            Most boots are built around one average foot. If yours is narrower, wider, flatter or higher than that, you find out on the field. Cleated starts with your feet instead.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p) => (
            <li key={p.title} className="border-t-[6px] border-buoy bg-white p-6 shadow-[0_0_0_2px_var(--color-navy)]">
              <h3 className="heading text-3xl">{p.title}</h3>
              <p className="mt-2 text-slate">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How the scan works */}
      <section id="fit" className="on-dark scroll-mt-28 bg-navy text-chalk">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <h2 className="display text-5xl md:text-6xl">How the scan works</h2>
          <p className="mt-4 max-w-2xl text-xl text-chalk/80">
            Four steps from your living room floor to a boot that is ready to play in.
          </p>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FIT_STEPS.map((step, i) => (
              <li key={step.title} className="border-t-[6px] border-gold pt-5">
                <p className="display text-7xl text-gold" aria-hidden="true">{i + 1}</p>
                <h3 className="heading mt-2 text-3xl">{step.title}</h3>
                <p className="mt-2 text-chalk/80">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-2xl border-l-[6px] border-gold pl-5 text-lg text-chalk/85">
            This is a fit match, not a boot built from scratch. We pick a real boot in the model and width your scan calls for, so it is ready to go when it arrives.
          </p>
        </div>
      </section>

      {/* Two ways */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 className="display text-5xl md:text-6xl">Two ways to get Cleated</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="panel flex flex-col p-7 md:p-9">
            <h3 className="heading text-4xl text-buoy">New boot, matched to you</h3>
            <p className="mt-3 text-slate">
              Scan your feet and we pick a brand-new boot in the model and width that fit, then customize it before it ever touches grass.
            </p>
            <p className="mt-6"><span className="display text-7xl">From {money(BOOT_TIERS[0].price)}</span></p>
            <p className="text-slate">boot and custom work included</p>
            <Link href="/sizing" className="link mt-auto inline-block pt-6">Check the size guide</Link>
          </article>
          <article className="panel flex flex-col p-7 md:p-9">
            <h3 className="heading text-4xl text-buoy">Send in your pair</h3>
            <p className="mt-3 text-slate">
              Already have boots that fit? Keep them. Mail or hand them over and we turn them into your design. No scan needed.
            </p>
            <p className="mt-6"><span className="display text-7xl">{money(SEND_IN_PRICE)}</span></p>
            <p className="text-slate">per pair, before add-ons</p>
            <Link href="/send-in" className="link mt-auto inline-block pt-6">How sending in works</Link>
          </article>
        </div>
      </section>

      {/* Then make it yours */}
      <section className="stage on-dark overflow-hidden text-chalk">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:py-24 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="heading text-xl text-gold">Fit first, then the fun part</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">Nobody else on the pitch has your boots</h2>
            <p className="mt-5 max-w-md text-xl text-chalk/85">
              Once the fit is right, the look is all yours. Try a colorway and your number here, or open the full designer.
            </p>
            <ol className="mt-8 space-y-4">
              {PAINT_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="display w-7 shrink-0 text-4xl leading-none text-buoy" aria-hidden="true">{i + 1}</span>
                  <span><span className="heading text-2xl">{s.title}</span><span className="block text-chalk/75">{s.body}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <HeroCleat />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 md:py-24">
        <h2 className="display text-5xl md:text-6xl">Prices, no surprises</h2>
        <p className="mt-4 max-w-2xl text-xl text-slate">
          Pick a base, add what you want, and the designer shows your total as you go.
        </p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li className="panel flex flex-col p-6">
            <h3 className="heading text-3xl">Send in your pair</h3>
            <p className="mt-1 text-slate">Your boots, our paint job.</p>
            <p className="display mt-auto pt-6 text-6xl">{money(SEND_IN_PRICE)}</p>
            <p className="text-sm text-slate">per pair</p>
          </li>
          {BOOT_TIERS.map((t) => (
            <li key={t.id} className="panel flex flex-col p-6">
              <h3 className="heading text-3xl">{t.name} boot</h3>
              <p className="mt-1 text-slate">{t.blurb}</p>
              <p className="display mt-auto pt-6 text-6xl">{money(t.price)}</p>
              <p className="text-sm text-slate">new boot plus custom work</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="panel">
            <h3 className="heading border-b-2 border-navy px-5 py-3 text-2xl">Add-ons</h3>
            <ul className="divide-y-2 divide-fog">
              {Object.values(ADDONS).map((a) => (
                <li key={a.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                  <span className="font-semibold">{a.label}</span>
                  <span className="display text-2xl">+{money(a.price)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3 className="heading border-b-2 border-navy px-5 py-3 text-2xl">Getting them to you</h3>
            <ul className="divide-y-2 divide-fog">
              {Object.values(SHIPPING).map((s) => (
                <li key={s.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                  <span><span className="font-semibold">{s.label}</span><span className="block text-sm text-slate">{s.blurb}</span></span>
                  <span className="display text-2xl">{s.price === 0 ? "Free" : money(s.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-slate">
          Example: send in your pair with your name and number for {money(SEND_IN_PRICE + ADDONS.nameNumber.price)}. Team orders of {lowestTeam.minPairs}+ pairs save {lowestTeam.percent}% on everything.
        </p>
        <Link href="/customize" className="btn btn-primary mt-8"><span>Start designing</span></Link>
      </section>

      {/* Designs */}
      <section className="border-t-2 border-navy bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-5xl md:text-6xl">Start from a design</h2>
              <p className="mt-4 max-w-xl text-xl text-slate">Colorways named after home. Pick one, then change anything you want.</p>
            </div>
            <Link href="/gallery" className="link">See all {DESIGNS.length} designs</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DESIGNS.slice(1, 5).map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Teams */}
      <section className="border-y-2 border-navy bg-gold">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 className="display text-5xl md:text-6xl">Whole squad, one look</h2>
            <p className="mt-4 max-w-lg text-xl text-deep">
              Club, high school and town teams get one design, with every player&apos;s boots matched to their own feet and their own name and number.
            </p>
            <ul className="mt-8 flex flex-wrap gap-4">
              {teamTiers.map((d) => (
                <li key={d.minPairs} className="bg-navy px-5 py-3 text-chalk">
                  <span className="display block text-5xl">{d.percent}% off</span>
                  <span className="font-medium">{d.minPairs}+ pairs</span>
                </li>
              ))}
            </ul>
            <h3 className="heading mt-10 text-3xl">How a team order runs</h3>
            <ol className="mt-4 space-y-3">
              {TEAM_STEPS.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="display w-6 shrink-0 text-3xl leading-none text-navy" aria-hidden="true">{i + 1}</span>
                  <span className="text-deep">{s}</span>
                </li>
              ))}
            </ol>
            <Link href="/teams" className="btn btn-dark mt-8"><span>Price a team order</span></Link>
          </div>
          <div className="grid gap-3" aria-label="Example team order">
            {ROSTER.map((p, i) => (
              <div key={p.name} className={`panel p-3 ${i === 1 ? "lg:ml-10" : i === 2 ? "lg:ml-20" : ""}`}>
                <Cleat colors={teamDesign.colors} name={p.name} number={p.number} className="w-full" title={`Team design for ${p.name}, number ${p.number}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-5xl md:text-6xl">Why we started Cleated</h2>
          <div className="space-y-5 text-xl">
            <p>
              Most players put up with boots that pinch, slip or give them blisters, because boots come in one shape and feet don&apos;t. Cleated New England starts with a 3D scan of your feet so your boots fit from day one, then makes them look like nobody else&apos;s.
            </p>
            <p className="border-l-[6px] border-buoy pl-5 text-slate">
              <span className="font-semibold text-navy">Our mission:</span> {MISSION}
            </p>
            <Link href="/about" className="link inline-block text-lg">Read our story and values</Link>
          </div>
        </div>
      </section>

      {/* FAQ and area */}
      <section className="border-t-2 border-navy bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="display text-5xl md:text-6xl">Good questions</h2>
            <div className="mt-8 divide-y-2 divide-fog border-y-2 border-navy">
              {FAQ.slice(0, 4).map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="display text-3xl text-buoy transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-2 max-w-prose text-slate">{item.a}</p>
                </details>
              ))}
            </div>
            <Link href="/about#faq" className="link mt-6 inline-block">All questions and answers</Link>
          </div>
          <div>
            <h2 className="display text-5xl md:text-6xl">Made for fields around here</h2>
            <p className="mt-4 text-xl text-slate">
              We only take orders from the Northeast, which keeps delivery quick and lets us meet a lot of customers in person.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {BUSINESS.states.map((s) => (
                <li key={s} className="heading -skew-x-6 border-2 border-navy px-4 py-2 text-xl">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="stage on-dark text-chalk">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="display text-5xl md:text-7xl">Your fit. Your colors.</h2>
            <p className="mt-4 text-xl text-chalk/80">Start a pair in the designer and see the price as you go. Checkout here is a demo, so nothing is charged.</p>
          </div>
          <Link href="/customize" className="btn btn-primary !text-2xl"><span>Start your pair</span></Link>
        </div>
      </section>
    </>
  );
}
