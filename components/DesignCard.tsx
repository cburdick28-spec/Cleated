import Link from "next/link";
import Cleat from "./Cleat";
import { DESIGNS } from "@/lib/config";

export default function DesignCard({ design }: { design: (typeof DESIGNS)[number] }) {
  return (
    <Link
      href={`/customize?preset=${design.id}`}
      className="group flex flex-col bg-white shadow-[0_0_0_2px_var(--color-navy)] transition-[box-shadow,transform] duration-150 hover:-translate-y-1 hover:shadow-[0_0_0_2px_var(--color-navy),6px_8px_0_var(--color-navy)]"
    >
      <div className="relative overflow-hidden px-4 pb-3 pt-6" style={{ background: `linear-gradient(160deg, ${design.colors.upper}26, ${design.colors.accent}33)` }}>
        <Cleat colors={design.colors} className="relative w-full transition-transform duration-200 group-hover:-rotate-2 group-hover:scale-[1.03]" title={`${design.name} design`} />
      </div>
      <div className="flex flex-1 flex-col border-t-2 border-navy p-4">
        <h3 className="heading text-2xl">{design.name}</h3>
        <p className="mt-1 text-slate">{design.story}</p>
        <p className="link mt-auto pt-3">Customize this design</p>
      </div>
    </Link>
  );
}
