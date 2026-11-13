import { BOOT_TIERS, GROUNDS } from "@/lib/config";
import type { CartItem } from "@/lib/pricing";

export function itemTitle(item: CartItem): string {
  if (item.mode === "send-in") return `Your ${item.bootModel || "boots"}, customized`;
  return `${BOOT_TIERS.find((t) => t.id === item.tier)?.name ?? "Custom"} boot, customized`;
}

export function itemDetails(item: CartItem): string[] {
  const details = [`Size ${item.size}`, GROUNDS.find((g) => g.id === item.ground)?.name ?? ""];
  if (item.name || item.number) details.push(`${item.name} ${item.number ? `#${item.number}` : ""}`.trim());
  if (item.artwork) details.push("Custom artwork");
  if (item.rush) details.push("Rush order");
  return details.filter(Boolean);
}
