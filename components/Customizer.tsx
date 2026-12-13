"use client";

import { useState } from "react";
import Link from "next/link";
import Cleat from "./Cleat";
import { ADDONS, BOOT_TIERS, BUSINESS, DEFAULT_COLORS, DESIGNS, GROUNDS, PALETTE, PARTS, SEND_IN_PRICE, SIZES, type CleatColors, type GroundId, type Mode, type TierId } from "@/lib/config";
import { money, priceLines, promoPerPair, teamDiscountPercent, type CartItem } from "@/lib/pricing";
import { cartActions, usePromo } from "@/lib/store";

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`border-2 p-4 text-left transition-colors ${selected ? "border-navy bg-navy text-chalk" : "border-fog bg-white hover:border-navy"}`}
    >
      {children}
    </button>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-[6px] border-navy pt-4">
      <h2 className="heading text-3xl">
        <span className="text-buoy">{n}.</span> {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function Customizer({ presetId, startNumber = "" }: { presetId?: string; startNumber?: string }) {
  const preset = DESIGNS.find((d) => d.id === presetId);
  const [mode, setMode] = useState<Mode>("supplied");
  const [tier, setTier] = useState<TierId>("pro");
  const [bootModel, setBootModel] = useState("");
  const [size, setSize] = useState("");
  const [ground, setGround] = useState<GroundId>("fg");
  const [colors, setColors] = useState<CleatColors>(preset?.colors ?? DEFAULT_COLORS);
  const [part, setPart] = useState<keyof CleatColors>("upper");
  const [name, setName] = useState("");
  const [number, setNumber] = useState(startNumber);
  const [artwork, setArtwork] = useState(false);
  const [rush, setRush] = useState(false);
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const draft = { mode, tier, name, number, artwork, rush };
  const lines = priceLines(draft);
  const unit = lines.reduce((s, l) => s + l.amount, 0);
  const promo = usePromo();
  const promoOff = promo ? promoPerPair(draft) : 0;
  const percent = teamDiscountPercent(qty);
  const total = (unit - promoOff) * qty * (1 - percent / 100);

  function addToCart() {
    if (!size) {
      setError("Choose a size before adding to the cart.");
      document.getElementById("size-step")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (mode === "send-in" && !bootModel.trim()) {
      setError("Tell us which boot you are sending in.");
      document.getElementById("boot-model")?.focus();
      return;
    }
    const item: CartItem = {
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      mode, tier, bootModel: bootModel.trim(), size, ground, colors,
      name: name.trim(), number: number.trim(), artwork, rush, notes: notes.trim(), qty,
    };
    cartActions.add(item);
    setError("");
    setAdded(true);
  }

  if (added) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <Cleat colors={colors} name={name} number={number} className="mx-auto w-full max-w-md" />
        <h1 className="display mt-6 text-6xl">Added to your cart</h1>
        <p className="mt-3 text-xl text-slate">
          {qty} {qty === 1 ? "pair" : "pairs"}, size {size}, {money(total)}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/cart" className="btn btn-primary"><span>Go to cart</span></Link>
          <button type="button" className="btn btn-ghost" onClick={() => setAdded(false)}><span>Design another pair</span></button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="display text-6xl md:text-7xl">Design your pair</h1>
      {preset && <p className="mt-3 text-xl text-slate">Starting from {preset.name}. Change anything you like.</p>}

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* Live preview and price */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="border-2 border-navy bg-white p-4">
            <Cleat colors={colors} name={name} number={number} className="w-full" title="Live preview of your cleat" />
          </div>
          <div className="mt-4 border-2 border-navy bg-white p-5" aria-live="polite">
            <ul className="space-y-1.5">
              {lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4">
                  <span>{l.label}</span>
                  <span className="font-semibold">{money(l.amount)}</span>
                </li>
              ))}
              {qty > 1 && (
                <li className="flex justify-between gap-4 text-slate">
                  <span>{qty} pairs at {money(unit)}</span>
                  <span>{money(unit * qty)}</span>
                </li>
              )}
              {promoOff > 0 && (
                <li className="flex justify-between gap-4 font-semibold text-turf">
                  <span>{promo}: free name and number</span>
                  <span>-{money(promoOff * qty)}</span>
                </li>
              )}
              {percent > 0 && (
                <li className="flex justify-between gap-4 font-semibold text-turf">
                  <span>Team discount ({percent}%)</span>
                  <span>-{money((unit - promoOff) * qty * percent / 100)}</span>
                </li>
              )}
            </ul>
            <p className="mt-4 flex items-baseline justify-between border-t-2 border-fog pt-3">
              <span className="heading text-2xl">Total</span>
              <span className="display text-5xl">{money(total)}</span>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 font-medium">
                Pairs
                <input type="number" min={1} max={50} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(50, Math.round(Number(e.target.value)) || 1)))} className="field !w-20" />
              </label>
              <button type="button" onClick={addToCart} className="btn btn-primary flex-1"><span>Add to cart</span></button>
            </div>
            {error && <p role="alert" className="mt-3 font-semibold text-buoy">{error}</p>}
          </div>
        </div>

        {/* Options */}
        <div className="space-y-10">
          <Step n={1} title="Choose your boot">
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice selected={mode === "supplied"} onClick={() => setMode("supplied")}>
                <span className="heading block text-2xl">We supply the boot</span>
                <span className="mt-1 block text-sm opacity-80">Brand-new boot matched to your foot scan, then customized. From {money(BOOT_TIERS[0].price)}.</span>
              </Choice>
              <Choice selected={mode === "send-in"} onClick={() => setMode("send-in")}>
                <span className="heading block text-2xl">Send in your pair</span>
                <span className="mt-1 block text-sm opacity-80">We customize boots you already own. {money(SEND_IN_PRICE)}.</span>
              </Choice>
            </div>
            {mode === "supplied" ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {BOOT_TIERS.map((t) => (
                  <Choice key={t.id} selected={tier === t.id} onClick={() => setTier(t.id)}>
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="heading text-2xl">{t.name}</span>
                      <span className="font-semibold">{money(t.price)}</span>
                    </span>
                    <span className="mt-1 block text-sm opacity-80">{t.blurb}</span>
                  </Choice>
                ))}
              </div>
            ) : (
              <>
              <label className="mt-4 block font-medium">
                Which boot are you sending?
                <input id="boot-model" className="field mt-1" value={bootModel} onChange={(e) => setBootModel(e.target.value)} placeholder="Brand and model" maxLength={60} />
              </label>
              <p className="mt-2 text-sm text-slate">
                After checkout we email you where to send them or where to meet. <Link href="/send-in" className="font-semibold underline decoration-buoy decoration-2 underline-offset-4">How sending in works</Link>
              </p>
              </>
            )}
          </Step>

          <Step n={2} title="Size and surface">
            <div id="size-step">
              <p className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-medium" id="size-label">US size{size && `: ${size}`}</span>
                <Link href="/sizing" target="_blank" className="text-sm font-semibold underline decoration-buoy decoration-2 underline-offset-4">Size guide (US, UK, EU)</Link>
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="size-label">
                {SIZES.map((s) => (
                  <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); setError(""); }}
                    className={`min-w-12 border-2 px-2 py-1.5 font-semibold ${size === s ? "border-navy bg-navy text-chalk" : "border-fog bg-white hover:border-navy"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-5 font-medium">Where do you play most?</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {GROUNDS.map((g) => (
                <Choice key={g.id} selected={ground === g.id} onClick={() => setGround(g.id)}>
                  <span className="block font-semibold">{g.name}</span>
                  <span className="block text-sm opacity-80">{g.blurb}</span>
                </Choice>
              ))}
            </div>
          </Step>

          <Step n={3} title="Colors">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Part of the boot to color">
              {PARTS.map((p) => (
                <button key={p.id} type="button" aria-pressed={part === p.id} onClick={() => setPart(p.id)}
                  className={`flex items-center gap-2 border-2 px-3 py-1.5 font-semibold ${part === p.id ? "border-navy bg-navy text-chalk" : "border-fog bg-white hover:border-navy"}`}>
                  <span className="h-4 w-4 border border-navy/40" style={{ background: colors[p.id] }} aria-hidden="true" />
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2" role="group" aria-label={`Color for ${PARTS.find((p) => p.id === part)?.label}`}>
              {PALETTE.map((c) => {
                const selected = colors[part].toLowerCase() === c.hex.toLowerCase();
                return (
                  <button key={c.hex} type="button" title={c.name} aria-label={c.name} aria-pressed={selected}
                    onClick={() => setColors({ ...colors, [part]: c.hex })}
                    className={`aspect-square border-2 ${selected ? "border-navy shadow-[4px_4px_0_var(--color-navy)]" : "border-navy/20 hover:border-navy"}`}
                    style={{ background: c.hex }} />
                );
              })}
            </div>
            <div className="mt-4">
              <p className="font-medium">Or jump to a ready-made design</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DESIGNS.map((d) => (
                  <button key={d.id} type="button" onClick={() => setColors(d.colors)} className="border-2 border-fog bg-white px-3 py-1 text-sm font-semibold hover:border-navy">
                    {d.name}
                  </button>
                ))}
              </div>
            </div>
          </Step>

          <Step n={4} title="Make it yours">
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
              <label className="block font-medium">
                Name on the boot
                <input className="field mt-1" value={name} onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z0-9 .'-]/g, "").slice(0, 10))} placeholder="Up to 10 letters" />
              </label>
              <label className="block font-medium">
                Number
                <input className="field mt-1" inputMode="numeric" value={number} onChange={(e) => setNumber(e.target.value.replace(/\D/g, "").slice(0, 2))} placeholder="0 to 99" />
              </label>
            </div>
            <p className="mt-1 text-sm text-slate">Adding a name or number is {money(ADDONS.nameNumber.price)}.</p>
            <div className="mt-4 space-y-2">
              <label className="flex cursor-pointer items-start gap-3 border-2 border-fog bg-white p-3 has-[:checked]:border-navy">
                <input type="checkbox" className="mt-1.5 h-4 w-4 accent-[var(--color-navy)]" checked={artwork} onChange={(e) => setArtwork(e.target.checked)} />
                <span><span className="font-semibold">{ADDONS.artwork.label}</span> <span className="text-slate">+{money(ADDONS.artwork.price)}. Describe it in the notes below.</span></span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 border-2 border-fog bg-white p-3 has-[:checked]:border-navy">
                <input type="checkbox" className="mt-1.5 h-4 w-4 accent-[var(--color-navy)]" checked={rush} onChange={(e) => setRush(e.target.checked)} />
                <span><span className="font-semibold">{ADDONS.rush.label}</span> <span className="text-slate">+{money(ADDONS.rush.price)}. Standard turnaround is {BUSINESS.turnaround}.</span></span>
              </label>
            </div>
            <label className="mt-4 block font-medium">
              Notes for the artist
              <textarea className="field mt-1" rows={3} value={notes} onChange={(e) => setNotes(e.target.value.slice(0, 400))} placeholder="Team crest, a flag on the heel, where the name should sit..." />
            </label>
          </Step>
        </div>
      </div>
    </div>
  );
}
