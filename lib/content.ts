// Words used on more than one page: mission, values and the FAQ.
// Mission, vision and values are a first draft for Connor to rewrite in his own words.
import { ADDONS, BUSINESS, SEND_IN_PRICE, SHIPPING } from "./config";
import { money } from "./pricing";

export const MISSION =
  "Put every player in New England, New York and New Jersey in boots that fit their feet from the first touch, matched from a 3D foot scan and finished by hand close to home.";

export const VISION =
  "A Northeast where no player has to break in, tape up or put up with boots that were never shaped for their feet.";

export const VALUES = [
  { name: "Fit first", body: "We start with your feet, then find the boot. Not the other way round." },
  { name: "One of one", body: "Every pair is designed by the player who wears it." },
  { name: "Local first", body: "We only serve the Northeast, so delivery is fast and often in person." },
  { name: "Built to play", body: "Prepped, painted and sealed for real games. If we get a design wrong, we fix it free." },
];

export const FAQ = [
  { q: "How does the 3D foot scan work?", a: "You scan each foot with your phone. The scan reads length, width, arch and heel shape. We use it to pick the boot model and width that fit you, and an insole to fill the last small gaps." },
  { q: "Is this a made-to-measure boot?", a: "No. We do not build boots from scratch. We match your scan to a real boot model and width that suits your foot, add an insole, then customize the look." },
  { q: "Do I need a scan if I send in my own boots?", a: "No. If your boots already fit, send them in and we customize them. The scan is for new boots we supply." },
  { q: "What if the boot still does not fit?", a: "Tell us within 7 days of getting them, worn indoors only. We redo your design on a new boot in the right size and charge only for the new boot, not the custom work again. The refunds and returns page has the details." },
  { q: "How long does an order take?", a: `Most pairs are ready in ${BUSINESS.turnaround}. A rush order takes ${BUSINESS.rushTurnaround} and costs ${money(ADDONS.rush.price)} extra.` },
  { q: "Can I send in boots I have already worn?", a: `Yes. Clean them first and make sure the upper is not cracked or peeling. Sending in your own pair costs ${money(SEND_IN_PRICE)} before add-ons.` },
  { q: "Will the design hold up in a real game?", a: "Each pair is prepped, painted with flexible leather and synthetic paint, and sealed. Normal scuffs happen, like on any boot, so we include care steps with every order." },
  { q: "How do I get my boots?", a: `${SHIPPING.meetup.label} is free and arranged by email. ${SHIPPING.ship.label} is a flat ${money(SHIPPING.ship.price)} anywhere we deliver.` },
  { q: "Can I return a custom pair?", a: "You can cancel for a full refund until we start painting. After that, custom pairs are made to order, so we cannot take them back, but if we get your design wrong, we fix it for free. The refunds and returns page has the details." },
  { q: "Do you take orders from outside the Northeast?", a: "Not right now. Staying local keeps delivery fast and lets us meet customers in person." },
];
