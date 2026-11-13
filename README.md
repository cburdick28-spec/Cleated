# Cleated New England

Website for Cleated New England, a custom soccer cleat business serving New England, New York and New Jersey. Built for an AP Business and Personal Finance project.

## What's in it

- **Home** with a live cleat you can recolor
- **Customizer** (`/customize`): pick the boot, size, colors, name and number, with a live preview and live price
- **Designs** (`/gallery`): ready-made colorways to start from
- **Team orders** (`/teams`): bulk discounts and a team price calculator
- **Cart and checkout**: a full order flow

## Checkout is a demo

No payment is taken and no card details are asked for. Orders are saved only in the visitor's browser. To go live later, wire up Stripe and set `PAYMENTS_LIVE = true` in `lib/config.ts`.

## Changing prices and business details

Everything lives in `lib/config.ts`: prices, boot tiers, team discounts, turnaround times, delivery options, contact email, colors and the design gallery. The current numbers are placeholders.

## Running it

```bash
npm install
npm run dev
```

Stack: Next.js, Tailwind CSS, deployed on Vercel.
