import { PAYMENTS_LIVE } from "@/lib/config";

export default function DemoBanner() {
  if (PAYMENTS_LIVE) return null;
  return (
    <p className="bg-gold px-4 py-1.5 text-center text-sm font-medium text-deep">
      Student business project. Checkout is a demo, so no payment is taken and no order ships.
    </p>
  );
}
