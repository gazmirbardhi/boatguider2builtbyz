/**
 * BoatGuider Boat Database
 * A curated database of boats we've reviewed or tested, with standardized specs
 * for side-by-side comparison. Used by the /compare tool.
 *
 * Specs are normalized to common units for fair comparison:
 * - LOA, beam, draft in feet
 * - Weight in pounds
 * - Fuel in gallons
 * - Speed in knots
 * - Price in USD (rigged, approximate)
 */

export interface BoatSpec {
  id: string;
  brand: string;
  model: string;
  year: number;
  type: "center-console" | "bowrider" | "cuddy" | "pontoon" | "cruiser" | "skiff";
  /** Length Overall in feet */
  loa: number;
  /** Beam (widest point) in feet */
  beam: number;
  /** Draft (hull) in inches */
  draft: number;
  /** Weight rigged, in pounds */
  weight: number;
  /** Max passenger capacity */
  capacity: number;
  /** Max outboard HP */
  maxHp: number;
  /** Fuel tank capacity in gallons */
  fuel: number;
  /** Top speed in knots (tested) */
  topSpeed: number;
  /** Cruise speed in knots (tested) */
  cruiseSpeed: number;
  /** Fuel burn at cruise in GPH */
  cruiseBurn: number;
  /** Approximate rigged price in USD */
  price: number;
  /** Hull material */
  material: "fiberglass" | "aluminum" | "composite";
  /** Saltwater-rated? */
  saltwater: boolean;
  /** Summary verdict (1-2 sentences) */
  verdict: string;
  /** Link to full review if we've published one */
  reviewSlug?: string;
  /** Best-for use cases */
  bestFor: string[];
}

