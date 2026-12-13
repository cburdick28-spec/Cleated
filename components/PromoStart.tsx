"use client";

import { useRouter } from "next/navigation";
import { PROMO } from "@/lib/config";
import { promoActions } from "@/lib/store";

type Props = { href: string; className?: string; children: React.ReactNode };

// A button that switches the campaign code on, then opens the page. If the code has ended, it just opens the page.
export default function PromoStart({ href, className, children }: Props) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        promoActions.apply(PROMO.code);
        router.push(href);
      }}
    >
      {children}
    </button>
  );
}
