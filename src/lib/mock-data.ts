import type { Brand, Category, Product, Subcategory } from "./types";

/**
 * Mock data seeded for the IH kiosk. In production this comes from the central
 * RMS database via the UMC. Structure mirrors the docs: every product carries a
 * full 4-level address (Cluster + Face + Rack + Tray).
 *
 * Cluster IDs in the seed: CL-01 .. CL-04. Each cluster has two faces (F1, F2).
 * The default kiosk (.env CL-01 / F1) has ~10 products so Local View has content.
 */

export const categories: Category[] = [
  {
    id: "cat-surfaces",
    name: "Surfaces",
    description: "Stone, engineered, concrete and porcelain slab materials.",
    swatch:
      "linear-gradient(135deg, #efece6 0%, #d8cfbe 60%, #b8aa92 100%)",
  },
  {
    id: "cat-finishes",
    name: "Finishes",
    description: "Wall, ceiling and architectural finish systems.",
    swatch:
      "linear-gradient(135deg, #c8c4b8 0%, #a09a8c 50%, #6f6c63 100%)",
  },
  {
    id: "cat-hardware",
    name: "Hardware",
    description: "Architectural hardware, handles, fittings and ironmongery.",
    swatch:
      "linear-gradient(135deg, #d6b16b 0%, #a87a3b 50%, #6b4a1f 100%)",
  },
  {
    id: "cat-textiles",
    name: "Textiles",
    description: "Upholstery, drapery and acoustic textiles.",
    swatch:
      "linear-gradient(135deg, #e9e2d2 0%, #c8b8a0 50%, #8a7864 100%)",
  },
  {
    id: "cat-fixtures",
    name: "Fixtures",
    description: "Sanitary, lighting and embedded fixtures.",
    swatch:
      "linear-gradient(135deg, #ece6dc 0%, #c4b6a0 50%, #807060 100%)",
  },
  {
    id: "cat-architectural",
    name: "Architectural",
    description: "Façade, cladding and structural material samples.",
    swatch:
      "linear-gradient(135deg, #d8e1e8 0%, #8a96a0 60%, #3a4048 100%)",
  },
];

export const subcategories: Subcategory[] = [
  // Surfaces
  { id: "sub-marble",      categoryId: "cat-surfaces", name: "Marble",      swatch: "radial-gradient(120% 80% at 20% 10%, #f4f1ea 0%, #d6cdb8 60%, #bdb097 100%)" },
  { id: "sub-limestone",   categoryId: "cat-surfaces", name: "Limestone",   swatch: "linear-gradient(135deg, #c9c4b6, #9a8f78)" },
  { id: "sub-travertine",  categoryId: "cat-surfaces", name: "Travertine",  swatch: "linear-gradient(135deg, #c9b89a, #a78f6c)" },
  { id: "sub-sandstone",   categoryId: "cat-surfaces", name: "Sandstone",   swatch: "linear-gradient(135deg, #b9aa85, #8b7a55)" },
  { id: "sub-serpentine",  categoryId: "cat-surfaces", name: "Serpentine",  swatch: "linear-gradient(135deg, #2f4a3a, #14241c)" },

  // Finishes
  { id: "sub-microcement", categoryId: "cat-finishes", name: "Microcement",   swatch: "linear-gradient(135deg, #8a8782, #525049)" },
  { id: "sub-lime-plaster",categoryId: "cat-finishes", name: "Lime plaster",  swatch: "linear-gradient(135deg, #efece6, #ddd6cb)" },
  { id: "sub-terracotta",  categoryId: "cat-finishes", name: "Terracotta",    swatch: "linear-gradient(135deg, #c45c3b, #6e2e1a)" },
  { id: "sub-glazed-tile", categoryId: "cat-finishes", name: "Glazed tile",   swatch: "linear-gradient(135deg, #b6c2cd, #5a78a0)" },
  { id: "sub-metal-sheet", categoryId: "cat-finishes", name: "Metal sheet",   swatch: "linear-gradient(135deg, #d6b16b, #856321)" },

  // Hardware
  { id: "sub-pulls",       categoryId: "cat-hardware", name: "Pulls",         swatch: "linear-gradient(135deg, #d6b16b, #856321)" },
  { id: "sub-levers",      categoryId: "cat-hardware", name: "Levers",        swatch: "linear-gradient(135deg, #c8ccd0, #6c7278)" },
  { id: "sub-hinges",      categoryId: "cat-hardware", name: "Hinges",        swatch: "linear-gradient(135deg, #b0b4b8, #5a6066)" },

  // Textiles
  { id: "sub-linen",       categoryId: "cat-textiles", name: "Linen",         swatch: "repeating-linear-gradient(45deg, #e9e2d2 0px, #e9e2d2 2px, #d8d0bd 3px, #d8d0bd 4px)" },
  { id: "sub-velvet",      categoryId: "cat-textiles", name: "Velvet",        swatch: "radial-gradient(120% 80% at 30% 30%, #6b3c66 0%, #2d1830 100%)" },
  { id: "sub-boucle",      categoryId: "cat-textiles", name: "Bouclé",        swatch: "radial-gradient(120% 80% at 30% 30%, #4a5a3b 0%, #1e2818 100%)" },
  { id: "sub-drapery",     categoryId: "cat-textiles", name: "Drapery",       swatch: "linear-gradient(135deg, #e9e2d2, #b8a98f)" },

  // Fixtures
  { id: "sub-taps",        categoryId: "cat-fixtures", name: "Taps",          swatch: "linear-gradient(135deg, #d6b16b, #856321)" },
  { id: "sub-basins",      categoryId: "cat-fixtures", name: "Basins",        swatch: "radial-gradient(120% 80% at 30% 20%, #ece6dc 0%, #b8aa92 100%)" },
  { id: "sub-lighting",    categoryId: "cat-fixtures", name: "Lighting",      swatch: "radial-gradient(120% 80% at 30% 20%, #ece6dc 0%, #aa9f8a 100%)" },

  // Architectural
  { id: "sub-glass",       categoryId: "cat-architectural", name: "Glass",       swatch: "linear-gradient(135deg, #d8e1e8, #8e9aa6)" },
  { id: "sub-wood",        categoryId: "cat-architectural", name: "Wood",        swatch: "linear-gradient(135deg, #5a3a23, #261509)" },
  { id: "sub-basalt",      categoryId: "cat-architectural", name: "Basalt",      swatch: "linear-gradient(135deg, #2a2a2a, #0e0e0e)" },
];