export const boats: BoatSpec[] = [
  {
    id: "boston-whaler-170-montauk",
    brand: "Boston Whaler",
    model: "170 Montauk",
    year: 2024,
    type: "center-console",
    loa: 17.3,
    beam: 7.2,
    draft: 10,
    weight: 1700,
    capacity: 6,
    maxHp: 90,
    fuel: 24,
    topSpeed: 36,
    cruiseSpeed: 22,
    cruiseBurn: 5.8,
    price: 52000,
    material: "fiberglass",
    saltwater: true,
    verdict: "The indestructible small center console. Unsinkable, holds value better than anything in its class, and the last small boat many buyers will ever need.",
    reviewSlug: "boston-whaler-170-montauk-review",
    bestFor: ["Saltwater families", "First boat", "Inshore fishing", "Tender"],
  },
  {
    id: "edgewater-170is",
    brand: "Edgewater",
    model: "170IS",
    year: 2024,
    type: "center-console",
    loa: 17.0,
    beam: 7.5,
    draft: 11,
    weight: 1550,
    capacity: 6,
    maxHp: 90,
    fuel: 22,
    topSpeed: 34,
    cruiseSpeed: 21,
    cruiseBurn: 5.5,
    price: 42000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A solid alternative to the Montauk at a lower price. Single-piece hull construction and a drier ride than most competitors, but resale doesn't match the Whaler.",
    bestFor: ["Budget-conscious saltwater", "Inshore fishing", "First boat"],
  },
  {
    id: "robalo-r160",
    brand: "Robalo",
    model: "R160",
    year: 2024,
    type: "center-console",
    loa: 16.5,
    beam: 7.2,
    draft: 12,
    weight: 1450,
    capacity: 5,
    maxHp: 60,
    fuel: 18,
    topSpeed: 30,
    cruiseSpeed: 20,
    cruiseBurn: 4.2,
    price: 34000,
    material: "fiberglass",
    saltwater: true,
    verdict: "The value pick. At $34K rigged, it's the cheapest entry into saltwater center console fishing. Lighter and less seaworthy than the Whaler, but half the price.",
    bestFor: ["Budget saltwater", "Inshore fishing", "Shallow water"],
  },
  {
    id: "sea-ray-spx-190",
    brand: "Sea Ray",
    model: "SPX 190",
    year: 2024,
    type: "bowrider",
    loa: 19.0,
    beam: 7.5,
    draft: 14,
    weight: 3100,
    capacity: 8,
    maxHp: 220,
    fuel: 30,
    topSpeed: 42,
    cruiseSpeed: 28,
    cruiseBurn: 8.5,
    price: 38000,
    material: "fiberglass",
    saltwater: false,
    verdict: "The benchmark freshwater bowrider. Comfortable, reliable, and holds value reasonably well. The 4.3L V6 stern drive is proven and cheap to maintain.",
    bestFor: ["Freshwater families", "Day cruising", "Watersports", "First boat"],
  },
  {
    id: "four-winns-h180",
    brand: "Four Winns",
    model: "H180",
    year: 2024,
    type: "bowrider",
    loa: 18.5,
    beam: 7.3,
    draft: 13,
    weight: 2900,
    capacity: 7,
    maxHp: 200,
    fuel: 28,
    topSpeed: 40,
    cruiseSpeed: 27,
    cruiseBurn: 8.0,
    price: 32000,
    material: "fiberglass",
    saltwater: false,
    verdict: "A value-oriented bowrider that does 90% of what the Sea Ray does for $6K less. Build quality is good but not great; resale is weaker.",
    bestFor: ["Budget freshwater", "Day cruising", "Watersports"],
  },
  {
    id: "sun-tracker-party-barge-22",
    brand: "Sun Tracker",
    model: "Party Barge 22 DLX",
    year: 2024,
    type: "pontoon",
    loa: 22.5,
    beam: 8.5,
    draft: 8,
    weight: 2800,
    capacity: 12,
    maxHp: 150,
    fuel: 25,
    topSpeed: 24,
    cruiseSpeed: 16,
    cruiseBurn: 6.0,
    price: 36000,
    material: "aluminum",
    saltwater: false,
    verdict: "The sandbar party boat. 12-person capacity, stable platform, and shallow draft for beaching. Not fast, not sporty, but unbeatable for groups.",
    bestFor: ["Sandbar parties", "Large groups", "Shallow lakes", "Slow cruising"],
  },
  {
    id: "tige-zx1",
    brand: "Tige",
    model: "ZX1",
    year: 2024,
    type: "bowrider",
    loa: 21.5,
    beam: 8.5,
    draft: 16,
    weight: 5200,
    capacity: 14,
    maxHp: 450,
    fuel: 45,
    topSpeed: 38,
    cruiseSpeed: 24,
    cruiseBurn: 14.0,
    price: 110000,
    material: "fiberglass",
    saltwater: false,
    verdict: "A tournament-grade wake boat. The ConvexV hull produces excellent wakes for surfing and boarding. Expensive, but holds value better than most wake boats.",
    bestFor: ["Wake surfing", "Wakeboarding", "Watersports", "Freshwater"],
  },
  {
    id: "cutwater-c24",
    brand: "Cutwater",
    model: "C-24",
    year: 2024,
    type: "cruiser",
    loa: 24.5,
    beam: 8.5,
    draft: 18,
    weight: 6500,
    capacity: 6,
    maxHp: 300,
    fuel: 80,
    topSpeed: 28,
    cruiseSpeed: 20,
    cruiseBurn: 7.5,
    price: 105000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A compact cruiser with overnight capability. The cabin sleeps 2 and has a head. Ideal for coastal cruisers who want to weekend aboard without a 30+ ft boat.",
    bestFor: ["Coastal cruising", "Overnighting", "Saltwater", "Couples"],
  },
  {
    id: "grady-white-208",
    brand: "Grady-White",
    model: "208 Adventure",
    year: 2024,
    type: "center-console",
    loa: 20.8,
    beam: 8.5,
    draft: 12,
    weight: 3200,
    capacity: 8,
    maxHp: 200,
    fuel: 40,
    topSpeed: 40,
    cruiseSpeed: 26,
    cruiseBurn: 7.2,
    price: 68000,
    material: "fiberglass",
    saltwater: true,
    verdict: "Premium 21ft saltwater center console. Unsinkable foam flotation, excellent ride in rough water, and top-tier resale. The step up from a Montauk when you need more room.",
    bestFor: ["Saltwater families", "Near-shore fishing", "Coastal cruising"],
  },
  {
    id: "chaparral-21ssi",
    brand: "Chaparral",
    model: "21 SSi",
    year: 2024,
    type: "bowrider",
    loa: 21.5,
    beam: 8.5,
    draft: 14,
    weight: 3600,
    capacity: 10,
    maxHp: 300,
    fuel: 35,
    topSpeed: 44,
    cruiseSpeed: 30,
    cruiseBurn: 9.5,
    price: 48000,
    material: "fiberglass",
    saltwater: false,
    verdict: "A premium freshwater bowrider with excellent build quality and wide beam. More expensive than Sea Ray but the fit-and-finish justifies it for buyers who keep boats 10+ years.",
    bestFor: ["Freshwater families", "Day cruising", "Watersports"],
  },
  {
    id: "key-west-219fs",
    brand: "Key West",
    model: "219 FS",
    year: 2024,
    type: "center-console",
    loa: 21.9,
    beam: 8.5,
    draft: 13,
    weight: 2800,
    capacity: 8,
    maxHp: 200,
    fuel: 35,
    topSpeed: 38,
    cruiseSpeed: 25,
    cruiseBurn: 6.5,
    price: 45000,
    material: "fiberglass",
    saltwater: true,
    verdict: "The value 22ft saltwater boat. No-frills construction but reliable and backed by a 10-year hull warranty. Great for buyers who want offshore capability without the Grady-White price.",
    bestFor: ["Budget saltwater", "Near-shore fishing", "Family boating"],
  },
  {
    id: "bennington-22ssr",
    brand: "Bennington",
    model: "22 SSR",
    year: 2024,
    type: "pontoon",
    loa: 22.8,
    beam: 8.5,
    draft: 9,
    weight: 3100,
    capacity: 12,
    maxHp: 150,
    fuel: 28,
    topSpeed: 26,
    cruiseSpeed: 18,
    cruiseBurn: 6.5,
    price: 48000,
    material: "aluminum",
    saltwater: false,
    verdict: "Premium pontoon with twin tubes and lifting strakes for better handling. The upholstery and build quality are best-in-class. More expensive than Sun Tracker but lasts longer.",
    bestFor: ["Sandbar parties", "Large groups", "Premium freshwater", "Slow cruising"],
  },
  {
    id: "malibu-response-txi",
    brand: "Malibu",
    model: "Response TXi",
    year: 2024,
    type: "bowrider",
    loa: 20.5,
    beam: 8.0,
    draft: 15,
    weight: 3800,
    capacity: 6,
    maxHp: 350,
    fuel: 30,
    topSpeed: 36,
    cruiseSpeed: 22,
    cruiseBurn: 11.0,
    price: 95000,
    material: "fiberglass",
    saltwater: false,
    verdict: "Tournament slalom ski boat with a flat wake. The Mono hull tracks straight and produces minimal wake at slalom speeds. The gold standard for competitive skiing.",
    bestFor: ["Slalom skiing", "Tournament watersports", "Freshwater"],
  },
  {
    id: "crestliner-1850fishawk",
    brand: "Crestliner",
    model: "1850 Fish Hawk",
    year: 2024,
    type: "skiff",
    loa: 18.5,
    beam: 8.0,
    draft: 11,
    weight: 1900,
    capacity: 6,
    maxHp: 115,
    fuel: 22,
    topSpeed: 35,
    cruiseSpeed: 24,
    cruiseBurn: 5.0,
    price: 35000,
    material: "aluminum",
    saltwater: false,
    verdict: "An aluminum multispecies fishing boat. Tough, light, and easy to trailer. The go-to for Midwest walleye and bass anglers who need a boat that handles rocks and shallows.",
    bestFor: ["Freshwater fishing", "Walleye/bass", "Shallow water", "Trailering"],
  },
  {
    id: "rampage-24",
    brand: "Rampage",
    model: "24 Express",
    year: 2024,
    type: "cruiser",
    loa: 24.0,
    beam: 8.5,
    draft: 20,
    weight: 6800,
    capacity: 6,
    maxHp: 300,
    fuel: 90,
    topSpeed: 30,
    cruiseSpeed: 22,
    cruiseBurn: 8.5,
    price: 115000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A bluewater-capable 24ft express cruiser with overnight cabin. Heavier and more seaworthy than the Cutwater. Built for offshore day trips and weekend harbor-hopping.",
    bestFor: ["Offshore cruising", "Overnighting", "Saltwater", "Bluewater"],
  },
  {
    id: "yamaha-242x",
    brand: "Yamaha",
    model: "242X",
    year: 2024,
    type: "bowrider",
    loa: 24.2,
    beam: 8.5,
    draft: 16,
    weight: 4400,
    capacity: 12,
    maxHp: 360,
    fuel: 50,
    topSpeed: 48,
    cruiseSpeed: 30,
    cruiseBurn: 16.0,
    price: 72000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A jet-drive bowrider with twin 1.8L engines. No propellers = safer for swimming and shallower draft. Quick, agile, and saltwater-rated. The trade-off is higher fuel burn than sterndrives.",
    bestFor: ["Saltwater day cruising", "Watersports", "Swimming", "Shallow water"],
  },
  {
    id: "pursuit-c234",
    brand: "Pursuit",
    model: "C 234",
    year: 2024,
    type: "center-console",
    loa: 23.4,
    beam: 8.5,
    draft: 14,
    weight: 4500,
    capacity: 10,
    maxHp: 300,
    fuel: 45,
    topSpeed: 42,
    cruiseSpeed: 28,
    cruiseBurn: 9.0,
    price: 85000,
    material: "fiberglass",
    saltwater: true,
    verdict: "Premium 23ft saltwater center console built for offshore. The C 234 has a deeper V and more freeboard than most boats its size — a true canyon-capable day boat.",
    bestFor: ["Offshore fishing", "Saltwater families", "Bluewater", "Canyon runs"],
  },
  {
    id: "manitou-explore-24",
    brand: "Manitou",
    model: "Explore 24",
    year: 2024,
    type: "pontoon",
    loa: 24.3,
    beam: 8.5,
    draft: 10,
    weight: 3400,
    capacity: 14,
    maxHp: 200,
    fuel: 30,
    topSpeed: 32,
    cruiseSpeed: 20,
    cruiseBurn: 7.5,
    price: 52000,
    material: "aluminum",
    saltwater: false,
    verdict: "A performance pontoon with the V-Toon hull — actually handles like a sport boat, not a barge. The only pontoon we'd recommend for watersports. Triple tube with lifting strakes.",
    bestFor: ["Performance pontoon", "Watersports", "Large groups", "Freshwater"],
  },
  {
    id: "lewmar-16-skiff",
    brand: "Lewmar",
    model: "16 Skiff",
    year: 2024,
    type: "skiff",
    loa: 16.0,
    beam: 6.5,
    draft: 6,
    weight: 950,
    capacity: 4,
    maxHp: 40,
    fuel: 12,
    topSpeed: 28,
    cruiseSpeed: 18,
    cruiseBurn: 2.5,
    price: 18000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A minimalist flats skiff for skinny-water fishing. Drafts just 6 inches, poles silently, and costs less than a fishing kayak plus trailer. The pure fishing machine.",
    bestFor: ["Flats fishing", "Shallow water", "Solo anglers", "Budget saltwater"],
  },
  {
    id: "cobia-234cc",
    brand: "Cobia",
    model: "234 CC",
    year: 2024,
    type: "center-console",
    loa: 23.4,
    beam: 8.5,
    draft: 15,
    weight: 4200,
    capacity: 10,
    maxHp: 300,
    fuel: 45,
    topSpeed: 40,
    cruiseSpeed: 27,
    cruiseBurn: 8.5,
    price: 72000,
    material: "fiberglass",
    saltwater: true,
    verdict: "A versatile 23ft saltwater center console that bridges the gap between bay boats and offshore boats. The 234 CC can chase redfish in the morning and tuna in the afternoon.",
    bestFor: ["Versatile saltwater", "Near-shore + offshore", "Family fishing"],
  },
];

/** Get all boats, sorted by brand then model. */
export function getAllBoats(): BoatSpec[] {
  return [...boats].sort((a, b) =>
    a.brand === b.brand
      ? a.model.localeCompare(b.model)
      : a.brand.localeCompare(b.brand),
  );
}

/** Get a single boat by id. */
export function getBoat(id: string): BoatSpec | null {
  return boats.find((b) => b.id === id) ?? null;
}

/** Get all unique boat types. */
export function getBoatTypes(): string[] {
  const set = new Set(boats.map((b) => b.type));
  return Array.from(set).sort();
}

/** Get all unique brands. */
export function getBoatBrands(): string[] {
  const set = new Set(boats.map((b) => b.brand));
  return Array.from(set).sort();
}

/** Format price as USD currency string. */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

/** Format a number with thousand separators. */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
