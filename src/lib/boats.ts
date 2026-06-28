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