export const brands: Brand[] = [
  { id: "b-atelier", name: "Atelier Vermeer", origin: "Netherlands", tagline: "Tactile minimalism" },
  { id: "b-stonebridge", name: "Stonebridge", origin: "Italy", tagline: "Quarried stone, refined" },
  { id: "b-karst", name: "Karst Studio", origin: "Portugal", tagline: "Mineral surface design" },
  { id: "b-tessera", name: "Tessera", origin: "Spain", tagline: "Composed textiles" },
  { id: "b-nordmann", name: "Nordmann Hardware", origin: "Denmark", tagline: "Quiet ironmongery" },
  { id: "b-vellum", name: "Vellum Surfaces", origin: "United Kingdom", tagline: "Layered finishes" },
  { id: "b-lithos", name: "Lithos", origin: "Greece", tagline: "Stone for the long view" },
  { id: "b-maison", name: "Maison Toile", origin: "France", tagline: "Heritage weaves" },
  { id: "b-avenir", name: "Avenir & Sons", origin: "France", tagline: "Heritage textiles" },
  { id: "b-cossato", name: "Cossato Stone", origin: "Italy", tagline: "Quarried Italian stone" },
  { id: "b-foglia", name: "Foglia Verde", origin: "Spain", tagline: "Glazed ceramic" },
  { id: "b-hamada", name: "Hamada Lighting", origin: "Japan", tagline: "Sculpted light" },
  { id: "b-ionian", name: "Ionian Studio", origin: "Greece", tagline: "Cast glass surfaces" },
  { id: "b-petra", name: "Petra Bianchi", origin: "Italy", tagline: "Marble of the Alps" },
  { id: "b-quincy", name: "Quincy Hardware", origin: "United States", tagline: "Forged ironmongery" },
  { id: "b-reverie", name: "Reverie Textile", origin: "Belgium", tagline: "Soft drapery" },
  { id: "b-sebastien", name: "Sébastien Bois", origin: "France", tagline: "European hardwoods" },
  { id: "b-thalassa", name: "Thalassa Glass", origin: "Greece", tagline: "Architectural glass" },
  { id: "b-umbra", name: "Umbra Concrete", origin: "Germany", tagline: "Microcement systems" },
  { id: "b-werkstatt", name: "Werkstatt Metals", origin: "Austria", tagline: "Patinated metalwork" },
];

const swatch = {
  marbleWhite:
    "radial-gradient(120% 80% at 20% 10%, #f4f1ea 0%, #e8e2d4 35%, #d6cdb8 70%, #bdb097 100%)",
  marbleGreen:
    "radial-gradient(120% 80% at 30% 20%, #2f4a3a 0%, #1e3127 40%, #14241c 80%, #0d1a14 100%)",
  travertine:
    "linear-gradient(135deg, #c9b89a 0%, #b9a585 40%, #a78f6c 100%)",
  basalt:
    "linear-gradient(160deg, #2a2a2a 0%, #1a1a1a 60%, #0e0e0e 100%)",
  porcelain:
    "linear-gradient(160deg, #efece6 0%, #ddd6cb 100%)",
  concrete:
    "linear-gradient(180deg, #8a8782 0%, #6f6c66 60%, #525049 100%)",
  brass:
    "linear-gradient(140deg, #d6b16b 0%, #b8924b 40%, #856321 100%)",
  bronze:
    "linear-gradient(140deg, #b58660 0%, #8b5e3f 50%, #5a3a25 100%)",
  steel:
    "linear-gradient(140deg, #c8ccd0 0%, #9aa0a5 50%, #6c7278 100%)",
  blackOak:
    "linear-gradient(160deg, #2c241d 0%, #1d1814 60%, #100c09 100%)",
  walnut:
    "linear-gradient(160deg, #5a3a23 0%, #3d2614 60%, #261509 100%)",
  linenIvory:
    "repeating-linear-gradient(45deg, #e9e2d2 0px, #e9e2d2 2px, #d8d0bd 3px, #d8d0bd 4px)",
  linenSlate:
    "repeating-linear-gradient(45deg, #3a4048 0px, #3a4048 2px, #2c333b 3px, #2c333b 4px)",
  velvetPlum:
    "radial-gradient(120% 80% at 30% 30%, #6b3c66 0%, #4a2848 50%, #2d1830 100%)",
  velvetMoss:
    "radial-gradient(120% 80% at 30% 30%, #4a5a3b 0%, #324028 50%, #1e2818 100%)",
  terracotta:
    "linear-gradient(160deg, #c45c3b 0%, #9c4429 60%, #6e2e1a 100%)",
  glassFrost:
    "linear-gradient(160deg, #d8e1e8 0%, #b6c2cd 60%, #8e9aa6 100%)",
  ceramicSlip:
    "radial-gradient(120% 80% at 30% 20%, #ece6dc 0%, #d8cfbe 50%, #b8aa92 100%)",
} as const;

