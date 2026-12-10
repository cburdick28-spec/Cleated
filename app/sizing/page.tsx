import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { BUSINESS, SIZE_CHART } from "@/lib/config";

export const metadata: Metadata = { title: "Size guide" };

const TIPS = [
  { title: "Start with the size you wear in boots now", body: "Your current cleat size beats your sneaker size. Many players wear boots a half size smaller than their running shoes." },
  { title: "Leave a little room at the toe", body: "Aim for about a pinky's width (around half a centimeter) between your longest toe and the end of the boot. Any more and your foot slides when you cut." },
  { title: "Measure in game socks, late in the day", body: "Feet swell during the day and in a match. Stand on a sheet of paper, mark your heel and longest toe, and measure in centimeters." },
  { title: "Leather stretches, synthetic mostly does not", body: "A leather boot can start snug and give a little. A synthetic or knit upper should fit right on day one." },
  { title: "Wide feet", body: "If boots usually pinch the sides, tell us in the artist notes and we will pick a wider-fitting model in your tier." },
  { title: "Between sizes?", body: "Go with the bigger size if you have wide feet or wear thick socks, and the smaller one if you like a locked-in fit." },
];

export default function Sizing() {
  return (
    <>
    <PageHero title="Size guide">
      <p>For a supplied boot, your 3D foot scan sets the final size and width. Use this chart to pick your usual US men&apos;s size as a starting point. Sending in your own pair? You can skip this.</p>
    </PageHero>
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <div className="overflow-x-auto border-2 border-navy bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">Boot size conversion, US men&apos;s to UK and EU</caption>
              <thead className="bg-navy text-chalk">
                <tr>
                  <th scope="col" className="heading px-4 py-2 text-xl">US men&apos;s</th>
                  <th scope="col" className="heading px-4 py-2 text-xl">UK</th>
                  <th scope="col" className="heading px-4 py-2 text-xl">EU</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row) => (
                  <tr key={row.us} className="border-t border-fog even:bg-chalk/60">
                    <th scope="row" className="px-4 py-1.5 font-semibold">{row.us}</th>
                    <td className="px-4 py-1.5">{row.uk}</td>
                    <td className="px-4 py-1.5">{row.eu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate">
            Based on common men&apos;s boot sizing. Brands can differ by half a size, so check the brand&apos;s own chart if you know which boot you want. Wear US women&apos;s sizes? Subtract 1.5 to get the men&apos;s size, so women&apos;s 8.5 is men&apos;s 7.
          </p>
        </div>

        <div>
          <h2 className="display text-5xl">Fit tips</h2>
          <ul className="mt-6 space-y-5">
            {TIPS.map((tip) => (
              <li key={tip.title} className="border-l-[6px] border-buoy pl-4">
                <h3 className="heading text-2xl">{tip.title}</h3>
                <p className="mt-1 text-slate">{tip.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-slate">
            Still not sure? Email <a href={`mailto:${BUSINESS.email}`} className="font-semibold underline decoration-buoy decoration-2 underline-offset-4">{BUSINESS.email}</a> with your foot length and the boots you wear now, and we will help you pick. If a supplied boot does not fit, see our <Link href="/returns" className="font-semibold underline decoration-buoy decoration-2 underline-offset-4">refund policy</Link>.
          </p>
        </div>
      </div>

      <Link href="/customize" className="btn btn-primary mt-12"><span>Design your pair</span></Link>
    </div>
    </>
  );
}
