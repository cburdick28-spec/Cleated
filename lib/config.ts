// ─────────────────────────────────────────────────────────────
// Every business fact on the site lives in this file.
// Change a price, a turnaround time or the contact email here
// and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const BUSINESS = {
  name: "Cleated New England",
  email: "connorburdick@gmail.com",
  turnaround: "2 to 3 weeks",
  rushTurnaround: "7 days",
  states: [
    "Maine",
    "New Hampshire",
    "Vermont",
    "Massachusetts",
    "Rhode Island",
    "Connecticut",
    "New York",
    "New Jersey",
  ],
};

// Flip to true only once real Stripe payments are wired up.
export const PAYMENTS_LIVE = false;

export type Mode = "send-in" | "supplied";

export const SEND_IN_PRICE = 95;

export const BOOT_TIERS = [
  { id: "club", name: "Club", price: 180, blurb: "Solid synthetic boot for training and weekend games." },
  { id: "pro", name: "Pro", price: 240, blurb: "Lighter upper and a snappier plate for varsity and club play." },
  { id: "elite", name: "Elite", price: 375, blurb: "Top-shelf boot, the same tier the pros lace up." },
] as const;
export type TierId = (typeof BOOT_TIERS)[number]["id"];

export const GROUNDS = [
  { id: "fg", name: "Firm ground", blurb: "Natural grass" },
  { id: "ag", name: "Artificial ground", blurb: "Turf fields" },
  { id: "sg", name: "Soft ground", blurb: "Wet, muddy grass" },
] as const;
export type GroundId = (typeof GROUNDS)[number]["id"];

// How "Send in your pair" works. We do not publish a street address:
// the drop-off address or meetup spot goes out by email after an order.
export const SEND_IN_STEPS = [
  { title: "Order online", body: "Design your pair, choose Send in your pair and check out. Tell us the brand and model you are sending." },
  { title: "Get your drop-off details", body: "Within a day we email you the mailing address, or a time and place to hand them over in person." },
  { title: "Pack and send", body: "Ship them to us or bring them to the meetup. We email you when they arrive and again before we start painting." },
  { title: "Get them back", body: "Your customized pair comes back the same way you chose at checkout, by local meetup or flat-rate shipping." },
];

export const SEND_IN_CHECKLIST = [
  "Both boots, cleaned and fully dry, with no caked mud in the studs",
  "A note with your name and order number inside the box",
  "Laces in or out, your call. Leave insoles out if they are custom",
  "Uppers with no cracks, peeling or deep tears (we check and email you if we spot any)",
];

export const SEND_IN_PACKING = [
  "Stuff each boot with paper so the toe keeps its shape",
  "Put each boot in its own bag, then use a sturdy box, not a mailer envelope",
  "Use a tracked service and keep the receipt until your pair is back",
];

// US men's to UK and EU, based on common Nike men's boot sizing.
// Brands vary by up to half a size, so the guide says to check the brand's chart too.
export const SIZE_CHART: { us: string; uk: string; eu: string }[] = [
  { us: "4", uk: "3.5", eu: "36" },
  { us: "4.5", uk: "4", eu: "36.5" },
  { us: "5", uk: "4.5", eu: "37.5" },
  { us: "5.5", uk: "5", eu: "38" },
  { us: "6", uk: "5.5", eu: "38.5" },
  { us: "6.5", uk: "6", eu: "39" },
  { us: "7", uk: "6", eu: "40" },
  { us: "7.5", uk: "6.5", eu: "40.5" },
  { us: "8", uk: "7", eu: "41" },
  { us: "8.5", uk: "7.5", eu: "42" },
  { us: "9", uk: "8", eu: "42.5" },
  { us: "9.5", uk: "8.5", eu: "43" },
  { us: "10", uk: "9", eu: "44" },
  { us: "10.5", uk: "9.5", eu: "44.5" },
  { us: "11", uk: "10", eu: "45" },
  { us: "11.5", uk: "10.5", eu: "45.5" },
  { us: "12", uk: "11", eu: "46" },
  { us: "13", uk: "12", eu: "47.5" },
];

export const SIZES = ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "13"];

export const ADDONS = {
  nameNumber: { label: "Name and number", price: 12 },
  artwork: { label: "Custom artwork (crest, flag, pattern)", price: 50 },
  rush: { label: `Rush order (${BUSINESS.rushTurnaround})`, price: 35 },
};