export const products: Product[] = [
  // ---- Cluster CL-01 / Face F1 (the default kiosk face) -----------------
  {
    id: "p-001",
    sku: "STB-CAL-128",
    name: "Calacatta Oro Slab",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "Quarried in the Apuan Alps, Calacatta Oro is defined by warm gold veining over a pure cream field. Sized for monolithic kitchen islands and vertical feature walls.",
    attributes: [
      { label: "Material", value: "Natural marble" },
      { label: "Finish", value: "Polished" },
      { label: "Thickness", value: "20 mm" },
      { label: "Slab size", value: "3200 × 1600 mm" },
      { label: "Origin", value: "Carrara, Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T01" },
    tags: ["marble", "feature", "kitchen"],
  },
  {
    id: "p-002",
    sku: "KST-VRD-044",
    name: "Verde Karst",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-serpentine",
    swatch: swatch.marbleGreen,
    description:
      "Deep mineral-green serpentine with subtle white traces. A dense, cool stone with a sculptural presence.",
    attributes: [
      { label: "Material", value: "Serpentine marble" },
      { label: "Finish", value: "Honed" },
      { label: "Thickness", value: "20 mm" },
      { label: "Origin", value: "Évora, Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T02" },
    tags: ["marble", "dark", "feature"],
  },
  {
    id: "p-003",
    sku: "LTH-TRV-211",
    name: "Travertino Romano",
    brandId: "b-lithos",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-travertine",
    swatch: swatch.travertine,
    description:
      "Open-pore travertine cross-cut to reveal banded sediment lines. Suited to interior cladding and warm spa interiors.",
    attributes: [
      { label: "Material", value: "Travertine" },
      { label: "Finish", value: "Filled and honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Tivoli, Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T03" },
    tags: ["stone", "warm", "wall"],
  },
  {
    id: "p-004",
    sku: "VLM-CNC-019",
    name: "Béton Lissé",
    brandId: "b-vellum",
    categoryId: "cat-finishes",
    subcategoryId: "sub-microcement",
    swatch: swatch.concrete,
    description:
      "A hand-trowelled microcement system that delivers a continuous, seamless concrete finish on walls, floors and furniture.",
    attributes: [
      { label: "System", value: "3-layer microcement" },
      { label: "Application", value: "Wall & floor" },
      { label: "Thickness", value: "3 mm" },
      { label: "Sheen", value: "Matte" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T01" },
    tags: ["concrete", "seamless", "wall"],
  },
  {
    id: "p-005",
    sku: "NRD-LVR-067",
    name: "Levér Pull",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A solid brass cabinet pull, machined and lightly tumbled. Sized for joinery and tall larders.",
    attributes: [
      { label: "Material", value: "Solid brass" },
      { label: "Finish", value: "Brushed natural" },
      { label: "CTC", value: "192 mm" },
      { label: "Origin", value: "Copenhagen, Denmark" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T02" },
    tags: ["brass", "joinery", "pull"],
  },
  {
    id: "p-006",
    sku: "ATL-LIN-302",
    name: "Toile Ivoire",
    brandId: "b-atelier",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A heavy-weight Belgian linen, woven for upholstery and full-drop drapery. Naturally rumpled, never starched.",
    attributes: [
      { label: "Composition", value: "100% Belgian linen" },
      { label: "Weight", value: "420 g/m²" },
      { label: "Width", value: "1600 mm" },
      { label: "Martindale", value: "32,000" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T03" },
    tags: ["linen", "upholstery", "natural"],
  },
  {
    id: "p-007",
    sku: "TSR-VLV-088",
    name: "Velluto Plum",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.velvetPlum,
    description:
      "A cotton-blend velvet with a dense, light-absorbing pile. Plum shifts to aubergine under raking light.",
    attributes: [
      { label: "Composition", value: "62% cotton / 38% viscose" },
      { label: "Pile height", value: "2.4 mm" },
      { label: "Martindale", value: "45,000" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T01" },
    tags: ["velvet", "rich", "upholstery"],
  },
  {
    id: "p-008",
    sku: "VLM-PRC-410",
    name: "Porcellana Alba",
    brandId: "b-vellum",
    categoryId: "cat-finishes",
    subcategoryId: "sub-lime-plaster",
    swatch: swatch.porcelain,
    description:
      "An eggshell lime-based wall finish with a soft chalky character. Applied in two passes for a depth of tone.",
    attributes: [
      { label: "Binder", value: "Lime" },
      { label: "Sheen", value: "Eggshell" },
      { label: "Coverage", value: "8 m²/litre" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T02" },
    tags: ["lime", "wall", "matte"],
  },
  {
    id: "p-009",
    sku: "NRD-HND-122",
    name: "Skoda Lever Set",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-levers",
    swatch: swatch.steel,
    description:
      "Stainless steel door lever on a recessed rose. Engineered for institutional use, refined for residential interiors.",
    attributes: [
      { label: "Material", value: "316 stainless steel" },
      { label: "Finish", value: "Brushed satin" },
      { label: "Cycles", value: "200,000 tested" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T03" },
    tags: ["steel", "door", "lever"],
  },
  {
    id: "p-010",
    sku: "LTH-BSL-077",
    name: "Basalto Nero",
    brandId: "b-lithos",
    categoryId: "cat-architectural",
    subcategoryId: "sub-basalt",
    swatch: swatch.basalt,
    description:
      "Volcanic basalt cut into a fine-format façade tile. A dense, near-black material with subtle phenocryst flecks.",
    attributes: [
      { label: "Material", value: "Basalt" },
      { label: "Finish", value: "Flamed" },
      { label: "Format", value: "300 × 600 mm" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T01" },
    tags: ["basalt", "dark", "façade"],
  },

  // ---- Cluster CL-01 / Face F2 ------------------------------------------
  {
    id: "p-011",
    sku: "ATL-OAK-501",
    name: "Smoked Oak Board",
    brandId: "b-atelier",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.blackOak,
    description:
      "European oak planks fumed in ammonia chambers to a deep tannin black. Tongue-and-groove engineered board.",
    attributes: [
      { label: "Species", value: "European oak" },
      { label: "Width", value: "240 mm" },
      { label: "Finish", value: "Hardwax oil" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R1", trayId: "T01" },
    tags: ["oak", "floor", "dark"],
  },
  {
    id: "p-012",
    sku: "STB-WLN-218",
    name: "Walnut Parquet",
    brandId: "b-stonebridge",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.walnut,
    description:
      "American black walnut blocks laid in a chevron parquet. Hand-finished and pre-oiled.",
    attributes: [
      { label: "Species", value: "American walnut" },
      { label: "Pattern", value: "Chevron" },
      { label: "Block size", value: "120 × 600 mm" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R1", trayId: "T02" },
    tags: ["walnut", "floor", "parquet"],
  },
  {
    id: "p-013",
    sku: "TSR-WOL-099",
    name: "Bouclé Moss",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-boucle",
    swatch: swatch.velvetMoss,
    description:
      "A heavy-weight wool bouclé in a deep moss. Looped pile suited to lounge upholstery.",
    attributes: [
      { label: "Composition", value: "100% new wool" },
      { label: "Weight", value: "780 g/m²" },
      { label: "Martindale", value: "60,000" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R1", trayId: "T03" },
    tags: ["bouclé", "wool", "green"],
  },
  {
    id: "p-014",
    sku: "MSN-TOI-040",
    name: "Toile Slate",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenSlate,
    description:
      "French linen in dusk slate. Loomed at the Maison Toile mill in Bretagne, with a soft brushed face.",
    attributes: [
      { label: "Composition", value: "100% French linen" },
      { label: "Weight", value: "380 g/m²" },
      { label: "Width", value: "1500 mm" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R2", trayId: "T01" },
    tags: ["linen", "drapery", "slate"],
  },
  {
    id: "p-015",
    sku: "NRD-BRN-301",
    name: "Bronze Edge Pull",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.bronze,
    description:
      "A continuous edge-mounted pull cast in solid bronze. Develops a deepening patina over time.",
    attributes: [
      { label: "Material", value: "Solid bronze" },
      { label: "Finish", value: "Natural patina" },
      { label: "Length", value: "1200 mm" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R2", trayId: "T02" },
    tags: ["bronze", "pull", "joinery"],
  },
  {
    id: "p-016",
    sku: "VLM-CER-512",
    name: "Slip Ceramic",
    brandId: "b-vellum",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-basins",
    swatch: swatch.ceramicSlip,
    description:
      "A hand-slipped ceramic basin produced in small batches. Each piece carries the maker's mark.",
    attributes: [
      { label: "Material", value: "Stoneware ceramic" },
      { label: "Finish", value: "Slip-glazed" },
      { label: "Diameter", value: "420 mm" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F2", rackId: "R2", trayId: "T03" },
    tags: ["ceramic", "basin", "bath"],
  },

  // ---- Cluster CL-02 ----------------------------------------------------
  {
    id: "p-017",
    sku: "KST-PRC-330",
    name: "Pietra Grigia",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-limestone",
    swatch: swatch.concrete,
    description:
      "A dense Portuguese limestone with cool grey body and minimal fossil pattern.",
    attributes: [
      { label: "Material", value: "Limestone" },
      { label: "Finish", value: "Brushed" },
      { label: "Origin", value: "Coimbra, Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F1", rackId: "R1", trayId: "T01" },
    tags: ["limestone", "neutral"],
  },
  {
    id: "p-018",
    sku: "LTH-PRC-405",
    name: "Thassos White",
    brandId: "b-lithos",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "Pure white Thassos marble — one of the densest and brightest white stones on earth.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Polished" },
      { label: "Origin", value: "Thassos, Greece" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F1", rackId: "R1", trayId: "T02" },
    tags: ["marble", "white", "feature"],
  },
  {
    id: "p-019",
    sku: "TSR-VLV-130",
    name: "Velluto Notte",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.basalt,
    description:
      "A near-black cotton velvet with a deep pile. Reads green under tungsten, blue under daylight.",
    attributes: [
      { label: "Composition", value: "100% cotton" },
      { label: "Pile height", value: "2.8 mm" },
      { label: "Martindale", value: "40,000" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F1", rackId: "R2", trayId: "T01" },
    tags: ["velvet", "black", "drama"],
  },
  {
    id: "p-020",
    sku: "MSN-WOV-091",
    name: "Coussin Tweed",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenSlate,
    description:
      "A two-tone wool tweed loomed in the south of France. Speckled charcoal and warm taupe.",
    attributes: [
      { label: "Composition", value: "80% wool / 20% linen" },
      { label: "Weight", value: "650 g/m²" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F1", rackId: "R2", trayId: "T02" },
    tags: ["wool", "tweed", "upholstery"],
  },
  {
    id: "p-021",
    sku: "VLM-LME-220",
    name: "Terracotta Cotto",
    brandId: "b-vellum",
    categoryId: "cat-finishes",
    subcategoryId: "sub-terracotta",
    swatch: swatch.terracotta,
    description:
      "Reclaimed Spanish terracotta tile, mellowed by a century of sun. Each tile a slightly different cast.",
    attributes: [
      { label: "Material", value: "Reclaimed terracotta" },
      { label: "Format", value: "150 × 300 mm" },
      { label: "Origin", value: "Andalusia, Spain" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F2", rackId: "R1", trayId: "T01" },
    tags: ["terracotta", "warm", "floor"],
  },
  {
    id: "p-022",
    sku: "NRD-HND-310",
    name: "Bronze Lever",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-levers",
    swatch: swatch.bronze,
    description:
      "A cast bronze lever on a slim cylindrical rose. Designed to read as a small sculpture in the hand.",
    attributes: [
      { label: "Material", value: "Solid bronze" },
      { label: "Finish", value: "Antique" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F2", rackId: "R1", trayId: "T02" },
    tags: ["bronze", "door", "lever"],
  },
  {
    id: "p-023",
    sku: "ATL-GLS-560",
    name: "Frosted Cast Glass",
    brandId: "b-atelier",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A 19 mm cast glass panel with an undulating reverse face. Used for partition and screening.",
    attributes: [
      { label: "Material", value: "Cast glass" },
      { label: "Thickness", value: "19 mm" },
      { label: "Edge", value: "Polished" },
    ],
    media: [],
    location: { clusterId: "CL-02", faceId: "F2", rackId: "R2", trayId: "T01" },
    tags: ["glass", "partition"],
  },

  // ---- Cluster CL-03 ----------------------------------------------------
  {
    id: "p-024",
    sku: "STB-PRC-712",
    name: "Pietra Serena",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-sandstone",
    swatch: swatch.concrete,
    description:
      "A fine Tuscan sandstone with cool grey-blue body. Quarried since the Renaissance.",
    attributes: [
      { label: "Material", value: "Sandstone" },
      { label: "Finish", value: "Bush-hammered" },
    ],
    media: [],
    location: { clusterId: "CL-03", faceId: "F1", rackId: "R1", trayId: "T01" },
    tags: ["sandstone", "grey"],
  },
  {
    id: "p-025",
    sku: "VLM-MTL-820",
    name: "Patinated Brass Sheet",
    brandId: "b-vellum",
    categoryId: "cat-finishes",
    subcategoryId: "sub-metal-sheet",
    swatch: swatch.brass,
    description:
      "Sheet brass passed through an oxidation bath to produce a controlled blue-green patina.",
    attributes: [
      { label: "Material", value: "Brass" },
      { label: "Finish", value: "Patinated" },
      { label: "Sheet", value: "1000 × 2000 mm" },
    ],
    media: [],
    location: { clusterId: "CL-03", faceId: "F1", rackId: "R1", trayId: "T02" },
    tags: ["brass", "metal", "wall"],
  },
  {
    id: "p-026",
    sku: "KST-PRC-441",
    name: "Azulejo Bleu",
    brandId: "b-karst",
    categoryId: "cat-finishes",
    subcategoryId: "sub-glazed-tile",
    swatch: swatch.glassFrost,
    description:
      "Hand-painted Portuguese tile in the traditional cobalt-on-white palette. Glazed terracotta body.",
    attributes: [
      { label: "Material", value: "Glazed terracotta" },
      { label: "Format", value: "150 × 150 mm" },
      { label: "Origin", value: "Aveiro, Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-03", faceId: "F2", rackId: "R1", trayId: "T01" },
    tags: ["tile", "blue", "azulejo"],
  },
  {
    id: "p-027",
    sku: "ATL-CER-650",
    name: "Ceramic Sconce",
    brandId: "b-atelier",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-lighting",
    swatch: swatch.ceramicSlip,
    description:
      "A wall-mounted ceramic sconce, slip-cast and hand-glazed. Internal LED.",
    attributes: [
      { label: "Material", value: "Ceramic" },
      { label: "Lamp", value: "Integrated LED" },
      { label: "Output", value: "320 lm" },
    ],
    media: [],
    location: { clusterId: "CL-03", faceId: "F2", rackId: "R2", trayId: "T01" },
    tags: ["lighting", "ceramic", "wall"],
  },
  {
    id: "p-028",
    sku: "LTH-MRB-902",
    name: "Rosa Portogallo",
    brandId: "b-lithos",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-limestone",
    swatch: swatch.terracotta,
    description:
      "A warm pink-rose limestone with fossilised inclusions. Quarried near Estremoz.",
    attributes: [
      { label: "Material", value: "Limestone" },
      { label: "Finish", value: "Honed" },
    ],
    media: [],
    location: { clusterId: "CL-03", faceId: "F2", rackId: "R2", trayId: "T02" },
    tags: ["limestone", "pink", "warm"],
  },

  // ---- Cluster CL-04 ----------------------------------------------------
  {
    id: "p-029",
    sku: "NRD-HNG-450",
    name: "Concealed Hinge",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A heavy-duty concealed hinge for full-height doors up to 60 kg. Soft-close as standard.",
    attributes: [
      { label: "Material", value: "Steel" },
      { label: "Capacity", value: "60 kg" },
      { label: "Movement", value: "180°" },
    ],
    media: [],
    location: { clusterId: "CL-04", faceId: "F1", rackId: "R1", trayId: "T01" },
    tags: ["hinge", "door"],
  },
  {
    id: "p-030",
    sku: "VLM-FCT-560",
    name: "Brushed Brass Tap",
    brandId: "b-vellum",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-taps",
    swatch: swatch.brass,
    description:
      "A wall-mounted brass tap with ceramic disc cartridge. Available in three finishes.",
    attributes: [
      { label: "Material", value: "Solid brass" },
      { label: "Cartridge", value: "Ceramic disc" },
      { label: "Flow", value: "6 l/min" },
    ],
    media: [],
    location: { clusterId: "CL-04", faceId: "F1", rackId: "R1", trayId: "T02" },
    tags: ["brass", "tap", "bath"],
  },
  {
    id: "p-031",
    sku: "STB-PRC-980",
    name: "Cipollino Verde",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleGreen,
    description:
      "A ribboned green Italian marble with white veining. A statement stone for vertical surfaces.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Polished" },
    ],
    media: [],
    location: { clusterId: "CL-04", faceId: "F2", rackId: "R1", trayId: "T01" },
    tags: ["marble", "green", "veined"],
  },
  {
    id: "p-032",
    sku: "MSN-DRP-621",
    name: "Drapé Naturel",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-drapery",
    swatch: swatch.linenIvory,
    description:
      "A long-drop linen drapery in natural undyed flax. Loomed wide for seamless 4 m walls.",
    attributes: [
      { label: "Composition", value: "100% French linen" },
      { label: "Width", value: "3200 mm" },
    ],
    media: [],
    location: { clusterId: "CL-04", faceId: "F2", rackId: "R1", trayId: "T02" },
    tags: ["linen", "drapery", "natural"],
  },

  // ---- Generated for filling listings (Block D / F1) -----------------
  {
    id: "p-033",
    sku: "ATE-LIN-859",
    name: "Lin Natural",
    brandId: "b-atelier",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A natural linen sample from Atelier. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Natural" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T04" },
    tags: ["linen"],
  },
  {
    id: "p-034",
    sku: "ATE-TOI-532",
    name: "Toile Champagne",
    brandId: "b-atelier",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A natural linen sample from Atelier. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Natural" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T05" },
    tags: ["linen"],
  },
  {
    id: "p-035",
    sku: "ATE-TOI-303",
    name: "Toile Champagne",
    brandId: "b-atelier",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A brushed linen sample from Atelier. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T04" },
    tags: ["linen"],
  },
  {
    id: "p-036",
    sku: "ATE-STU-928",
    name: "Stucco Veneziano",
    brandId: "b-atelier",
    categoryId: "cat-finishes",
    subcategoryId: "sub-lime-plaster",
    swatch: swatch.porcelain,
    description:
      "A eggshell lime plaster sample from Atelier. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lime-Plaster" },
      { label: "Finish", value: "Eggshell" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T04" },
    tags: ["lime-plaster"],
  },
  {
    id: "p-037",
    sku: "ATE-WAL-320",
    name: "Walnut Chevron",
    brandId: "b-atelier",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.blackOak,
    description:
      "A stained wood sample from Atelier. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Wood" },
      { label: "Finish", value: "Stained" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T05" },
    tags: ["wood"],
  },
  {
    id: "p-038",
    sku: "STO-STA-967",
    name: "Statuario Velato",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Stonebridge. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T06" },
    tags: ["marble"],
  },
  {
    id: "p-039",
    sku: "STO-PIE-180",
    name: "Pietra Argento",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A brushed marble sample from Stonebridge. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T04" },
    tags: ["marble"],
  },
  {
    id: "p-040",
    sku: "STO-BIA-777",
    name: "Bianco Lume",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Stonebridge. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T07" },
    tags: ["marble"],
  },
  {
    id: "p-041",
    sku: "STO-PIE-384",
    name: "Pietra Argento",
    brandId: "b-stonebridge",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Stonebridge. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T05" },
    tags: ["marble"],
  },
  {
    id: "p-042",
    sku: "KAR-AUR-818",
    name: "Aurelia Cream",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-limestone",
    swatch: swatch.porcelain,
    description:
      "A bush-hammered limestone sample from Karst. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Limestone" },
      { label: "Finish", value: "Bush-hammered" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T06" },
    tags: ["limestone"],
  },
  {
    id: "p-043",
    sku: "KAR-CAL-573",
    name: "Calcaire Doré",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-limestone",
    swatch: swatch.porcelain,
    description:
      "A bush-hammered limestone sample from Karst. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Limestone" },
      { label: "Finish", value: "Bush-hammered" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T08" },
    tags: ["limestone"],
  },
  {
    id: "p-044",
    sku: "KAR-CAL-941",
    name: "Calacatta Luna",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Karst. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T09" },
    tags: ["marble"],
  },
  {
    id: "p-045",
    sku: "KAR-CAL-680",
    name: "Calacatta Luna",
    brandId: "b-karst",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Karst. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T07" },
    tags: ["marble"],
  },
  {
    id: "p-046",
    sku: "TES-VOI-371",
    name: "Voile Blanc",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-drapery",
    swatch: swatch.linenIvory,
    description:
      "A sheer drapery sample from Tessera. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Drapery" },
      { label: "Finish", value: "Sheer" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T10" },
    tags: ["drapery"],
  },
  {
    id: "p-047",
    sku: "TES-TOI-324",
    name: "Toile Pleat",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-drapery",
    swatch: swatch.linenIvory,
    description:
      "A full-drop drapery sample from Tessera. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Drapery" },
      { label: "Finish", value: "Full-drop" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T08" },
    tags: ["drapery"],
  },
  {
    id: "p-048",
    sku: "TES-VEL-256",
    name: "Velluto Notte",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.velvetPlum,
    description:
      "A embossed velvet sample from Tessera. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Velvet" },
      { label: "Finish", value: "Embossed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T05" },
    tags: ["velvet"],
  },
  {
    id: "p-049",
    sku: "TES-DRA-710",
    name: "Drapé Smoke",
    brandId: "b-tessera",
    categoryId: "cat-textiles",
    subcategoryId: "sub-drapery",
    swatch: swatch.linenIvory,
    description:
      "A sheer drapery sample from Tessera. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Drapery" },
      { label: "Finish", value: "Sheer" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T09" },
    tags: ["drapery"],
  },
  {
    id: "p-050",
    sku: "NOR-CAB-887",
    name: "Cabinet Bar",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A brushed pulls sample from Nordmann. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Pulls" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T06" },
    tags: ["pulls"],
  },
  {
    id: "p-051",
    sku: "NOR-CYL-103",
    name: "Cylinder Lever",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-levers",
    swatch: swatch.steel,
    description:
      "A antique levers sample from Nordmann. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Levers" },
      { label: "Finish", value: "Antique" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T10" },
    tags: ["levers"],
  },
  {
    id: "p-052",
    sku: "NOR-CAB-961",
    name: "Cabinet Bar",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A polished pulls sample from Nordmann. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Pulls" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T07" },
    tags: ["pulls"],
  },
  {
    id: "p-053",
    sku: "NOR-PIV-652",
    name: "Pivot Floor",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A concealed hinges sample from Nordmann. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Hinges" },
      { label: "Finish", value: "Concealed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T11" },
    tags: ["hinges"],
  },
  {
    id: "p-054",
    sku: "NOR-EDG-471",
    name: "Edge Pull Solid",
    brandId: "b-nordmann",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A antique pulls sample from Nordmann. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Pulls" },
      { label: "Finish", value: "Antique" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T12" },
    tags: ["pulls"],
  },
  {
    id: "p-055",
    sku: "VEL-WAL-187",
    name: "Wall Spout",
    brandId: "b-vellum",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-taps",
    swatch: swatch.brass,
    description:
      "A wall-mount taps sample from Vellum. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Taps" },
      { label: "Finish", value: "Wall-mount" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T08" },
    tags: ["taps"],
  },
  {
    id: "p-056",
    sku: "VEL-CON-269",
    name: "Console Marble",
    brandId: "b-vellum",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-basins",
    swatch: swatch.ceramicSlip,
    description:
      "A matte glaze basins sample from Vellum. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Basins" },
      { label: "Finish", value: "Matte glaze" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T11" },
    tags: ["basins"],
  },
  {
    id: "p-057",
    sku: "VEL-TEG-787",
    name: "Tegola Antica",
    brandId: "b-vellum",
    categoryId: "cat-finishes",
    subcategoryId: "sub-terracotta",
    swatch: swatch.terracotta,
    description:
      "A unglazed terracotta sample from Vellum. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Terracotta" },
      { label: "Finish", value: "Unglazed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T09" },
    tags: ["terracotta"],
  },
  {
    id: "p-058",
    sku: "LIT-BAS-446",
    name: "Basalto Nero",
    brandId: "b-lithos",
    categoryId: "cat-architectural",
    subcategoryId: "sub-basalt",
    swatch: swatch.basalt,
    description:
      "A flamed basalt sample from Lithos. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Basalt" },
      { label: "Finish", value: "Flamed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T12" },
    tags: ["basalt"],
  },
  {
    id: "p-059",
    sku: "LIT-MAR-746",
    name: "Marmo Aurora",
    brandId: "b-lithos",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A polished marble sample from Lithos. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T13" },
    tags: ["marble"],
  },
  {
    id: "p-060",
    sku: "LIT-ONI-343",
    name: "Onice Pearl",
    brandId: "b-lithos",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Lithos. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T14" },
    tags: ["marble"],
  },
  {
    id: "p-061",
    sku: "MAI-VEL-348",
    name: "Velvet Indigo",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.velvetPlum,
    description:
      "A plain velvet sample from Maison. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Velvet" },
      { label: "Finish", value: "Plain" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T10" },
    tags: ["velvet"],
  },
  {
    id: "p-062",
    sku: "MAI-TOI-462",
    name: "Toile Slate",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A stonewashed linen sample from Maison. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Stonewashed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T06" },
    tags: ["linen"],
  },
  {
    id: "p-063",
    sku: "MAI-TOI-845",
    name: "Toile Slate",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A natural linen sample from Maison. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Natural" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T15" },
    tags: ["linen"],
  },
  {
    id: "p-064",
    sku: "MAI-TOI-559",
    name: "Toile Champagne",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A natural linen sample from Maison. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Natural" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T16" },
    tags: ["linen"],
  },
  {
    id: "p-065",
    sku: "MAI-LIN-553",
    name: "Lin Natural",
    brandId: "b-maison",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A brushed linen sample from Maison. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T11" },
    tags: ["linen"],
  },
  {
    id: "p-066",
    sku: "AVE-LIN-871",
    name: "Lin Natural",
    brandId: "b-avenir",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A natural linen sample from Avenir. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Natural" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T13" },
    tags: ["linen"],
  },
  {
    id: "p-067",
    sku: "AVE-BOU-985",
    name: "Bouclé Cloud",
    brandId: "b-avenir",
    categoryId: "cat-textiles",
    subcategoryId: "sub-boucle",
    swatch: swatch.velvetMoss,
    description:
      "A loop boucle sample from Avenir. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Boucle" },
      { label: "Finish", value: "Loop" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T07" },
    tags: ["boucle"],
  },
  {
    id: "p-068",
    sku: "AVE-TOI-371",
    name: "Toile Slate",
    brandId: "b-avenir",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A stonewashed linen sample from Avenir. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Stonewashed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T14" },
    tags: ["linen"],
  },
  {
    id: "p-069",
    sku: "AVE-BOU-294",
    name: "Bouclé Cloud",
    brandId: "b-avenir",
    categoryId: "cat-textiles",
    subcategoryId: "sub-boucle",
    swatch: swatch.velvetMoss,
    description:
      "A loop boucle sample from Avenir. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Boucle" },
      { label: "Finish", value: "Loop" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T17" },
    tags: ["boucle"],
  },
  {
    id: "p-070",
    sku: "AVE-LIN-698",
    name: "Lin Natural",
    brandId: "b-avenir",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A brushed linen sample from Avenir. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T08" },
    tags: ["linen"],
  },
  {
    id: "p-071",
    sku: "COS-CAL-170",
    name: "Calacatta Luna",
    brandId: "b-cossato",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A brushed marble sample from Cossato. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T09" },
    tags: ["marble"],
  },
  {
    id: "p-072",
    sku: "COS-ONI-352",
    name: "Onice Pearl",
    brandId: "b-cossato",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A polished marble sample from Cossato. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T10" },
    tags: ["marble"],
  },
  {
    id: "p-073",
    sku: "COS-AUR-309",
    name: "Aurelia Cream",
    brandId: "b-cossato",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-limestone",
    swatch: swatch.porcelain,
    description:
      "A brushed limestone sample from Cossato. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Limestone" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T12" },
    tags: ["limestone"],
  },
  {
    id: "p-074",
    sku: "COS-PIE-787",
    name: "Pierre Bleue",
    brandId: "b-cossato",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-sandstone",
    swatch: swatch.concrete,
    description:
      "A honed sandstone sample from Cossato. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Sandstone" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T13" },
    tags: ["sandstone"],
  },
  {
    id: "p-075",
    sku: "COS-PIE-736",
    name: "Pietra Argento",
    brandId: "b-cossato",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A polished marble sample from Cossato. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T15" },
    tags: ["marble"],
  },
  {
    id: "p-076",
    sku: "FOG-TER-457",
    name: "Terracotta Aurelia",
    brandId: "b-foglia",
    categoryId: "cat-finishes",
    subcategoryId: "sub-terracotta",
    swatch: swatch.terracotta,
    description:
      "A glazed terracotta sample from Foglia. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Terracotta" },
      { label: "Finish", value: "Glazed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T16" },
    tags: ["terracotta"],
  },
  {
    id: "p-077",
    sku: "FOG-CRA-953",
    name: "Crackle Avorio",
    brandId: "b-foglia",
    categoryId: "cat-finishes",
    subcategoryId: "sub-glazed-tile",
    swatch: swatch.glassFrost,
    description:
      "A crackle glazed tile sample from Foglia. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glazed-Tile" },
      { label: "Finish", value: "Crackle" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T11" },
    tags: ["glazed-tile"],
  },
  {
    id: "p-078",
    sku: "FOG-BOW-999",
    name: "Bowl Ceramic",
    brandId: "b-foglia",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-basins",
    swatch: swatch.ceramicSlip,
    description:
      "A slip-glazed basins sample from Foglia. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Basins" },
      { label: "Finish", value: "Slip-glazed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T18" },
    tags: ["basins"],
  },
  {
    id: "p-079",
    sku: "FOG-COT-719",
    name: "Cotto Reclaimed",
    brandId: "b-foglia",
    categoryId: "cat-finishes",
    subcategoryId: "sub-terracotta",
    swatch: swatch.terracotta,
    description:
      "A unglazed terracotta sample from Foglia. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Terracotta" },
      { label: "Finish", value: "Unglazed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T19" },
    tags: ["terracotta"],
  },
  {
    id: "p-080",
    sku: "FOG-VES-357",
    name: "Vessel Stone",
    brandId: "b-foglia",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-basins",
    swatch: swatch.ceramicSlip,
    description:
      "A slip-glazed basins sample from Foglia. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Basins" },
      { label: "Finish", value: "Slip-glazed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T17" },
    tags: ["basins"],
  },
  {
    id: "p-081",
    sku: "HAM-SCO-441",
    name: "Sconce Sphere",
    brandId: "b-hamada",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-lighting",
    swatch: swatch.ceramicSlip,
    description:
      "A halogen lighting sample from Hamada. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lighting" },
      { label: "Finish", value: "Halogen" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T14" },
    tags: ["lighting"],
  },
  {
    id: "p-082",
    sku: "HAM-CON-109",
    name: "Console Marble",
    brandId: "b-hamada",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-basins",
    swatch: swatch.ceramicSlip,
    description:
      "A slip-glazed basins sample from Hamada. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Basins" },
      { label: "Finish", value: "Slip-glazed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T20" },
    tags: ["basins"],
  },
  {
    id: "p-083",
    sku: "HAM-LIN-230",
    name: "Linear Pendant",
    brandId: "b-hamada",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-lighting",
    swatch: swatch.ceramicSlip,
    description:
      "A halogen lighting sample from Hamada. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lighting" },
      { label: "Finish", value: "Halogen" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T21" },
    tags: ["lighting"],
  },
  {
    id: "p-084",
    sku: "HAM-PEN-782",
    name: "Pendant Drum",
    brandId: "b-hamada",
    categoryId: "cat-fixtures",
    subcategoryId: "sub-lighting",
    swatch: swatch.ceramicSlip,
    description:
      "A halogen lighting sample from Hamada. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lighting" },
      { label: "Finish", value: "Halogen" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T22" },
    tags: ["lighting"],
  },
  {
    id: "p-085",
    sku: "ION-REE-125",
    name: "Reeded Glass",
    brandId: "b-ionian",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Ionian. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T23" },
    tags: ["glass"],
  },
  {
    id: "p-086",
    sku: "ION-AZU-906",
    name: "Azulejo Verde",
    brandId: "b-ionian",
    categoryId: "cat-finishes",
    subcategoryId: "sub-glazed-tile",
    swatch: swatch.glassFrost,
    description:
      "A crackle glazed tile sample from Ionian. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glazed-Tile" },
      { label: "Finish", value: "Crackle" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T15" },
    tags: ["glazed-tile"],
  },
  {
    id: "p-087",
    sku: "ION-FLU-936",
    name: "Fluted Glass",
    brandId: "b-ionian",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Ionian. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T18" },
    tags: ["glass"],
  },
  {
    id: "p-088",
    sku: "PET-MAR-297",
    name: "Marmo Aurora",
    brandId: "b-petra",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-marble",
    swatch: swatch.marbleWhite,
    description:
      "A honed marble sample from Petra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Marble" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T12" },
    tags: ["marble"],
  },
  {
    id: "p-089",
    sku: "PET-VER-795",
    name: "Verde Karst Deep",
    brandId: "b-petra",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-serpentine",
    swatch: swatch.marbleGreen,
    description:
      "A honed serpentine sample from Petra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Serpentine" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T19" },
    tags: ["serpentine"],
  },
  {
    id: "p-090",
    sku: "PET-VER-694",
    name: "Verde Antico",
    brandId: "b-petra",
    categoryId: "cat-surfaces",
    subcategoryId: "sub-serpentine",
    swatch: swatch.marbleGreen,
    description:
      "A honed serpentine sample from Petra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Serpentine" },
      { label: "Finish", value: "Honed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T20" },
    tags: ["serpentine"],
  },
  {
    id: "p-091",
    sku: "QUI-FOR-846",
    name: "Forma Lever",
    brandId: "b-quincy",
    categoryId: "cat-hardware",
    subcategoryId: "sub-levers",
    swatch: swatch.steel,
    description:
      "A polished levers sample from Quincy. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Levers" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T16" },
    tags: ["levers"],
  },
  {
    id: "p-092",
    sku: "QUI-PIV-360",
    name: "Pivot Floor",
    brandId: "b-quincy",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A brushed hinges sample from Quincy. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Hinges" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T24" },
    tags: ["hinges"],
  },
  {
    id: "p-093",
    sku: "QUI-CYL-171",
    name: "Cylinder Lever",
    brandId: "b-quincy",
    categoryId: "cat-hardware",
    subcategoryId: "sub-levers",
    swatch: swatch.steel,
    description:
      "A polished levers sample from Quincy. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Levers" },
      { label: "Finish", value: "Polished" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T21" },
    tags: ["levers"],
  },
  {
    id: "p-094",
    sku: "QUI-CON-619",
    name: "Continuous Brass",
    brandId: "b-quincy",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A brushed hinges sample from Quincy. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Hinges" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Belgium" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T25" },
    tags: ["hinges"],
  },
  {
    id: "p-095",
    sku: "QUI-CON-667",
    name: "Continuous Brass",
    brandId: "b-quincy",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A brushed hinges sample from Quincy. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Hinges" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T26" },
    tags: ["hinges"],
  },
  {
    id: "p-096",
    sku: "REV-VEL-515",
    name: "Velvet Saffron",
    brandId: "b-reverie",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.velvetPlum,
    description:
      "A crushed velvet sample from Reverie. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Velvet" },
      { label: "Finish", value: "Crushed" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T13" },
    tags: ["velvet"],
  },
  {
    id: "p-097",
    sku: "REV-DRA-904",
    name: "Drapé Smoke",
    brandId: "b-reverie",
    categoryId: "cat-textiles",
    subcategoryId: "sub-drapery",
    swatch: swatch.linenIvory,
    description:
      "A sheer drapery sample from Reverie. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Drapery" },
      { label: "Finish", value: "Sheer" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T14" },
    tags: ["drapery"],
  },
  {
    id: "p-098",
    sku: "REV-TOI-791",
    name: "Toile Slate",
    brandId: "b-reverie",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A stonewashed linen sample from Reverie. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Stonewashed" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T27" },
    tags: ["linen"],
  },
  {
    id: "p-099",
    sku: "REV-TOI-779",
    name: "Toile Champagne",
    brandId: "b-reverie",
    categoryId: "cat-textiles",
    subcategoryId: "sub-linen",
    swatch: swatch.linenIvory,
    description:
      "A stonewashed linen sample from Reverie. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Linen" },
      { label: "Finish", value: "Stonewashed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T17" },
    tags: ["linen"],
  },
  {
    id: "p-100",
    sku: "REV-VEL-330",
    name: "Velvet Saffron",
    brandId: "b-reverie",
    categoryId: "cat-textiles",
    subcategoryId: "sub-velvet",
    swatch: swatch.velvetPlum,
    description:
      "A crushed velvet sample from Reverie. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Velvet" },
      { label: "Finish", value: "Crushed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T18" },
    tags: ["velvet"],
  },
  {
    id: "p-101",
    sku: "SEB-EUR-970",
    name: "European Oak",
    brandId: "b-sebastien",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.blackOak,
    description:
      "A stained wood sample from Sebastien. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Wood" },
      { label: "Finish", value: "Stained" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T19" },
    tags: ["wood"],
  },
  {
    id: "p-102",
    sku: "SEB-CHE-509",
    name: "Cherry Solid",
    brandId: "b-sebastien",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.blackOak,
    description:
      "A brushed wood sample from Sebastien. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Wood" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T28" },
    tags: ["wood"],
  },
  {
    id: "p-103",
    sku: "SEB-WAL-280",
    name: "Walnut Chevron",
    brandId: "b-sebastien",
    categoryId: "cat-architectural",
    subcategoryId: "sub-wood",
    swatch: swatch.blackOak,
    description:
      "A brushed wood sample from Sebastien. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Wood" },
      { label: "Finish", value: "Brushed" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Italy" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T20" },
    tags: ["wood"],
  },
  {
    id: "p-104",
    sku: "THA-CAS-567",
    name: "Cast Glass Wave",
    brandId: "b-thalassa",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Thalassa. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T29" },
    tags: ["glass"],
  },
  {
    id: "p-105",
    sku: "THA-REE-262",
    name: "Reeded Glass",
    brandId: "b-thalassa",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Thalassa. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T21" },
    tags: ["glass"],
  },
  {
    id: "p-106",
    sku: "THA-ACI-884",
    name: "Acid-Etched",
    brandId: "b-thalassa",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Thalassa. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T22" },
    tags: ["glass"],
  },
  {
    id: "p-107",
    sku: "THA-CAS-830",
    name: "Cast Glass Wave",
    brandId: "b-thalassa",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A sandblasted glass sample from Thalassa. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Sandblasted" },
      { label: "Format", value: "1200 × 2400 mm" },
      { label: "Origin", value: "Germany" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T30" },
    tags: ["glass"],
  },
  {
    id: "p-108",
    sku: "THA-FLU-254",
    name: "Fluted Glass",
    brandId: "b-thalassa",
    categoryId: "cat-architectural",
    subcategoryId: "sub-glass",
    swatch: swatch.glassFrost,
    description:
      "A acid-etched glass sample from Thalassa. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Glass" },
      { label: "Finish", value: "Acid-etched" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T31" },
    tags: ["glass"],
  },
  {
    id: "p-109",
    sku: "UMB-CAL-438",
    name: "Calce Aurora",
    brandId: "b-umbra",
    categoryId: "cat-finishes",
    subcategoryId: "sub-lime-plaster",
    swatch: swatch.porcelain,
    description:
      "A matte lime plaster sample from Umbra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lime-Plaster" },
      { label: "Finish", value: "Matte" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Greece" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T15" },
    tags: ["lime-plaster"],
  },
  {
    id: "p-110",
    sku: "UMB-CAL-888",
    name: "Calce Aurora",
    brandId: "b-umbra",
    categoryId: "cat-finishes",
    subcategoryId: "sub-lime-plaster",
    swatch: swatch.porcelain,
    description:
      "A eggshell lime plaster sample from Umbra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Lime-Plaster" },
      { label: "Finish", value: "Eggshell" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T16" },
    tags: ["lime-plaster"],
  },
  {
    id: "p-111",
    sku: "UMB-PAV-405",
    name: "Pavé Lisse",
    brandId: "b-umbra",
    categoryId: "cat-finishes",
    subcategoryId: "sub-microcement",
    swatch: swatch.concrete,
    description:
      "A satin microcement sample from Umbra. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Microcement" },
      { label: "Finish", value: "Satin" },
      { label: "Format", value: "300 × 600 mm" },
      { label: "Origin", value: "Japan" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R3", trayId: "T23" },
    tags: ["microcement"],
  },
  {
    id: "p-112",
    sku: "WER-DRA-597",
    name: "Drawer Cup",
    brandId: "b-werkstatt",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A antique pulls sample from Werkstatt. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Pulls" },
      { label: "Finish", value: "Antique" },
      { label: "Format", value: "Sheet 1.2 × 2.4 m" },
      { label: "Origin", value: "Spain" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R1", trayId: "T32" },
    tags: ["pulls"],
  },
  {
    id: "p-113",
    sku: "WER-KNU-737",
    name: "Knurled Knob",
    brandId: "b-werkstatt",
    categoryId: "cat-hardware",
    subcategoryId: "sub-pulls",
    swatch: swatch.brass,
    description:
      "A antique pulls sample from Werkstatt. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Pulls" },
      { label: "Finish", value: "Antique" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "France" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R2", trayId: "T17" },
    tags: ["pulls"],
  },
  {
    id: "p-114",
    sku: "WER-SOF-238",
    name: "Soft-Close 35kg",
    brandId: "b-werkstatt",
    categoryId: "cat-hardware",
    subcategoryId: "sub-hinges",
    swatch: swatch.steel,
    description:
      "A concealed hinges sample from Werkstatt. Crafted for architectural and interior use.",
    attributes: [
      { label: "Material", value: "Hinges" },
      { label: "Finish", value: "Concealed" },
      { label: "Format", value: "600 × 1200 mm" },
      { label: "Origin", value: "Portugal" },
    ],
    media: [],
    location: { clusterId: "CL-01", faceId: "F1", rackId: "R4", trayId: "T22" },
    tags: ["hinges"],
  },

];

// --- helpers --------------------------------------------------------------

export function productsAt(clusterId: string, faceId: string): Product[] {
  return products.filter(
    (p) => p.location.clusterId === clusterId && p.location.faceId === faceId
  );
}

/** Distinct rack IDs present on a given cluster + face, sorted ascending. */
export function racksInBlock(clusterId: string, faceId: string): string[] {
  const set = new Set<string>();
  for (const p of products) {
    if (p.location.clusterId === clusterId && p.location.faceId === faceId) {
      set.add(p.location.rackId);
    }
  }
  return Array.from(set).sort();
}

/** Products on a specific rack (cluster + face + rack). */
export function productsAtRack(
  clusterId: string,
  faceId: string,
  rackId: string
): Product[] {
  return products.filter(
    (p) =>
      p.location.clusterId === clusterId &&
      p.location.faceId === faceId &&
      p.location.rackId === rackId
  );
}

/** Distinct brands that have at least one product in the given list. */
export function brandsOf(list: Product[]): Brand[] {
  const ids = new Set(list.map((p) => p.brandId));
  return brands.filter((b) => ids.has(b.id));
}

/** Distinct categories that have at least one product in the given list. */
export function categoriesOf(list: Product[]): Category[] {
  const ids = new Set(list.map((p) => p.categoryId));
  return categories.filter((c) => ids.has(c.id));
}

/** Subcategories under a given category. */
export function subcategoriesOf(categoryId: string): Subcategory[] {
  return subcategories.filter((s) => s.categoryId === categoryId);
}

/** Subcategories that have at least one product in the given list. */
export function subcategoriesIn(list: Product[]): Subcategory[] {
  const ids = new Set(list.map((p) => p.subcategoryId));
  return subcategories.filter((s) => ids.has(s.id));
}

export function subcategoryById(id: string): Subcategory | undefined {
  return subcategories.find((s) => s.id === id);
}

/**
 * Pull a short "finish" descriptor (Matte / Honed / Natural / etc.) from a
 * product's attributes. Falls back to a sensible label per category.
 */
export function productFinishLabel(p: Product): string {
  const finish = p.attributes.find((a) => /finish|sheen/i.test(a.label));
  if (finish) return finish.value;
  const material = p.attributes.find((a) => /material/i.test(a.label));
  if (material) return material.value;
  return categories.find((c) => c.id === p.categoryId)?.name ?? "";
}

/** The most-common category on a given rack — used for the rack card caption. */
export function rackPrimaryCategory(
  clusterId: string,
  faceId: string,
  rackId: string
): Category | undefined {
  const items = productsAtRack(clusterId, faceId, rackId);
  if (items.length === 0) return undefined;
  const counts: Record<string, number> = {};
  for (const p of items) {
    counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
  }
  let bestId = "";
  let bestN = 0;
  for (const [id, n] of Object.entries(counts)) {
    if (n > bestN) {
      bestId = id;
      bestN = n;
    }
  }
  return categories.find((c) => c.id === bestId);
}

export function productById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function brandById(id: string): Brand | undefined {
  return brands.find((b) => b.id === id);
}

export function categoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
