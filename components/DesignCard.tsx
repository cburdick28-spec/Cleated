import Link from "next/link";
import Cleat from "./Cleat";
import { DESIGNS } from "@/lib/config";

export default function DesignCard({ design }: { design: (typeof DESIGNS)[number] }) {
  return (
    <Link href={`/customize?preset=${design.id}`} className="group block border-2 border-navy bg-white transition-shadow hover:shadow-[6px_6px_0_var(--color-navy)]">
      <div className="bg-fog/50 px-4 pt-4">
        <Cleat colors={design.colors} className="w-full" title={`${design.name} design`} />
      </div>
      <div className="border-t-2 border-navy p-4">
        <h3 className="heading text-2xl">{design.name}</h3>
        <p className="mt-1 text-slate">{design.story}</p>
        <p className="mt-3 font-semibold underline decoration-buoy decoration-2 underline-offset-4 group-hover:decoration-navy">Customize this design</p>
      </div>
    </Link>
  );
}
