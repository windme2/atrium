/**
 * ATRIUM — single source of truth for brand, copy, projects, materials,
 * services and process. Swap the placeholder brand by editing `brand` below;
 * every component reads from here.
 */

/** Only https:// URLs or same-origin paths may receive form submissions. */
function safeEndpoint(value: string | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    return new URL(value).protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

export const brand = {
  name: "ATRIUM",
  displayName: "Atrium",
  offices: "BKK",
  tagline: "Quiet spaces, lasting form",
  description:
    "Atrium is an architectural interior design studio crafting minimalist workspaces, hospitality venues and private residences from raw concrete, natural timber and calibrated light.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://atrium.example",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "studio@atrium.example",
  address: ["88 Sathorn Soi 12, Silom", "Bangkok 10500, Thailand"],
  hours: "Mon–Fri, 09:00–18:00",
  responseSla: "2 Business Days",
  founded: 2014,
  year: 2026,
  refPrefix: "ATR-2026-",
  /** Optional: POST endpoint for the inquiry form. When null the form shows a preview. */
  inquiryEndpoint: safeEndpoint(process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT),
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Behance", href: "https://behance.net" },
  ],
} as const;

export const heroImage = {
  src: "/images/hero-boardroom.webp",
  width: 1536,
  height: 1024,
  alt: "A glass-framed boardroom at blue hour with a white oak table, charcoal chairs, a single mustard chair at the head, and a board-formed concrete wall lit by a warm pendant.",
} as const;

export const nav = [
  { label: "Projects", route: "/projects", href: "#spaces" },
  { label: "Services", route: "/services", href: "#disciplines" },
  { label: "Materials", route: "/materials", href: "#materials" },
  { label: "Studio", route: "/studio", href: "#studio" },
  { label: "Contact", route: "/contact", href: "#commission" },
] as const;

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

export type MaterialId = "concrete" | "oak" | "steel" | "wool";

export interface Material {
  id: MaterialId;
  name: string;
  summary: string;
  scene: CropId;
  samplePosition: string;
  sampleSize: string;
  hex: string;
  origin: string;
  finish: string;
  acoustic: string;
  maintenance: string;
}

