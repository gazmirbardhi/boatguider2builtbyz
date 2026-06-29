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
  // Additional terms to expand the glossary
  {
    term: "AIS",
    letter: "a",
    definition: "Automatic Identification System. A VHF-based system that broadcasts your vessel's position, course, and speed to other AIS-equipped vessels. Required on large vessels, optional on recreational boats.",
    category: "safety",
  },
  {
    term: "Apparent Wind",
    letter: "a",
    definition: "The wind you feel on a moving boat — a combination of true wind and the wind created by your own motion. Differs from true wind in both speed and direction.",
    category: "navigation",
  },
  {
    term: "Backing Down",
    letter: "b",
    definition: "Operating the engine in reverse, typically used when fighting large fish to keep the line from breaking or when maneuvering in tight spaces.",
    category: "seamanship",
  },
  {
    term: "Ballast",
    letter: "b",
    definition: "Weight placed low in the hull to improve stability. In wake boats, ballast tanks are filled with water to create larger wakes for surfing and boarding.",
    category: "construction",
  },
  {
    term: "Berth",
    letter: "b",
    definition: "A sleeping area on a boat. Also, a designated spot where a boat is moored ('your berth at the marina').",
    category: "construction",
  },
  {
    term: "Bimini Top",
    letter: "b",
    definition: "A canvas sunshade mounted on a metal frame, typically over the cockpit or helm. Folds down when not needed. Named after the Bimini islands in the Bahamas.",
    category: "equipment",
  },
  {
    term: "Bulkhead",
    letter: "b",
    definition: "A vertical wall inside the hull that divides the boat into compartments. Bulkheads add structural rigidity and create watertight sections for safety.",
    category: "construction",
  },
  {
    term: "Cast Off",
    letter: "c",
    definition: "To release the lines holding the boat to the dock, preparing to depart. The reverse of 'make fast' or 'tie up'.",
    category: "seamanship",
  },
  {
    term: "Chine",
    letter: "c",
    definition: "The intersection of the boat's bottom and sides. A 'hard chine' is a sharp angle; a 'soft chine' is rounded. Chines affect planing behavior and ride quality.",
    category: "construction",
  },
  {
    term: "Clevis Pin",
    letter: "c",
    definition: "A cylindrical pin with a head used to connect shackles, turnbuckles, and other fittings. Secured with a cotter pin or split ring.",
    category: "equipment",
  },
  {
    term: "Cockpit Drain",
    letter: "c",
    definition: "A scupper or drain that lets water out of the cockpit. Self-bailing cockpits drain by gravity; non-self-bailing require a bilge pump.",
    category: "construction",
  },
  {
    term: "Cuddy Cabin",
    letter: "c",
    definition: "A small, enclosed cabin in the bow of a boat, typically with a V-berth and minimal headroom. Common on 18-22 ft bowriders and center consoles.",
    category: "construction",
  },
  {
    term: "Drag",
    letter: "d",
    definition: "The resistance of water against the hull. Minimizing drag (through hull design, bottom paint, and trim) improves speed and fuel efficiency.",
    category: "construction",
  },
  {
    term: "Fairlead",
    letter: "f",
    definition: "A fitting that guides a line or chain, preventing chafe and keeping it running true. Used on anchor rodes, dock lines, and sailing sheets.",
    category: "equipment",
  },
  {
    term: "Flare",
    letter: "f",
    definition: "1. An outward curve of the hull at the bow that deflects spray. 2. A pyrotechnic distress signal — required safety equipment on many vessels.",
    category: "safety",
  },
  {
    term: "Gelcoat",
    letter: "g",
    definition: "The outermost layer of a fiberglass hull — a pigmented resin that provides color, gloss, and water resistance. Requires periodic compounding and waxing to maintain.",
    category: "construction",
  },
  {
    term: "GPS",
    letter: "g",
    definition: "Global Positioning System. A satellite-based navigation system that provides position, speed, and time. Standard on all modern chartplotters.",
    category: "navigation",
  },
  {
    term: "Ground Tackle",
    letter: "g",
    definition: "The collective term for the anchor, rode, chain, and all hardware used to secure the boat to the bottom. 'Good ground tackle' = properly sized for your vessel.",
    category: "equipment",
    seeAlso: ["anchor rode", "scope"],
  },
  {
    term: "Gunwale",
    letter: "g",
    definition: "The upper edge of the boat's side — the 'rail'. Pronounced 'gun-nel'. Where you mount rod holders, cleats, and railings.",
    category: "construction",
  },
  {
    term: "Halyard",
    letter: "h",
    definition: "A line used to raise and lower sails, flags, or antennas on a boat. Originally 'haul-yard' — a line to haul a yard arm.",
    category: "equipment",
  },
  {
    term: "Hatch",
    letter: "h",
    definition: "An opening in the deck with a cover, providing access to storage or the bilge below. Should be dogged (secured) in rough weather.",
    category: "construction",
  },
  {
    term: "Head",
    letter: "h",
    definition: "The marine toilet (bathroom). 'Going to the head' = using the bathroom. The name comes from the historical placement at the bow (head) of sailing ships.",
    category: "construction",
  },
  {
    term: "Heading",
    letter: "h",
    definition: "The direction the boat's bow is pointing, in degrees from north. Differs from Course Over Ground (COG) when wind or current push you sideways.",
    category: "navigation",
    seeAlso: ["course over ground (cog)"],
  },
  {
    term: "Keel",
    letter: "k",
    definition: "The structural backbone of the boat, running along the bottom from bow to stern. Provides ballast (on sailboats) and prevents sideways sliding.",
    category: "construction",
  },
  {
    term: "Knotmeter",
    letter: "k",
    definition: "An instrument that measures the boat's speed through the water using a paddlewheel or ultrasonic sensor. Differs from GPS speed (which measures speed over ground).",
    category: "equipment",
  },
  {
    term: "Lazarette",
    letter: "l",
    definition: "A storage compartment in the stern of the boat, typically accessed through a hatch in the cockpit. Used for fenders, lines, and spare equipment.",
    category: "construction",
  },
  {
    term: "LOA",
    letter: "l",
    definition: "Length Overall. The maximum length of the boat from the tip of the bow to the end of the stern (including any extensions like pulpits or platforms).",
    category: "construction",
  },
  {
    term: "LWL",
    letter: "l",
    definition: "Length at the Waterline. The length of the boat at the water's surface. Used to calculate hull speed and displacement ratios.",
    category: "construction",
    seeAlso: ["hull speed"],
  },
  {
    term: "Make Fast",
    letter: "m",
    definition: "To securely tie a line to a cleat or bollard. 'Make fast the bow line' = tie the bow line securely to the dock cleat.",
    category: "seamanship",
    seeAlso: ["cleat"],
  },
  {
    term: "Mooring",
    letter: "m",
    definition: "A permanent anchor system (typically a heavy block with a chain and buoy) that boats tie to instead of anchoring. Common in harbors and marinas.",
    category: "seamanship",
    seeAlso: ["anchor rode"],
  },
  {
    term: "PFD",
    letter: "p",
    definition: "Personal Flotation Device. A life jacket. Type I (offshore), Type II (near-shore), Type III (flotation aid), Type IV (throwable), Type V (special use). Required for every person aboard.",
    category: "safety",
  },
  {
    term: "Pilothouse",
    letter: "p",
    definition: "An enclosed helm station with windows, protecting the operator from weather. Common on commercial vessels and cruising boats in cold climates.",
    category: "construction",
  },
  {
    term: "Prop Walk",
    letter: "p",
    definition: "The sideways force of the propeller that pushes the stern to one side (usually port in reverse on a right-hand prop). Used to advantage in close-quarters maneuvering.",
    category: "seamanship",
  },
  {
    term: "Pulpit",
    letter: "p",
    definition: "A railing extension at the bow, forward of the deck. The anchor is often mounted on the pulp. Also called a bow pulpit.",
    category: "construction",
  },
  {
    term: "Raw Water",
    letter: "r",
    definition: "Water drawn from outside the boat (lake or ocean) for cooling engines, flushing toilets, or washdown systems. Must be filtered to prevent debris ingress.",
    category: "equipment",
  },
  {
    term: "Rode",
    letter: "r",
    definition: "Short for 'anchor rode' — the line, chain, or combination connecting the anchor to the boat.",
    category: "equipment",
    seeAlso: ["anchor rode", "scope"],
  },
  {
    term: "Rubrail",
    letter: "r",
    definition: "A protective strip along the gunwale that absorbs contact with docks and pilings. Usually made of rubber, vinyl, or metal-over-rubber.",
    category: "construction",
  },
  {
    term: "Running Rigging",
    letter: "r",
    definition: "Lines and tackle that are adjusted while sailing — halyards, sheets, outhauls. Contrast with 'standing rigging' (the fixed wires that support the mast).",
    category: "equipment",
  },
  {
    term: "Scupper",
    letter: "s",
    definition: "A drain in the deck or cockpit that lets water flow overboard. Self-bailing decks have scuppers that drain by gravity.",
    category: "construction",
  },
  {
    term: "Seacock",
    letter: "s",
    definition: "A valve on a through-hull fitting that can be closed to prevent water entering the boat. Must be accessible and maintained — a failed seacock can sink a boat.",
    category: "equipment",
  },
  {
    term: "Shackle",
    letter: "s",
    definition: "A U-shaped metal fitting with a pin, used to connect lines, chain, and hardware. The clevis pin shackle is the most common on recreational boats.",
    category: "equipment",
  },
  {
    term: "Skeg",
    letter: "s",
    definition: "A fixed fin below the hull that protects the propeller and provides directional stability. Also called a 'skeg guard' on outboards.",
    category: "construction",
  },
  {
    term: "Sound Signal",
    letter: "s",
    definition: "A horn or whistle signal used to communicate intentions in fog or restricted visibility. One short blast = altering to starboard; two = port; five = danger.",
    category: "safety",
  },
  {
    term: "Splice",
    letter: "s",
    definition: "To join two lines (or a line to itself) by weaving the strands together, rather than tying a knot. A splice is stronger than a knot and runs through blocks more smoothly.",
    category: "seamanship",
  },
  {
    term: "Standing Rigging",
    letter: "s",
    definition: "The fixed wires and cables that support the mast on a sailboat — forestay, backstay, and shrouds. Contrast with running rigging.",
    category: "equipment",
  },
  {
    term: "Tachometer",
    letter: "t",
    definition: "An instrument that displays engine RPM. Essential for matching prop to engine and monitoring engine health. 'Tach' for short.",
    category: "equipment",
  },
  {
    term: "Tide Range",
    letter: "t",
    definition: "The vertical distance between high and low tide at a given location. Ranges from inches (inland waters) to 40+ feet (Bay of Fundy). Affects dock clearance and anchor scope.",
    category: "navigation",
  },
  {
    term: "Topping Lift",
    letter: "t",
    definition: "A line that supports the outboard end of a boom when the sail is lowered. Also used on outboard motor brackets to tilt the engine.",
    category: "equipment",
  },
  {
    term: "Trim",
    letter: "t",
    definition: "1. The bow-up or bow-down attitude of a planing boat, adjusted with trim tabs or engine trim. 2. To adjust sails for optimal angle to the wind.",
    category: "seamanship",
  },
  {
    term: "Trolling Motor",
    letter: "t",
    definition: "An electric motor used for slow, precise positioning — primarily for fishing. Bow-mounted (hand or foot controlled) or transom-mounted. Powered by 12V or 24V batteries.",
    category: "equipment",
  },
  {
    term: "V-Berth",
    letter: "v",
    definition: "A V-shaped sleeping berth in the bow of a boat, where the hull narrows. The most common forward berth on cruisers and cuddy cabins.",
    category: "construction",
  },
  {
    term: "Vang",
    letter: "v",
    definition: "A line or hydraulic ram that pulls the boom down to control sail shape. 'Preventer vang' prevents accidental jibes. Essential on racing sailboats.",
    category: "equipment",
  },
  {
    term: "Wake",
    letter: "w",
    definition: "The waves created by the boat as it moves through the water. 'No wake zone' = idle speed only. Large wakes cause shore erosion and dock damage.",
    category: "seamanship",
  },
  {
    term: "Waterline",
    letter: "w",
    definition: "The line where the water surface meets the hull. 'Above the waterline' = visible; 'below the waterline' = submerged. Growth below the waterline increases drag.",
    category: "construction",
  },
  {
    term: "Waypoint",
    letter: "w",
    definition: "A saved GPS position used for navigation. Waypoints can mark fishing spots, route turns, or hazards. Routes are sequences of waypoints.",
    category: "navigation",
  },
  {
    term: "Windlass",
    letter: "w",
    definition: "A motorized winch used to raise and lower the anchor. Essential on boats with heavy all-chain rodes. Should not be used to pull the boat forward — use the engine.",
    category: "equipment",
    seeAlso: ["anchor rode"],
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

/** Generate a URL-safe slug from a term name. */
export function termToSlug(term: string): string {
  return term
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Reverse: slug back to term name (best effort). */
export function slugToTerm(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Get a glossary term by its slug. Returns null if not found. */
export function getGlossaryTermBySlug(slug: string): GlossaryTerm | null {
  return glossaryTerms.find((t) => termToSlug(t.term) === slug) ?? null;
}

/** Get all glossary terms with their slugs, for generateStaticParams. */
export function getAllGlossarySlugs(): { slug: string; term: GlossaryTerm }[] {
  return glossaryTerms.map((t) => ({ slug: termToSlug(t.term), term: t }));
}

/** Find related articles for a glossary term (by tag/category matching). */
export function getRelatedArticlesForTerm(
  term: GlossaryTerm,
  posts: { slug: string; title: string; description: string; category: string; tags: string[]; date: string }[],
): { slug: string; title: string; description: string; category: string; tags: string[]; date: string }[] {
  const termLower = term.term.toLowerCase();
  const categoryMap: Record<string, string[]> = {
    navigation: ["navigation", "charts", "noaa"],
    seamanship: ["seamanship", "docking", "anchoring", "safety"],
    equipment: ["marine-electronics", "garmin", "batteries", "electrical", "transducer"],
    safety: ["safety", "vhf", "communication", "seamanship"],
    construction: ["hull", "construction"],
  };
  const relatedTags = categoryMap[term.category] ?? [];

  return posts
    .map((p) => {
      let score = 0;
      // Check if the term appears in the post's tags
      if (p.tags.some((t) => t.toLowerCase().includes(termLower) || termLower.includes(t.toLowerCase()))) {
        score += 20;
      }
      // Check if the term's category maps to any of the post's tags
      if (p.tags.some((t) => relatedTags.includes(t.toLowerCase()))) {
        score += 10;
      }
      // Check if the term appears in the post's category
      if (p.category.toLowerCase().includes(termLower)) {
        score += 15;
      }
      // Check if the term's category matches the post's category
      if (relatedTags.includes(p.category.toLowerCase())) {
        score += 5;
      }
      return { post: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.post);
}
