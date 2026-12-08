import type { Metadata } from "next";
import { Suspense } from "react";
import Customizer from "@/components/Customizer";
import { DESIGNS } from "@/lib/config";

export const metadata: Metadata = { title: "Design your pair" };

type Search = Promise<{ preset?: string | string[]; number?: string | string[] }>;

async function PresetCustomizer({ searchParams }: { searchParams: Search }) {
  const { preset, number } = await searchParams;
  const design = DESIGNS.find((d) => d.id === preset);
  // Only accept a 1 or 2 digit number from the link, like the number field itself.
  const startNumber = typeof number === "string" && /^\d{1,2}$/.test(number) ? number : "";
  return <Customizer key={`${design?.id ?? "blank"}-${startNumber}`} presetId={design?.id} startNumber={startNumber} />;
}

export default function CustomizePage({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-14 text-slate">Loading the designer...</p>}>
      <PresetCustomizer searchParams={searchParams} />
    </Suspense>
  );
}