export const SHIPPING = {
  meetup: { label: "Local meetup", price: 0, blurb: "Free. We set a time and place by email." },
  ship: { label: "Shipping", price: 9, blurb: "Flat rate anywhere in New England, New York and New Jersey." },
};
export type Delivery = keyof typeof SHIPPING;

// Team pricing: discount applies to the whole cart once it hits the pair count.
export const TEAM_DISCOUNTS = [
  { minPairs: 20, percent: 20 },
  { minPairs: 10, percent: 15 },
];

export const PALETTE = [
  { name: "Harbor navy", hex: "#10264A" },
  { name: "Buoy red", hex: "#E5432B" },
  { name: "Turf green", hex: "#1E7A4F" },
  { name: "Foliage gold", hex: "#F0B429" },
  { name: "Chalk", hex: "#F5F6F1" },
  { name: "Black ice", hex: "#16181D" },
  { name: "Granite", hex: "#8A9199" },
  { name: "Atlantic blue", hex: "#2F7FD1" },
  { name: "Cranberry", hex: "#9B1B3A" },
  { name: "Sunrise orange", hex: "#FF8A1F" },
  { name: "Lilac", hex: "#A78BDB" },
  { name: "Seafoam", hex: "#7FD6C2" },
];

export type CleatColors = {
  upper: string;
  accent: string;
  sole: string;
  studs: string;
  laces: string;
};

export const PARTS: { id: keyof CleatColors; label: string }[] = [
  { id: "upper", label: "Upper" },
  { id: "accent", label: "Panels" },
  { id: "sole", label: "Sole plate" },
  { id: "studs", label: "Studs" },
  { id: "laces", label: "Laces" },
];

export const DESIGNS: { id: string; name: string; story: string; colors: CleatColors }[] = [
  { id: "noreaster", name: "Nor'easter", story: "Navy and chalk, like a storm rolling in off the coast.", colors: { upper: "#10264A", accent: "#F5F6F1", sole: "#F5F6F1", studs: "#E5432B", laces: "#F5F6F1" } },
  { id: "buoy", name: "Buoy", story: "Lobster-buoy red you can spot from the far touchline.", colors: { upper: "#E5432B", accent: "#F5F6F1", sole: "#10264A", studs: "#F0B429", laces: "#10264A" } },
  { id: "foliage", name: "Foliage", story: "October in Vermont, on your feet.", colors: { upper: "#F0B429", accent: "#9B1B3A", sole: "#16181D", studs: "#FF8A1F", laces: "#16181D" } },
  { id: "black-ice", name: "Black ice", story: "All black with one cold flash of blue.", colors: { upper: "#16181D", accent: "#2F7FD1", sole: "#16181D", studs: "#8A9199", laces: "#2F7FD1" } },
  { id: "cape-sunrise", name: "Cape sunrise", story: "Orange over seafoam, first light on the Cape.", colors: { upper: "#FF8A1F", accent: "#7FD6C2", sole: "#F5F6F1", studs: "#10264A", laces: "#F5F6F1" } },
  { id: "granite", name: "Granite", story: "Quiet grey with a cranberry kick.", colors: { upper: "#8A9199", accent: "#9B1B3A", sole: "#16181D", studs: "#F5F6F1", laces: "#9B1B3A" } },
  { id: "pitch", name: "Home pitch", story: "Turf green and chalk lines.", colors: { upper: "#1E7A4F", accent: "#F5F6F1", sole: "#F5F6F1", studs: "#F0B429", laces: "#F5F6F1" } },
  { id: "lilac-dusk", name: "Lilac dusk", story: "Soft purple for players who do not need to shout.", colors: { upper: "#A78BDB", accent: "#10264A", sole: "#F5F6F1", studs: "#10264A", laces: "#F5F6F1" } },
];

export const DEFAULT_COLORS: CleatColors = DESIGNS[0].colors;

// Spring campaign "Fit Before Kickoff": the code takes the name and number
// add-on off every new boot we match to a scan. Send-in orders are not included.
export const PROMO = {
  code: "KICKOFF",
  campaign: "Fit Before Kickoff",
  perk: "Free name and number",
  endsLabel: "February 28, 2027",
  // The code stops working at the end of February 28 in New England (Eastern time).
  endsAt: "2027-03-01T05:00:00Z",
};
