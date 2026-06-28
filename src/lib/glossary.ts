/**
 * BoatGuider Marine Glossary
 * A curated dictionary of nautical terms used across our articles.
 * Terms are sorted alphabetically and tagged by category for filtering.
 */

export interface GlossaryTerm {
  term: string;
  /** Lowercase first letter, used for A-Z grouping */
  letter: string;
  definition: string;
  /** Related terms (slug-style, cross-referenced) */
  seeAlso?: string[];
  /** Category for filtering */
  category: "navigation" | "seamanship" | "equipment" | "safety" | "construction";
}

export const glossaryTerms: GlossaryTerm[] = [
  // A
  {
    term: "Abaft",
    letter: "a",
    definition: "Toward the stern (rear) of the boat. Opposite of 'abaft the beam' means behind a line drawn across the boat's widest point.",
    category: "navigation",
  },
  {
    term: "Abeam",
    letter: "a",
    definition: "At a right angle to the boat's centerline. An object 'abeam' is directly to your side. Used in navigation to describe relative bearing.",
    category: "navigation",
  },
  {
    term: "Aft",
    letter: "a",
    definition: "Toward, near, or in the stern (rear) of the boat. 'Aft cabin' = a cabin toward the back.",
    category: "construction",
  },
  {
    term: "Anchor Rode",
    letter: "a",
    definition: "The line, chain, or combination connecting the anchor to the boat. Scope is the ratio of rode length to water depth.",
    category: "equipment",
    seeAlso: ["scope"],
  },
  {
    term: "Auto Guidance",
    letter: "a",
    definition: "A chartplotter feature that routes you through water deep enough and under bridges tall enough for your vessel's draft and air draft.",
    category: "navigation",
  },
  // B
  {
    term: "Beam",
    letter: "b",
    definition: "The widest point of the boat. 'Beam sea' means waves hitting the boat from the side — the most uncomfortable and dangerous angle.",
    category: "construction",
  },
  {
    term: "Bearing",
    letter: "b",
    definition: "The horizontal direction to an object, measured in degrees from north. 'True bearing' uses true north; 'magnetic bearing' uses magnetic north.",
    category: "navigation",
  },
  {
    term: "Bilge",
    letter: "b",
    definition: "The lowest inner part of a boat's hull where water collects. Bilge pumps remove this water.",
    category: "construction",
  },
  {
    term: "Bow",
    letter: "b",
    definition: "The front (forward) part of the boat. 'Port bow' = front-left; 'starboard bow' = front-right.",
    category: "construction",
  },
  // C
  {
    term: "Catenary",
    letter: "c",
    definition: "The curve of an anchor chain caused by its own weight. Catenary helps absorb shock loads and keeps the anchor shank flat.",
    category: "seamanship",
    seeAlso: ["anchor rode", "scope"],
  },
  {
    term: "Chart Datum",
    letter: "c",
    definition: "The reference water level from which depths are measured on a nautical chart. In U.S. waters, this is usually Mean Lower Low Water (MLLW).",
    category: "navigation",
  },
  {
    term: "ClearVü",
    letter: "c",
    definition: "Garmin's down-scanning sonar technology that produces photo-like images of structure beneath the boat. Operates at 455/800 kHz.",
    category: "equipment",
  },
  {
    term: "Cleat",
    letter: "c",
    definition: "A T-shaped fitting on deck used to secure lines. Proper cleat hitch is essential for safe docking.",
    category: "equipment",
  },
  {
    term: "Cockpit",
    letter: "c",
    definition: "The open area at the stern of a boat, typically where fishing or boarding happens. Not to be confused with the helm.",
    category: "construction",
  },
  {
    term: "Course Over Ground (COG)",
    letter: "c",
    definition: "The actual direction the boat is moving over the earth's surface, accounting for wind, current, and leeway. Differs from heading.",
    category: "navigation",
  },
  // D
  {
    term: "Dead Reckoning",
    letter: "d",
    definition: "Navigating by calculating position from a known starting point, using heading, speed, and time. No GPS or landmarks required.",
    category: "navigation",
  },
  {
    term: "Deadrise",
    letter: "d",
    definition: "The angle between the boat's bottom and the horizontal, measured at the transom. More deadrise = smoother ride in rough water but less stability at rest.",
    category: "construction",
  },
  {
    term: "Depth Sounder",
    letter: "d",
    definition: "An instrument that measures water depth using sonar. Essential for avoiding groundings in shallow or unfamiliar water.",
    category: "equipment",
  },
  {
    term: "Displacement Hull",
    letter: "d",
    definition: "A hull that moves through the water by pushing it aside, rather than planing on top. Slower but more fuel-efficient than planing hulls.",
    category: "construction",
  },
  {
    term: "DSC (Digital Selective Calling)",
    letter: "d",
    definition: "A VHF radio feature that sends a digital distress alert with your MMSI and GPS position at the push of a button.",
    category: "safety",
    seeAlso: ["mmsi", "vhf"],
  },
  {
    term: "Draft",
    letter: "d",
    definition: "The minimum water depth a boat needs to float without touching bottom. Critical for navigating shallow areas and inlets.",
    category: "construction",
  },
  // E
  {
    term: "EPIRB",
    letter: "e",
    definition: "Emergency Position Indicating Radio Beacon. A satellite distress beacon that alerts rescue authorities with your GPS position. Registered to your vessel.",
    category: "safety",
  },
  // F
  {
    term: "Fairway",
    letter: "f",
    definition: "The navigable channel of a river or harbor. 'Mid-channel' is the center of the fairway.",
    category: "navigation",
  },
  {
    term: "Fender",
    letter: "f",
    definition: "A cushion (usually inflatable) hung over the boat's side to prevent contact with docks, pilings, or other boats.",
    category: "equipment",
  },
  {
    term: "Ferry Angle",
    letter: "f",
    definition: "The angle at which you point the bow upwind/current so that the element pushes you sideways toward a dock or destination while maintaining forward motion.",
    category: "seamanship",
    seeAlso: ["spring line"],
  },
  {
    term: "Freeboard",
    letter: "f",
    definition: "The distance from the waterline to the deck edge. More freeboard = drier ride and less likely to ship water over the side.",
    category: "construction",
  },
  // G
  {
    term: "Gimbal Bearing",
    letter: "g",
    definition: "The pivot point in a sterndrive (I/O) that allows the drive to turn and tilt. A common failure point on older sterndrives.",
    category: "equipment",
  },
  // H
  {
    term: "Hailing",
    letter: "h",
    definition: "Calling another vessel on VHF radio to establish communication. Done on Channel 16, then switch to a working channel.",
    category: "safety",
    seeAlso: ["vhf", "working channel"],
  },
  {
    term: "Helm",
    letter: "h",
    definition: "The steering station of the boat — where the wheel, throttle, and primary instruments are located. 'Taking the helm' = taking control.",
    category: "construction",
  },
  {
    term: "Hull Speed",
    letter: "h",
    definition: "The theoretical maximum speed of a displacement hull, calculated as 1.34 × √waterline length. Planing hulls exceed hull speed.",
    category: "construction",
  },
  // I
  {
    term: "Inboard",
    letter: "i",
    definition: "An engine mounted inside the boat, driving a propeller shaft through the hull. Common on wake boats and large cruisers.",
    category: "equipment",
    seeAlso: ["sterndrive", "outboard"],
  },
  // K
  {
    term: "Knot",
    letter: "k",
    definition: "A unit of speed equal to one nautical mile per hour (1.15 mph or 1.85 km/h). The standard speed unit in marine navigation.",
    category: "navigation",
  },
  // L
  {
    term: "Lee Shore",
    letter: "l",
    definition: "A shore that the wind is blowing onto — dangerous because the wind pushes you toward the rocks. Always keep a lee shore to leeward.",
    category: "safety",
  },
  {
    term: "LiveScope",
    letter: "l",
    definition: "Garmin's real-time forward-facing sonar that shows fish swimming ahead of the boat in motion. The biggest advance in fishing electronics since LCD fishfinders.",
    category: "equipment",
  },
  // M
  {
    term: "Mayday",
    letter: "m",
    definition: "The international distress call for grave and imminent danger. Said three times on VHF Channel 16, followed by vessel info and position.",
    category: "safety",
    seeAlso: ["pan-pan", "securite", "vhf"],
  },
  {
    term: "MMSI",
    letter: "m",
    definition: "Maritime Mobile Service Identity. A unique 9-digit number that identifies your vessel for DSC calls. Free from BoatUS (U.S.) or FCC (international).",
    category: "safety",
    seeAlso: ["dsc", "vhf"],
  },
  // N
  {
    term: "Nautical Mile",
    letter: "n",
    definition: "A unit of distance equal to 1,852 meters (1.15 statute miles). Based on one minute of latitude. Speed in knots = nautical miles per hour.",
    category: "navigation",
  },
  {
    term: "NMEA 2000",
    letter: "n",
    definition: "A marine networking standard that lets instruments (GPS, sonar, engine, autopilot) share data over a single cable. Plug-and-play between brands.",
    category: "equipment",
  },
  // O
  {
    term: "Outboard",
    letter: "o",
    definition: "An engine mounted on the boat's transom, combining engine, drive, and steering in one unit. The most common propulsion for small to mid-size boats.",
    category: "equipment",
    seeAlso: ["sterndrive", "inboard"],
  },
  // P
  {
    term: "Pan-Pan",
    letter: "p",
    definition: "The urgent-but-not-life-threatening distress call. Used for situations like a disabled engine drifting toward a lee shore. Pronounced 'pahn-pahn'.",
    category: "safety",
    seeAlso: ["mayday", "securite"],
  },
  {
    term: "Planing Hull",
    letter: "p",
    definition: "A hull that rises out of the water and skims across the surface at speed. Faster than displacement hulls but less efficient at low speeds.",
    category: "construction",
    seeAlso: ["displacement hull"],
  },
  {
    term: "Port",
    letter: "p",
    definition: "The left side of the boat when facing forward. Marked with red navigation lights and red channel markers (returning to port).",
    category: "navigation",
    seeAlso: ["starboard"],
  },
  // S
  {
    term: "Scope",
    letter: "s",
    definition: "The ratio of anchor rode length to water depth (plus bow height). 7:1 is the standard for overnight anchoring; 5:1 for lunch; 3:1 only in calm shallows.",
    category: "seamanship",
    seeAlso: ["anchor rode", "catenary"],
  },
  {
    term: "Sécurité",
    letter: "s",
    definition: "A safety warning broadcast to other vessels about a navigational hazard (floating debris, etc.). Pronounced 'say-cure-ih-tay'.",
    category: "safety",
    seeAlso: ["mayday", "pan-pan"],
  },
  {
    term: "SideVü",
    letter: "s",
    definition: "Garmin's side-scanning sonar that images structure up to 500 feet to either side of the boat. Operates at 455/800/1000 kHz.",
    category: "equipment",
    seeAlso: ["clearvü"],
  },
  {
    term: "Spring Line",
    letter: "s",
    definition: "A docking line run from a midship cleat to the dock, used to pivot the boat against the dock using engine power. The most important docking tool.",
    category: "seamanship",
    seeAlso: ["ferry angle"],
  },
  {
    term: "Starboard",
    letter: "s",
    definition: "The right side of the boat when facing forward. Marked with green navigation lights and green channel markers.",
    category: "navigation",
    seeAlso: ["port"],
  },
  {
    term: "Sterndrive",
    letter: "s",
    definition: "An inboard engine connected to an outboard-like drive unit through the transom. Also called I/O (inboard/outboard). Common on bowriders.",
    category: "equipment",
    seeAlso: ["outboard", "inboard", "gimbal bearing"],
  },
  {
    term: "Stern",
    letter: "s",
    definition: "The rear of the boat. 'Aft' and 'stern' are often used interchangeably, though 'aft' is a direction and 'stern' is a location.",
    category: "construction",
  },
  // T
  {
    term: "Transom",
    letter: "t",
    definition: "The flat (or slightly curved) rear surface of the boat. The transom holds the outboard(s) or sterndrive on most planing boats.",
    category: "construction",
  },
  {
    term: "Trim Tabs",
    letter: "t",
    definition: "Adjustable metal planes on the transom that redirect water flow to lift the bow or correct list. Essential for ride quality in rough water.",
    category: "equipment",
  },
  // V
  {
    term: "VHF",
    letter: "v",
    definition: "Very High Frequency radio. The primary communication and distress device on boats. Channel 16 is monitored by the Coast Guard for hailing and distress.",
    category: "safety",
    seeAlso: ["dsc", "mmsi", "mayday"],
  },
  // W
  {
    term: "Working Channel",
    letter: "w",
    definition: "A VHF channel used for routine communication after hailing on Channel 16. Common working channels: 68, 69, 71, 72, 78.",
    category: "safety",
    seeAlso: ["vhf", "hailing"],
  },
];

/** Get all unique first letters (lowercased), sorted A-Z. */
export function getGlossaryLetters(): string[] {
  const set = new Set<string>();
  glossaryTerms.forEach((t) => set.add(t.letter));
  return Array.from(set).sort();
}

/** Get terms grouped by letter, for the A-Z index. */
export function getGlossaryByLetter(): Map<string, GlossaryTerm[]> {
  const map = new Map<string, GlossaryTerm[]>();
  glossaryTerms.forEach((t) => {
    const arr = map.get(t.letter) ?? [];
    arr.push(t);
    map.set(t.letter, arr);
  });
  // Sort terms within each letter alphabetically
  map.forEach((arr) => arr.sort((a, b) => a.term.localeCompare(b.term)));
  return map;
}

/** Get all unique categories, sorted. */
export function getGlossaryCategories(): string[] {
  const set = new Set<string>();
  glossaryTerms.forEach((t) => set.add(t.category));
  return Array.from(set).sort();
}