export const materials: readonly Material[] = [
  {
    id: "concrete",
    name: "Board-formed concrete",
    summary: "Rows of tie holes trace the cast concrete wall beside the ceramic vessels.",
    scene: "pavilion",
    samplePosition: "2% 41%",
    sampleSize: "568%",
    hex: "#6A6254",
    origin: "Cast in place with rough-sawn spruce boards; tie-rod cones left exposed on a 600 mm grid.",
    finish: "Penetrating matte silane seal. No gloss, no wax.",
    acoustic: "NRC 0.05 (reflective), balanced in-room with wool rugs and oak millwork.",
    maintenance: "Dry-dust monthly. Re-seal every 5–7 years. Spot clean with pH-neutral soap only.",
  },
  {
    id: "oak",
    name: "Natural white oak",
    summary: "Daylight picks out the grain along the shared oak desks.",
    scene: "office",
    samplePosition: "17.33% 82.2%",
    sampleSize: "885%",
    hex: "#AF8F6E",
    origin: "FSC-certified quarter-sawn white oak, kiln-dried and milled in Gifu, Japan.",
    finish: "Two-coat hardwax oil, matte (gloss 5). Open pore retained for tactile grain.",
    acoustic: "NRC 0.15 solid; NRC 0.65 when slatted over 40 mm mineral-wool backing.",
    maintenance: "Wipe with a damp cloth. Re-oil high-touch surfaces annually; full surfaces every 3 years.",
  },
  {
    id: "steel",
    name: "Blackened steel",
    summary: "Slender black frames follow the glass wall, catching a cool reflection at dusk.",
    scene: "room",
    samplePosition: "33.07% 28.57%",
    sampleSize: "1421%",
    hex: "#323C49",
    origin: "Hot-rolled mild steel sections, welded and ground flush in a Bangkok workshop.",
    finish: "Two-stage matte powder coat, RAL 9005 tone-matched to #1A1B1E. 25 mm face width.",
    acoustic: "Acoustic-rated double glazing to Rw 38 dB within the 25 mm frame system.",
    maintenance: "Wipe with a microfibre cloth. Touch-up kit supplied at handover; no waxing.",
  },
  {
    id: "wool",
    name: "Wool upholstery",
    summary: "Rust-coloured wool wraps the curved banquette beside the dining counter.",
    scene: "dining",
    samplePosition: "4.28% 85.8%",
    sampleSize: "1102%",
    hex: "#3B1807",
    origin: "Danish wool woven in Jutland and dyed to suit each interior.",
    finish: "Pilling-resistant 100% wool, 100,000+ Martindale rub cycles.",
    acoustic: "NRC 0.30 when upholstered over 30 mm high-density foam.",
    maintenance: "Vacuum with a soft brush monthly. Professional dry-clean every 24 months.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Projects & imagery                                                  */
/* ------------------------------------------------------------------ */

/**
 * Project images and detail crops.
 */
export interface Crop {
  src: string;
  x: number; // object-position x %
  y: number; // object-position y %
  zoom: number;
  caption: string;
}

export const crops = {
  courtyard: { src: "/images/courtyard.webp", x: 50, y: 50, zoom: 1, caption: "Sunken lounge around a planted courtyard" },
  office: { src: "/images/office.webp", x: 50, y: 50, zoom: 1, caption: "Oak desks and steel-framed meeting rooms" },
  pavilion: { src: "/images/pavilion.webp", x: 50, y: 50, zoom: 1, caption: "Ceramics displayed beneath a skylight" },
  dining: { src: "/images/dining.webp", x: 50, y: 50, zoom: 1, caption: "Curved dining counter and wool banquettes" },
  ledge: { src: "/images/ledge.webp", x: 50, y: 50, zoom: 1, caption: "Sunlit oak ledge and garden-facing lounge" },
  room: { src: heroImage.src, x: 68, y: 50, zoom: 1, caption: "The room at blue hour" },
  table: { src: heroImage.src, x: 56, y: 66, zoom: 1.9, caption: "White oak table and charcoal seating" },
  pendant: { src: heroImage.src, x: 61, y: 32, zoom: 2.1, caption: "2700K pendant over board-formed concrete" },
  chair: { src: heroImage.src, x: 59, y: 50, zoom: 2.4, caption: "The single focal chair, muted mustard wool" },
  window: { src: heroImage.src, x: 36, y: 38, zoom: 2.1, caption: "Twilight glazing in blackened steel" },
  floor: { src: heroImage.src, x: 55, y: 94, zoom: 2, caption: "Warm light pooled on polished screed" },
  // Detail crops of the single visualisation behind each project. Captions describe only what is visible.
  ledgeChair: { src: "/images/ledge.webp", x: 44, y: 66, zoom: 2.8, caption: "Leather lounge chair on a woven jute rug" },
  ledgeTable: { src: "/images/ledge.webp", x: 74, y: 70, zoom: 2.8, caption: "Cracked reclaimed-timber coffee table" },
  ledgeGarden: { src: "/images/ledge.webp", x: 85, y: 35, zoom: 2, caption: "Garden-facing glazing and linen curtain" },
  ledgePlaster: { src: "/images/ledge.webp", x: 66, y: 30, zoom: 1.8, caption: "Hand-finished plaster catching leaf shadow" },
  diningCounter: { src: "/images/dining.webp", x: 82, y: 70, zoom: 2, caption: "Illuminated counter facing the open kitchen" },
  diningConcrete: { src: "/images/dining.webp", x: 72, y: 25, zoom: 1.8, caption: "Board-formed concrete canopy" },
  diningBanquette: { src: "/images/dining.webp", x: 15, y: 80, zoom: 1.9, caption: "Channel-tufted wool banquette" },
  diningTable: { src: "/images/dining.webp", x: 40, y: 88, zoom: 2, caption: "Table setting with linen napkins and stemware" },
  pavilionSkylight: { src: "/images/pavilion.webp", x: 62, y: 14, zoom: 1.8, caption: "Skylight framing the tree canopy" },
  pavilionVessels: { src: "/images/pavilion.webp", x: 20, y: 70, zoom: 2.2, caption: "Large ceramic vessels on oak plinths" },
  pavilionTieHoles: { src: "/images/pavilion.webp", x: 8, y: 22, zoom: 2.4, caption: "Tie-hole pattern in the cast concrete wall" },
  pavilionVista: { src: "/images/pavilion.webp", x: 68, y: 62, zoom: 2.4, caption: "A framed view through to the garden" },
  officeDesks: { src: "/images/office.webp", x: 25, y: 75, zoom: 1.8, caption: "Oak desk with task light and stone planter" },
  officeGlass: { src: "/images/office.webp", x: 85, y: 35, zoom: 2, caption: "Steel-framed meeting room with a paper pendant" },
  officeCeiling: { src: "/images/office.webp", x: 45, y: 10, zoom: 1.8, caption: "Exposed concrete beams and black track lighting" },
  officeFloor: { src: "/images/office.webp", x: 75, y: 85, zoom: 1.8, caption: "Oak floor in afternoon light" },
  courtyardLounge: { src: "/images/courtyard.webp", x: 62, y: 75, zoom: 1.9, caption: "Sunken lounge in stone-toned upholstery" },
  courtyardGarden: { src: "/images/courtyard.webp", x: 68, y: 40, zoom: 1.9, caption: "Courtyard planting behind sliding glass" },
  courtyardSteps: { src: "/images/courtyard.webp", x: 22, y: 72, zoom: 2, caption: "Stepped edge down into the lounge" },
  courtyardDining: { src: "/images/courtyard.webp", x: 10, y: 48, zoom: 2.3, caption: "Oak dining table beyond the concrete column" },
} as const satisfies Record<string, Crop>;

export type CropId = keyof typeof crops;

export type ProjectType = "WORKSPACE" | "RESIDENTIAL" | "HOSPITALITY" | "EXHIBITION";
export const projectFilters = ["ALL", "WORKSPACE", "RESIDENTIAL", "HOSPITALITY", "EXHIBITION"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export interface Project {
  id: string;
  year: number;
  name: string;
  type: ProjectType;
  area: number;
  location: string;
  concept: string;
  challenge: string;
  insight: string;
  metrics: readonly { value: string; label: string }[];
  mood: readonly string[];
  colorSystem: readonly { name: string; hex: string; role: string }[];
  highlights: readonly { title: string; detail: string }[];
  technical: readonly { label: string; value: string }[];
  outcome: string;
  /** Material and framing of the visible detail in this project's preview. */
  materials: readonly [MaterialId, string, string][];
  lighting: { temperature: string; note: string };
  duration: string;
  durationScope?: "build";
  /** One sentence for meta descriptions; falls back to the first sentence of `concept`. */
  summary?: string;
  preview: CropId;
  gallery: readonly CropId[];
}

export const projects: readonly Project[] = [
  {
    id: "sathorn-boardroom",
    year: 2025,
    name: "Sathorn Boardroom",
    type: "WORKSPACE",
    area: 142,
    location: "Bangkok, TH",
    concept:
      "A glass-framed boardroom set within a developer's headquarters. A single white oak table anchors the room, flanked by charcoal seating, with one mustard chair marking the head. Board-formed concrete grounds the far wall while a low pendant pools warm light against the blue-hour glazing.",
    challenge:
      "The existing perimeter floorplate suffered from harsh afternoon glare, highway noise along Sathorn Road, and a cavernous glass box that felt clinical during long executive sessions.",
    insight:
      "Boardrooms are used most intensely at dusk and during presentations. Controlling acoustic decay and anchoring the eye on a single warm focal plane calms the entire room without closing off the skyline.",
    metrics: [
      { value: "142 m²", label: "Net internal area" },
      { value: "Rw 38 dB", label: "Acoustic glazing rating" },
      { value: "2700K", label: "Warm pendant scene" },
      { value: "26 wks", label: "Concept to handover" },
    ],
    mood: ["Blue-hour glazing", "Matte cast concrete", "Quarter-sawn oak", "Single focal colour"],
    colorSystem: [
      { name: "Cast Concrete", hex: "#6A6254", role: "Acoustic mass & datum wall" },
      { name: "Natural White Oak", hex: "#AF8F6E", role: "5.4 m monolithic table" },
      { name: "Blackened Steel", hex: "#323C49", role: "25 mm acoustic mullions" },
      { name: "Ochre Wool", hex: "#C29243", role: "Single focal head chair" },
    ],
    highlights: [
      {
        title: "Acoustic glass threshold",
        detail:
          "Double-glazed 25 mm blackened-steel partitions isolate executive meetings from the open floor while keeping natural daylight deep inside the plan.",
      },
      {
        title: "Concealed table technology",
        detail:
          "Power, HDMI and conference microphones sit flush beneath flush-cut oak hatches, keeping the 5.4 metre tabletop completely free of clutter.",
      },
      {
        title: "Dusk-calibrated lighting",
        detail:
          "A custom linear pendant washes faces softly at 2700K while wall washers graze the tie-rod concrete, eliminating screen reflections.",
      },
    ],
    technical: [
      { label: "Acoustic performance", value: "Rw 38 dB perimeter glazing with concealed ceiling micro-perforated plaster (NRC 0.70)." },
      { label: "Lighting control", value: "DALI 4-scene dimming (Daylight, Presentation, Dusk, Evening) with CRI 97 fixtures." },
      { label: "MEP integration", value: "Linear slot diffusers hidden within the steel transom; zero visible ceiling grilles." },
    ],
    outcome:
      "Reduced perceived meeting fatigue across multi-hour board sessions and became the signature client-hosting room for the headquarters.",
    materials: [
      ["concrete", "56.8% 40.2%", "931%"],
      ["oak", "62.0% 54.9%", "1019%"],
      ["steel", "33.1% 27.0%", "1421%"],
      ["wool", "61.2% 48.6%", "2700%"],
    ],
    lighting: { temperature: "2700K", note: "Single pendant plus wall-washed concrete; dusk-balanced daylight at the window." },
    duration: "26 weeks",
    preview: "room",
    gallery: ["room", "pendant", "table", "chair", "window", "floor"],
  },
  {
    id: "ledge-house",
    year: 2025,
    name: "Ledge House",
    type: "RESIDENTIAL",
    area: 310,
    location: "Ekkamai, Bangkok",
    concept:
      "A three-storey family residence organised around a double-height plaster wall. Oak ledges replace furniture where possible, and light is held low and warm after sunset.",
    challenge:
      "A narrow urban plot surrounded by neighbouring eaves left the ground level dim and fragmented into small, disconnected rooms.",
    insight:
      "Replacing freestanding storage with continuous architectural oak ledges and opening the rear elevation to a pocket garden pulls light and calm across the entire floorplate.",
    metrics: [
      { value: "310 m²", label: "Three-storey residence" },
      { value: "0", label: "Ceiling downlights in living" },
      { value: "2700K", label: "Low-level evening light" },
      { value: "52 wks", label: "Full turnkey delivery" },
    ],
    mood: ["Hand-trowelled lime plaster", "Pocket garden", "Low horizon seating", "Filtered morning sun"],
    colorSystem: [
      { name: "Warm Lime Plaster", hex: "#D8CEBE", role: "Double-height light reflector" },
      { name: "Gifu White Oak", hex: "#AF8F6E", role: "Cantilevered ledges & joinery" },
      { name: "Raw Linen", hex: "#E5DDD0", role: "Low-back modular seating" },
      { name: "Charcoal Steel", hex: "#2E2C28", role: "Slim garden glazing frame" },
    ],
    highlights: [
      {
        title: "Cantilevered oak datum",
        detail: "A continuous 9 metre solid oak ledge acts as bench, media console and display shelf, keeping the floor plane clear.",
      },
      {
        title: "Glare-free lime plaster",
        detail:
          "Mineral plaster finished by hand absorbs harsh specular reflections and softens the shifting leaf shadows from the courtyard.",
      },
      {
        title: "Garden-first sightlines",
        detail: "Low-slung seating keeps the window sill unobstructed from the entrance hall straight through to the moss garden.",
      },
    ],
    technical: [
      { label: "Thermal & glazing", value: "Low-E double-glazed, thermally broken steel-look frames to cut Bangkok heat gain." },
      { label: "Lighting strategy", value: "100% indirect cove, floor and table lighting at 2700K for calm evening transition." },
      { label: "Joinery tolerance", value: "1.5 mm shadow-gap reveals milled in Gifu and assembled on site." },
    ],
    outcome: "Transformed a tight urban site into a sunlit, quiet family home where daylight and seasonal garden views lead every room.",
    materials: [
      ["oak", "57.3% 61.7%", "628%"],
      ["steel", "90.0% 22.1%", "1125%"],
    ],
    lighting: { temperature: "2700K", note: "Layered low-level light; no ceiling downlights in living areas." },
    duration: "52 weeks",
    preview: "ledge",
    gallery: ["ledge", "ledgeChair", "ledgeTable", "ledgeGarden", "ledgePlaster"],
  },
  {
    id: "ember-ash-dining",
    year: 2024,
    name: "Ember & Ash Dining",
    type: "HOSPITALITY",
    area: 220,
    location: "Singapore, SG",
    concept:
      "A 42-cover tasting counter and private room. Concrete walls absorb the kitchen's heat in tone, while wool banquettes keep conversation soft and close.",
    challenge:
      "High-volume wood-fire cooking created strong acoustic reverberation and visual heat, making intimate table conversation difficult in the original shophouse shell.",
    insight:
      "Sweeping the counter in a single curve draws every diner toward the hearth while dense wool upholstery and micro-textured plaster absorb kitchen clatter.",
    metrics: [
      { value: "42", label: "Tasting covers" },
      { value: "220 m²", label: "Dining & private room" },
      { value: "2200K", label: "Candlelight table pools" },
      { value: "34 wks", label: "Design to opening" },
    ],
    mood: ["Wood-fire warmth", "Curved concrete canopy", "Rust wool banquettes", "Intimate amber light"],
    colorSystem: [
      { name: "Smoked Concrete", hex: "#6A6254", role: "Sweeping acoustic canopy" },
      { name: "Rust Danish Wool", hex: "#5A2A16", role: "Curved banquette upholstery" },
      { name: "Oiled Oak", hex: "#9E7E5E", role: "Tactile counter edge" },
      { name: "Amber Glow", hex: "#D4A288", role: "2200K concealed counter light" },
    ],
    highlights: [
      {
        title: "Sweeping concrete canopy",
        detail: "A monolithic curved bulkhead frames the open hearth and guides guest movement naturally from arrival to counter.",
      },
      {
        title: "Acoustic wool banquettes",
        detail: "Heavyweight 100% Danish wool over 30 mm high-density foam softens dining-room chatter without visible acoustic panels.",
      },
      {
        title: "Pinpoint table illumination",
        detail: "Narrow-beam 2200K warm-dimming optics illuminate each plate cleanly while leaving surrounding walls in restful shadow.",
      },
    ],
    technical: [
      { label: "Extraction & acoustics", value: "Low-velocity silent hood integrated inside the curved concrete canopy (< 42 dBA)." },
      { label: "Surface durability", value: "100,000+ Martindale rub-cycle wool and penetrating oil-resistant concrete sealer." },
      { label: "Dimming curve", value: "Warm-dim 2700K down to 2200K synced automatically across dinner seatings." },
    ],
    outcome:
      "Achieved full bookings within the first quarter of opening, with guests consistently noting the calm, unhurried acoustics despite the open fire kitchen.",
    materials: [
      ["concrete", "84.4% 13.7%", "600%"],
      ["wool", "4.3% 79.3%", "1102%"],
      ["oak", "3.5% 19.4%", "1059%"],
    ],
    lighting: { temperature: "2200–2700K", note: "Dimmable amber pools over each cover, nothing overhead." },
    duration: "34 weeks",
    preview: "dining",
    gallery: ["dining", "diningCounter", "diningConcrete", "diningBanquette", "diningTable"],
  },
  {
    id: "tie-rod-pavilion",
    year: 2024,
    name: "Tie-Rod Pavilion",
    type: "EXHIBITION",
    area: 480,
    location: "Bangkok, TH",
    concept:
      "A temporary exhibition hall for a ceramics biennale: raw formwork walls, a continuous steel mullion grid, and exhibition plinths cut from a single oak harvest.",
    challenge:
      "The biennale needed a gallery that could handle tropical zenith sun without overheating artworks, while remaining completely demountable and reusable after six months.",
    insight:
      "Deep concrete roof apertures filter direct sun into moving architectural pools while modular oak plinths allow curators to reconfigure shows overnight.",
    metrics: [
      { value: "480 m²", label: "Exhibition floor" },
      { value: "3000K", label: "CRI 98 gallery neutral" },
      { value: "100%", label: "Reusable oak plinths" },
      { value: "18 wks", label: "Fast-track build" },
    ],
    mood: ["Deep roof skylight", "Raw formwork tie-holes", "Polished concrete floor", "Monumental ceramic plinths"],
    colorSystem: [
      { name: "Spruce-Formed Concrete", hex: "#6A6254", role: "Modular structural walls" },
      { name: "Raw White Oak", hex: "#AF8F6E", role: "Demountable vessel plinths" },
      { name: "Polished Screed", hex: "#8B8478", role: "Daylight-bouncing floor" },
      { name: "Canopy Shadow", hex: "#2E2C28", role: "Deep skylight contrast" },
    ],
    highlights: [
      {
        title: "Deep daylight oculus",
        detail:
          "Thick cast-concrete roof edges frame the tree canopy and turn tropical sunlight into a slow-moving sundial across the gallery.",
      },
      {
        title: "Single-harvest oak plinths",
        detail: "Dry-jointed timber pedestals require zero glue or nails, allowing complete disassembly and reuse for future exhibitions.",
      },
      {
        title: "Track-free gallery lighting",
        detail: "High-CRI 3000K optics sit recessed inside the steel ceiling grid so nothing visually competes with the ceramics.",
      },
    ],
    technical: [
      { label: "Colour rendering", value: "CRI 98 / R9 > 94 recessed gallery optics for true ceramic glaze fidelity." },
      { label: "Floor reflectance", value: "Honed matte screed tuned to lift shadow detail around low vessels without glare." },
      { label: "Demountable system", value: "Bolted steel grid and dry-pinned oak plinths engineered for 48-hour pack-down." },
    ],
    outcome: "Hosted over 34,000 visitors across the biennale season and was relocated intact as a permanent craft gallery in Chiang Mai.",
    materials: [
      ["concrete", "2.0% 34.6%", "568%"],
      ["oak", "50.0% 73.2%", "1286%"],
    ],
    lighting: { temperature: "3000K", note: "Track-free; light is recessed into the steel grid for gallery-grade neutrality." },
    duration: "18 weeks",
    durationScope: "build",
    preview: "pavilion",
    gallery: ["pavilion", "pavilionSkylight", "pavilionVessels", "pavilionTieHoles", "pavilionVista"],
  },
  {
    id: "founders-floor",
    year: 2023,
    name: "Founders' Floor",
    type: "WORKSPACE",
    area: 860,
    location: "Phrom Phong, Bangkok",
    concept:
      "A full-floor headquarters for a fintech founder group: eight steel-framed meeting rooms around an open oak commons, with acoustic ceilings hidden in plaster.",
    challenge:
      "A 70-person team needed both spontaneous collaboration and confidential investor calls on a single open floor without cubicles or visual noise.",
    insight:
      "Clustering glazed meeting pavilions along the core preserves perimeter daylight for shared oak worktables while creating clear acoustic zones.",
    metrics: [
      { value: "860 m²", label: "Full-floor HQ" },
      { value: "8", label: "Acoustic meeting rooms" },
      { value: "2700–4000K", label: "Circadian lighting" },
      { value: "40 wks", label: "End-to-end delivery" },
    ],
    mood: ["Shared oak commons", "Steel-framed pavilions", "Circadian daylight", "Quiet focus zones"],
    colorSystem: [
      { name: "Natural Oak", hex: "#AF8F6E", role: "Long-span shared workbenches" },
      { name: "Matte Steel", hex: "#323C49", role: "Meeting room glazing system" },
      { name: "Architectural Concrete", hex: "#6A6254", role: "Exposed structural columns" },
      { name: "Acoustic Plaster", hex: "#EDE7DC", role: "Seamless NRC 0.75 ceiling" },
    ],
    highlights: [
      {
        title: "Open oak commons",
        detail: "Custom 6 metre white oak worktables run along the sunlit perimeter with integrated under-desk cable troughs.",
      },
      {
        title: "Eight glazed focus rooms",
        detail: "Full-height blackened steel frames enclose sound-rated rooms for investor calls without blocking daylight.",
      },
      {
        title: "Circadian lighting shift",
        detail: "Work lighting stays crisp at 4000K through midday and warms smoothly to 2700K after 17:00 to reduce evening eye strain.",
      },
    ],
    technical: [
      { label: "Acoustic ceiling", value: "Seamless spray-applied acoustic plaster (NRC 0.75) across the entire 860 m² commons." },
      { label: "Circadian automation", value: "Astronomical clock DALI system shifting colour temperature smoothly with Bangkok sunset." },
      { label: "Cable management", value: "Concealed steel floor boxes aligned beneath every desk leg for zero trailing wires." },
    ],
    outcome:
      "Lifted voluntary in-office attendance across engineering and leadership teams while cutting meeting-room booking bottlenecks.",
    materials: [
      ["steel", "85.2% 8.4%", "1000%"],
      ["oak", "17.3% 74.4%", "885%"],
      ["concrete", "49.2% 1.8%", "818%"],
    ],
    lighting: { temperature: "2700K / 4000K", note: "Tunable circadian lighting; warm after 17:00 to echo twilight." },
    duration: "40 weeks",
    preview: "office",
    gallery: ["office", "officeDesks", "officeGlass", "officeCeiling", "officeFloor"],
  },
  {
    id: "soi-26-courtyard",
    year: 2022,
    name: "Soi 26 Courtyard Residence",
    type: "RESIDENTIAL",
    area: 265,
    location: "Bangkok, TH",
    concept:
      "A courtyard house where every room borders a planted void. Concrete is left unpainted inside and out; oak joinery and a lone wool daybed supply the warmth.",
    challenge:
      "A dense Bangkok soi offered little outward privacy and intense tropical heat, leaving earlier renovations sealed behind heavy curtains and constant air-conditioning.",
    insight:
      "Carving a shaded planted courtyard into the heart of the plan turns the house inward, allowing cross-ventilation and soft green views from every room.",
    metrics: [
      { value: "265 m²", label: "Courtyard residence" },
      { value: "100%", label: "Rooms facing greenery" },
      { value: "2700K", label: "Warm perimeter lamps" },
      { value: "48 wks", label: "Architecture & interiors" },
    ],
    mood: ["Sunken courtyard lounge", "Unpainted concrete", "Tropical cross-breeze", "Warm wool & oak"],
    colorSystem: [
      { name: "Raw Concrete", hex: "#6A6254", role: "Thermal mass walls & plinths" },
      { name: "White Oak", hex: "#AF8F6E", role: "Built-in cabinetry & screens" },
      { name: "Terracotta Wool", hex: "#8E4B35", role: "Sunken lounge daybed" },
      { name: "Courtyard Foliage", hex: "#4D5B45", role: "Central living void" },
    ],
    highlights: [
      {
        title: "Sunken conversation pit",
        detail:
          "Stepping down 450 mm brings eye level flush with the courtyard soil and ferns, turning the garden into an active living wall.",
      },
      {
        title: "Passive tropical cooling",
        detail: "Deep overhanging concrete eaves shade the glazing all day while operable louvers draw cool air across the planted court.",
      },
      {
        title: "Restrained evening light",
        detail: "Low wall sconces and a single reading lamp keep the courtyard glow visible at night without harsh indoor reflections.",
      },
    ],
    technical: [
      { label: "Climate response", value: "Deep 1.8 m concrete overhangs plus cross-ventilation stack through the central void." },
      { label: "Moisture protection", value: "Breathable matte silane concrete seal prevents tropical dampness without sheen." },
      { label: "Drainage & planting", value: "Sub-grade gravel retention bed with native shade-tolerant ferns and moss." },
    ],
    outcome: "Cut daytime cooling load significantly and gave the homeowners a quiet tropical sanctuary steps from Sukhumvit.",
    materials: [
      ["concrete", "13.2% 69.5%", "581%"],
      ["oak", "10.8% 39.0%", "1125%"],
      ["wool", "81.6% 72.8%", "982%"],
    ],
    lighting: { temperature: "2700K", note: "Daylight borrowed from the courtyard; wall lamps only after dark." },
    duration: "48 weeks",
    preview: "courtyard",
    gallery: ["courtyard", "courtyardLounge", "courtyardGarden", "courtyardSteps", "courtyardDining"],
  },
];

/* ------------------------------------------------------------------ */
/* Disciplines                                                         */
/* ------------------------------------------------------------------ */

export interface Discipline {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  idealFor: string;
  image: CropId;
  items: readonly string[];
}

export const disciplines: readonly Discipline[] = [
  {
    id: "spatial",
    title: "Spatial architecture",
    shortTitle: "Spatial",
    subtitle: "From raw shell to calm, proportioned volume",
    description:
      "We re-plan the bones of a space before a single piece of furniture is chosen, aligning circulation, structural partitions, sightlines and built-in millwork to how the room is actually lived in.",
    idealFor: "Workplaces, private residences & flagships",
    image: "office",
    items: [
      "Test-fit, zoning & spatial flow studies",
      "Structural partitions & blackened-steel glazing",
      "Bespoke millwork & joinery construction drawings",
      "Permit coordination & contractor tender packages",
    ],
  },
  {
    id: "lighting",
    title: "Lighting & acoustics",
    shortTitle: "Lighting",
    subtitle: "Calibrated daylight, warm dusk scenes & quiet rooms",
    description:
      "Good rooms feel effortless because glare and echo are solved early. We balance 2700K architectural lighting with natural daylight and hidden acoustic absorption so conversation stays warm and clear.",
    idealFor: "Boardrooms, dining counters & galleries",
    image: "room",
    items: [
      "2700K / blue-hour architectural lighting scenes",
      "Acoustic modelling & concealed sound absorption",
      "Hidden cabling, dimming & scene-control schedules",
      "Daylight, shadow & glare calibration",
    ],
  },
  {
    id: "furniture",
    title: "Bespoke furniture & FF&E",
    shortTitle: "Furniture",
    subtitle: "Custom timber pieces, tactile upholstery & styling",
    description:
      "Every table, credenza and banquette is scaled to the room and fabricated with workshops we trust, paired with curated seating, ceramics and botanicals ready for day-one handover.",
    idealFor: "Turnkey homes, hospitality & executive suites",
    image: "ledge",
    items: [
      "Custom white-oak tables, counters & credenzas",
      "Curated seating, rugs & Danish wool upholstery",
      "Art, ceramic & architectural object sourcing",
      "Final installation, botanical styling & handover",
    ],
  },
] as const;

export const engagementModels = [
  { label: "Full-scope turnkey", detail: "Concept through drawings, site supervision & styling" },
  { label: "Design & technical", detail: "Spatial concept, material board & tender documentation" },
  { label: "Spatial refresh", detail: "Lighting, acoustics & bespoke FF&E for existing shells" },
] as const;

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export interface ProcessStep {
  title: string;
  deliverables: readonly string[];
  timeline: string;
}

export const processSteps: readonly ProcessStep[] = [
  {
    title: "Brief & site study",
    deliverables: ["Measured survey", "Programme & adjacency brief", "Budget framework"],
    timeline: "2–3 weeks",
  },
  {
    title: "Concept & material board",
    deliverables: ["Concept narrative", "Physical material board", "Lighting mood scenes", "Cost plan"],
    timeline: "4–6 weeks",
  },
  {
    title: "Technical drawings",
    deliverables: ["Construction drawings", "Millwork & FF&E schedule", "Lighting & acoustic specification", "Tender package"],
    timeline: "6–10 weeks",
  },
  {
    title: "Site supervision & styling",
    deliverables: ["Weekly site inspections", "Contractor coordination", "Snagging & handover", "Final styling"],
    timeline: "12–40 weeks",
  },
] as const;

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  question: string;
  answer: string;
}

/** Plain text only: the same strings feed the visible list and the FAQPage JSON-LD. */
export const faq: readonly FaqItem[] = [
  {
    question: "How long does a project take?",
    answer:
      "Allow roughly 24 to 59 weeks for a full-scope project, from the first brief through handover. The four stages run 2–3 weeks of brief and site study, 4–6 weeks of concept, 6–10 weeks of technical drawings and 12–40 weeks on site. We confirm the schedule based on the scope and size of the build.",
  },
  {
    question: "What happens after I send a brief?",
    answer: brand.inquiryEndpoint
      ? `We reply within ${brand.responseSla.toLowerCase()}. We start with a short conversation about location, timeline and ambitions. If we are a good fit, the next step is a brief and site study.`
      : "In this demo, the contact form prepares a preview of your brief and lets you download it as a text file. Your details stay in your browser.",
  },
  {
    question: "How do you handle budget?",
    answer:
      "A budget framework is agreed in the brief and site study, before any design is drawn. The concept stage ends with a cost plan, and the technical stage produces a tender package so contractors price the same information.",
  },
  {
    question: "Can you take on only part of a project?",
    answer:
      "Yes. Full-scope turnkey covers concept through site supervision and styling. Design & technical covers the spatial concept, material board and tender documentation. Spatial refresh covers lighting, acoustics and bespoke furniture for an existing shell.",
  },
  {
    question: "Can we use our own architect or contractor?",
    answer:
      "Yes. Under the design & technical model we hand over drawings and a tender package that your contractor can build from, and we coordinate with your architect during design.",
  },
  {
    question: "Which kinds of space do you design?",
    answer:
      "Corporate workplaces, private residences, restaurants and bars, hotels and members' clubs, galleries and exhibitions, and retail flagships.",
  },
  {
    question: "Do you work outside Bangkok?",
    answer:
      "Case by case. Ember & Ash Dining in Singapore was designed from our Bangkok studio. Tell us the location in your brief and we will confirm how design and site supervision would work.",
  },
  {
    question: "Can I see the material library?",
    answer: `Yes, by appointment at the Bangkok studio (${brand.hours}). The archive holds more than 400 full-scale samples that we test under 2700K and daylight lamps.`,
  },
];

/* ------------------------------------------------------------------ */
/* Commission                                                          */
/* ------------------------------------------------------------------ */

export const commission = {
  eyebrow: "Contact",
  headline: "Let’s shape a space that feels timeless.",
  projectTypes: ["Workspace", "Residential", "Hospitality", "Exhibition", "Other"],
} as const;

export const sections = {
  spaces: { eyebrow: "Portfolio", heading: "Selected projects" },
  materials: { eyebrow: "MATERIALITY", heading: "The material palette" },
  disciplines: { eyebrow: "DISCIPLINES", heading: "Our services" },
  process: { eyebrow: "Process", heading: "From brief to handover" },
} as const;

/* ------------------------------------------------------------------ */
/* Studio                                                              */
/* ------------------------------------------------------------------ */

export const studio = {
  eyebrow: "Studio",
  heading: "A small studio for quiet, lasting rooms.",
  intro:
    "Atrium was founded in Bangkok in 2014 by an architect and a furniture maker who wanted interiors to age as well as the buildings around them. Today a team of designers works from our Bangkok studio, taking on a limited number of projects each year so that every room is drawn, detailed and supervised by the people who designed it.",
  stats: [
    { value: "2014", label: "Founded in Bangkok" },
    { value: "400+", label: "Material samples in our archive" },
    { value: "60+", label: "Completed interiors since 2014" },
    { value: "14", label: "Designers & makers" },
  ],
  principles: [
    {
      title: "Fewer, better materials",
      body: "Most rooms use four materials or fewer. We choose them for how they age, how they sound and how they feel underhand, then let them stay honest.",
    },
    {
      title: "Light before furniture",
      body: "We plan daylight, colour temperature and shadow first. A room that is lit well needs very little to feel finished.",
    },
    {
      title: "Drawn to the millimetre",
      body: "Every joinery piece is detailed in-house and built with workshops we have known for years, so what is drawn is what gets built.",
    },
    {
      title: "Present on site",
      body: "The designer who draws a project visits it weekly until handover. Decisions are made in the room, not over email.",
    },
  ],
  craft: [
    {
      title: "Material archive",
      location: "Bangkok studio",
      detail:
        "Over 400 full-scale stone, lime plaster, cast concrete, timber and wool samples tested under 2700K and daylight lamps before specification.",
    },
    {
      title: "Timber & steel workshops",
      location: "Gifu & Bangkok",
      detail:
        "Direct partnerships with family-run millwork and blackened-steel fabricators allow us to prototype 1:1 joints before site installation.",
    },
    {
      title: "Lighting mock-up bay",
      location: "In-house darkroom",
      detail:
        "Every pendant, cove and wall-washer is tested against the project's actual concrete or plaster sample to verify glare and shadow falloff.",
    },
  ],
  recognition: [
    { year: "2025", award: "Frame Awards Shortlist", category: "Executive Workplace", project: "Sathorn Boardroom" },
    { year: "2025", award: "Architectural Digest Asia", category: "Residential Feature", project: "Ledge House" },
    { year: "2024", award: "Wallpaper* Design Directory", category: "Hospitality Interiors", project: "Ember & Ash Dining" },
    { year: "2024", award: "ASA Architectural Design Award", category: "Exhibition & Cultural", project: "Tie-Rod Pavilion" },
  ],
  offices: [{ city: "Bangkok", address: brand.address, note: "Head studio, material library and model workshop." }],
  sectors: [
    "Corporate workplaces",
    "Private residences",
    "Restaurants & bars",
    "Hotels & members' clubs",
    "Galleries & exhibitions",
    "Retail flagships",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Legal                                                               */
/* ------------------------------------------------------------------ */

export const legal = {
  company: "Atrium Studio Co., Ltd.",
  updated: "22 December 2026",
  privacyEmail: "privacy@atrium.example",
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
