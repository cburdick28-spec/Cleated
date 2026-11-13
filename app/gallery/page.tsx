import type { Metadata } from "next";
import Link from "next/link";
import DesignCard from "@/components/DesignCard";
import { DESIGNS } from "@/lib/config";

export const metadata: Metadata = { title: "Designs" };

export default function Gallery() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-6xl md:text-7xl">Designs</h1>
      <p className="mt-4 max-w-2xl text-xl text-slate">
        Colorways inspired by New England. Pick one as a starting point, then change anything you want.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGNS.map((d) => (
          <DesignCard key={d.id} design={d} />
        ))}
      </div>
      <div className="mt-14 border-2 border-navy bg-white p-8">
        <h2 className="heading text-4xl">Have something else in mind?</h2>
        <p className="mt-2 max-w-2xl text-slate">Start with a blank boot and build your own colorway from scratch.</p>
        <Link href="/customize" className="btn btn-primary mt-6"><span>Design from scratch</span></Link>
      </div>
    </div>
  );
}
