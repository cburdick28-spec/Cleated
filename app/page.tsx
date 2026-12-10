import Link from "next/link";
import Cleat from "@/components/Cleat";
import HeroCleat from "@/components/HeroCleat";
import DesignCard from "@/components/DesignCard";
import { ADDONS, BOOT_TIERS, BUSINESS, DESIGNS, SEND_IN_PRICE, SHIPPING, TEAM_DISCOUNTS } from "@/lib/config";
import { FAQ, MISSION } from "@/lib/content";
import { money } from "@/lib/pricing";

const STEPS = [
  { title: "Design it", body: "Pick every color, add your name and number, and watch the boot change as you go." },
  { title: "We build it", body: `We prep, paint and seal each pair by hand. Most orders take ${BUSINESS.turnaround}.` },
  { title: "Lace up", body: "Meet us locally or get them shipped, then go be the one everybody asks about." },
];

const PROMISES = [
  {
    title: "Painted and sealed by hand",
    body: "Flexible paint made for leather and synthetic uppers.",
    icon: <path d="M4 20c2.5 0 4-1.5 4-4a2.5 2.5 0 0 0-5 0M8.5 14.5 19 4l1 1L9.5 15.5" />,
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
    body: "Wrong color or a misspelled name gets redone free.",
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
  "We email you for each player's size, name and number.",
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
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:pt-16 lg:grid-cols-[1fr_1.15fr] lg:pb-24 lg:pt-20">
          <div>
            <h1 className="display text-[clamp(3.4rem,8.5vw,6.8rem)]">
              Nobody else on the pitch has your boots
            </h1>
            <p className="mt-6 max-w-md text-xl text-chalk/85">
              Custom soccer cleats, designed by you and hand-finished in New England. Send us your pair or let us supply the boot.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/customize" className="btn btn-primary"><span>Design your pair</span></Link>
              <Link href="/gallery" className="btn btn-ghost !text-chalk hover:!bg-chalk hover:!text-navy"><span>Browse designs</span></Link>
            </div>
            <p className="mt-8 text-chalk/70">
              From {money(SEND_IN_PRICE)} with your own boots, or {money(BOOT_TIERS[0].price)} with a new pair.
            </p>
          </div>
          <HeroCleat />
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

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 className="display text-5xl md:text-6xl">How it works</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative border-t-[6px] border-navy pt-5">
              <p className="display text-7xl text-buoy" aria-hidden="true">{i + 1}</p>
              <h3 className="heading mt-2 text-3xl">{step.title}</h3>
              <p className="mt-2 max-w-xs text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Two ways */}
      <section className="on-dark bg-navy text-chalk">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <h2 className="display text-5xl md:text-6xl">Two ways to get Cleated</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="flex flex-col bg-deep p-7 ring-2 ring-chalk/15 md:p-9">
              <h3 className="heading text-4xl text-gold">Send in your pair</h3>
              <p className="mt-3 text-chalk/85">
                Already love how your boots fit? Keep them. Mail or hand them over and we turn them into your design.
              </p>
              <p className="mt-6"><span className="display text-7xl">{money(SEND_IN_PRICE)}</span></p>
              <p className="text-chalk/70">per pair, before add-ons</p>
              <p className="mt-5 text-chalk/85">
                Order online, then mail them in or hand them over at a local meetup. We email the drop-off details after you order.
              </p>
              <Link href="/send-in" className="mt-auto pt-6 font-semibold text-gold underline decoration-2 underline-offset-4 hover:text-chalk">How sending in works</Link>
            </article>
            <article className="flex flex-col bg-deep p-7 ring-2 ring-chalk/15 md:p-9">
              <h3 className="heading text-4xl text-gold">We supply the boot</h3>
              <p className="mt-3 text-chalk/85">
                Choose a tier and a size. We source a brand-new boot and customize it before it ever touches grass.
              </p>
              <p className="mt-6"><span className="display text-7xl">From {money(BOOT_TIERS[0].price)}</span></p>
              <p className="text-chalk/70">boot and custom work included</p>
              <p className="mt-5 text-chalk/85">Not sure of your size in US, UK or EU? The size guide converts it and covers fit.</p>
              <Link href="/sizing" className="mt-auto pt-6 font-semibold text-gold underline decoration-2 underline-offset-4 hover:text-chalk">Check the size guide</Link>
            </article>
          </div>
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
              Club, high school and town teams get one design with every player&apos;s own name, number and size.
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
              Every team in the league buys from the same few boot releases, so half the field ends up wearing the same pair. Cleated New England exists so yours look like nobody else&apos;s.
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
            <h2 className="display text-5xl md:text-7xl">Your colors. Your number.</h2>
            <p className="mt-4 text-xl text-chalk/80">Build your pair in the designer and see the price as you go. Checkout here is a demo, so nothing is charged.</p>
          </div>
          <Link href="/customize" className="btn btn-primary !text-2xl"><span>Design your pair</span></Link>
        </div>
      </section>
    </>
  );
}
