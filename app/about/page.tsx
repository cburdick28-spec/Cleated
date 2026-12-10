import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { BUSINESS } from "@/lib/config";
import { FAQ, MISSION, VALUES, VISION } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
    <PageHero title="About Cleated">
      <p>Boots that fit, then look like nobody else&apos;s. For players and teams in New England, New York and New Jersey.</p>
    </PageHero>
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-2xl space-y-4 text-xl">
          <p>
            Most players put up with boots that are too narrow, too wide or full of blisters, because boots come in one shape and feet don&apos;t. Cleated New England starts with a 3D scan of your feet and matches you to the boot model and width that fit, so it is ready to play in from day one.
          </p>
          <p className="text-slate">
            Then you design the colorway and we do the work by hand. We only serve the Northeast, so your pair gets to you fast. Often we hand it over in person.
          </p>
        </div>
        <div className="panel self-start p-6">
          <h2 className="heading text-3xl">Get in touch</h2>
          <p className="mt-2 text-slate">Questions about an order, a team deal or an idea that does not fit the designer?</p>
          <a href={`mailto:${BUSINESS.email}`} className="mt-3 block break-all font-semibold underline decoration-buoy decoration-2 underline-offset-4">{BUSINESS.email}</a>
        </div>
      </div>

      <section id="mission" className="mt-16 scroll-mt-36 grid gap-6 md:grid-cols-2">
        <div className="bg-navy p-7 text-chalk md:p-9">
          <h2 className="heading text-3xl text-gold">Our mission</h2>
          <p className="mt-3 text-xl">{MISSION}</p>
        </div>
        <div className="panel p-7 md:p-9">
          <h2 className="heading text-3xl text-buoy">Our vision</h2>
          <p className="mt-3 text-xl">{VISION}</p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="display text-5xl">What we stand for</h2>
        <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <li key={v.name} className="border-t-[6px] border-navy pt-4">
              <h3 className="heading text-3xl text-buoy">{v.name}</h3>
              <p className="mt-2 text-slate">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="area" className="mt-16 scroll-mt-36">
        <h2 className="display text-5xl">Where we deliver</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {BUSINESS.states.map((s) => (
            <li key={s} className="heading -skew-x-6 border-2 border-navy bg-white px-4 py-2 text-xl">{s}</li>
          ))}
        </ul>
      </section>

      <section id="faq" className="mt-16 scroll-mt-36">
        <h2 className="display text-5xl">Questions and answers</h2>
        <div className="mt-6 max-w-3xl divide-y-2 divide-fog border-y-2 border-navy">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="display text-3xl text-buoy transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Link href="/customize" className="btn btn-primary mt-12"><span>Design your pair</span></Link>
    </div>
    </>
  );
}
