// Words used on more than one page: mission, values and the FAQ.
import { ADDONS, BUSINESS, SEND_IN_PRICE, SHIPPING } from "./config";
import { money } from "./pricing";

export const MISSION =
  "Give every player in New England, New York and New Jersey a pair of boots that is theirs alone, designed by them and finished by hand close to home.";

export const VISION =
  "A Northeast where any player, or any whole team, can step on the field in boots made just for them.";

export const VALUES = [
  { name: "One of one", body: "Every pair is designed by the player who wears it." },
  { name: "Local first", body: "We only serve the Northeast, so delivery is fast and often in person." },
  { name: "Built to play", body: "Prepped, painted and sealed for real games. If we get a design wrong, we fix it free." },
  { name: "Team spirit", body: "Team pricing so a whole squad can wear one look." },
];

export const FAQ = [
  { q: "How long does an order take?", a: `Most pairs are ready in ${BUSINESS.turnaround}. A rush order takes ${BUSINESS.rushTurnaround} and costs ${money(ADDONS.rush.price)} extra.` },
  { q: "Can I send in boots I have already worn?", a: `Yes. Clean them first and make sure the upper is not cracked or peeling. Sending in your own pair costs ${money(SEND_IN_PRICE)} before add-ons.` },
  { q: "Will the design hold up in a real game?", a: "Each pair is prepped, painted with flexible leather and synthetic paint, and sealed. Normal scuffs happen, like on any boot, so we include care steps with every order." },
  { q: "How do I get my boots?", a: `${SHIPPING.meetup.label} is free and arranged by email. ${SHIPPING.ship.label} is a flat ${money(SHIPPING.ship.price)} anywhere we deliver.` },
  { q: "Can I return a custom pair?", a: "You can cancel for a full refund until we start painting. After that, custom pairs are made to order, so we cannot take them back, but if we get your design wrong, we fix it for free. The refunds and returns page has the details." },
  { q: "Do you take orders from outside the Northeast?", a: "Not right now. Staying local keeps delivery fast and lets us meet customers in person." },
];
