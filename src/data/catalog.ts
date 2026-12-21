export type CategoryId =
  | 'drilling'
  | 'grinding'
  | 'hammers'
  | 'demolition'
  | 'circular-saws'
  | 'screwdrivers'
  | 'impact-wrenches'
  | 'welding'
  | 'accessories'
  | 'blades-discs';

export type BrandName =
  | 'KRONOS'
  | 'FORGEWORK'
  | 'VOLTARC'
  | 'TITANBLADE'
  | 'STEELCORE'
  | 'APEXWELD';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductGalleryItem {
  src: string;
  alt: string;
  caption: string;
  isIsolated?: boolean;
  backdropClass?: string;
}

export interface Product {
  model: string;
  name: string;
  brand: BrandName;
  category: CategoryId;
  shortDescription: string;
  detailDescription: string;
  keySpecSummary: string;
  image: string;
  imageAlt: string;
  isIsolated?: boolean;
  backdropClass?: string;
  applicationImage: string;
  applicationAlt: string;
  applicationTitle: string;
  applicationNote: string;
  gallery: ProductGalleryItem[];
  features: string[];
  specs: ProductSpec[];
  featured?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  slug: string;
  name: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  seoIntro: string;
  image: string;
  imageAlt: string;
  isIsolated?: boolean;
  backdropClass?: string;
}

export interface AccessoryItem {
  id: string;
  name: string;
  subtitle: string;
  categoryTarget: CategoryId;
  image: string;
  imageAlt: string;
}

export interface BrandInfo {
  name: BrandName;
  fullName: string;
  tagline: string;
  hasCatalogueFilter: boolean;
}

export const IMAGES = {
  heroAction: '/images/industrial-hero.jpg',
  drilling: '/images/industrial-drilling-machine.jpg',
  grinding: '/images/angle-grinder.jpg',
  hammers: '/images/impact-drill.jpg',
  demolitionHammer: '/images/demolition-hammer.jpg',
  cutting: '/images/circular-saw.jpg',
  cuttingMachine: '/images/cutting-machine.jpg',
  electricScrewdriver: '/images/electric-screwdriver.jpg',
  impactWrench: '/images/impact-wrench.jpg',
  welding: '/images/welding-machine.jpg',
  accessories: '/images/power-tool-accessories.jpg',
  accessoriesFlatlay: '/images/power-tool-accessories.jpg',
  qualityWorkshop: '/images/manufacturing-facility.jpg',
  workbenchTools: '/images/industrial-workshop.jpg',
  aboutWorkshop: '/images/industrial-workshop.jpg',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'drilling',
    slug: 'drilling-machines',
    name: 'Industrial Drilling Machines',
    subtitle: 'Heavy-duty rotary & impact drills',
    seoTitle: 'Industrial Drilling Machines — ToolForge',
    seoDescription:
      'Browse heavy-duty electric drilling machines with metal gearboxes, keyed steel chucks, and variable speed control for steel and masonry workshops.',
    seoIntro:
      'Heavy-duty corded rotary drilling machines built for structural steel, metal fabrication, and everyday professional workshop drilling.',
    image: IMAGES.drilling,
    imageAlt: 'Industrial corded drilling machine with keyed metal chuck',
    isIsolated: true,
    backdropClass: 'bg-[#D9DBDD]',
  },
  {
    id: 'grinding',
    slug: 'angle-grinders',
    name: 'Angle Grinders',
    subtitle: 'Surface & metal fabrication grinders',
    seoTitle: 'Professional Angle Grinders for Metal Work — ToolForge',
    seoDescription:
      'Explore high-torque 125 mm industrial angle grinders engineered for weld seam cleanup, beveling, rust removal, and continuous steel cutting.',
    seoIntro:
      'High-torque industrial angle grinders with dust-sealed windings and spiral bevel gears built for metal fabrication and weld preparation.',
    image: IMAGES.grinding,
    imageAlt: 'Heavy-duty 125mm industrial angle grinder on dark studio background',
    isIsolated: true,
    backdropClass: 'bg-[#1C1D1F]',
  },
  {
    id: 'hammers',
    slug: 'impact-drills',
    name: 'Impact Drills & Hammers',
    subtitle: 'SDS-Plus masonry & concrete drilling',
    seoTitle: 'Impact Drills & SDS Rotary Hammers — ToolForge',
    seoDescription:
      'Compare industrial SDS-Plus impact drill machines and rotary hammers designed for structural concrete drilling, anchor prep, and light chiseling.',
    seoIntro:
      'Pneumatic SDS-Plus impact drills and multi-mode rotary hammers delivering reliable blow energy for reinforced concrete and masonry work.',
    image: IMAGES.hammers,
    imageAlt: 'Industrial SDS rotary impact hammer drill with depth gauge',
    isIsolated: true,
    backdropClass: 'bg-[#1E2022]',
  },
  {
    id: 'demolition',
    slug: 'demolition-hammers',
    name: 'Demolition Hammers',
    subtitle: 'Concrete breakers & chisel hammers',
    seoTitle: 'Heavy-Duty Demolition Hammers — ToolForge',
    seoDescription:
      'Source high-impact SDS-Max demolition hammers and concrete breakers engineered for heavy chiseling, trenching, and slab removal on jobsites.',
    seoIntro:
      'Industrial SDS-Max concrete breakers with die-cast crank housings and anti-vibration grips for sustained chiseling and demolition tasks.',
    image: IMAGES.demolitionHammer,
    imageAlt: 'Heavy-duty industrial demolition hammer breaker with chisel bit',
    isIsolated: true,
    backdropClass: 'bg-[#D7D9DC]',
  },
  {
    id: 'circular-saws',
    slug: 'circular-saws',
    name: 'Circular Saws',
    subtitle: 'Precision bevel & straight-cut saws',
    seoTitle: 'Circular Saw Machines — ToolForge Industrial Gear',
    seoDescription:
      'Browse industrial circular saw machines with rigid aluminum base plates, bevel guides, and carbide-tipped blades for straight, accurate cuts.',
    seoIntro:
      'Balanced industrial circular saws designed for repeatable rip, cross-cut, and 45-degree bevel cuts across timber, sheet stock, and light alloys.',
    image: IMAGES.cutting,
    imageAlt: 'Industrial circular saw with carbide-tipped blade and aluminum shoe',
    isIsolated: true,
    backdropClass: 'bg-[#151719]',
  },
  {
    id: 'screwdrivers',
    slug: 'electric-screwdrivers',
    name: 'Electric Screwdrivers',
    subtitle: 'Cordless fastening & assembly drivers',
    seoTitle: 'Cordless Electric Screwdrivers — ToolForge',
    seoDescription:
      'Shop compact industrial electric screwdrivers with lithium-ion batteries and precision torque clutches for electrical panels and assembly lines.',
    seoIntro:
      'Lightweight 12 V lithium-ion electric screwdrivers with multi-stage torque clutches for repeatable fastening in panel assembly and site installation.',
    image: IMAGES.electricScrewdriver,
    imageAlt: 'Compact industrial cordless electric screwdriver driver drill',
    isIsolated: true,
    backdropClass: 'bg-[#D9DBDD]',
  },
  {
    id: 'impact-wrenches',
    slug: 'impact-wrenches',
    name: 'Impact Wrenches',
    subtitle: 'High-torque lug & structural fastening',
    seoTitle: 'High-Torque Impact Wrenches — ToolForge',
    seoDescription:
      'Explore 1/2-inch square-drive industrial impact wrenches built for structural steel bolting, fleet service bays, and heavy assembly work.',
    seoIntro:
      'High-torque industrial impact wrenches with reinforced nose cones built for rapid bolt fastening and breakaway performance on demanding assemblies.',
    image: IMAGES.impactWrench,
    imageAlt: 'High-torque industrial 1/2-inch impact wrench',
    isIsolated: true,
    backdropClass: 'bg-[#CED0D2]',
  },
  {
    id: 'welding',
    slug: 'welding-machines',
    name: 'Welding Machines',
    subtitle: 'IGBT inverter arc & MIG systems',
    seoTitle: 'Industrial Inverter Welding Machines — ToolForge',
    seoDescription:
      'Discover portable IGBT inverter arc welding machines engineered for stable arc ignition, thermal protection, and structural steel field repairs.',
    seoIntro:
      'Portable IGBT inverter welding units delivering consistent arc control and overload protection for steel fabrication and field maintenance crews.',
    image: IMAGES.welding,
    imageAlt: 'Compact industrial IGBT inverter arc welding machine',
    isIsolated: true,
    backdropClass: 'bg-[#111214]',
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'Power Tool Accessories',
    subtitle: 'Drill bits, hex drivers & attachments',
    seoTitle: 'Power Tool Accessories, Blades & Bits — ToolForge',
    seoDescription:
      'Stock up on carbide circular saw blades, abrasive cutting discs, grinding wheels, cobalt drill bits, and hex driver sets for professional workshops.',
    seoIntro:
      'Standard-arbor workshop consumables including carbide saw blades, thin cutting discs, coated steel drill bits, and hardened driver attachments.',
    image: IMAGES.accessories,
    imageAlt: 'Carbide saw blades, cutting discs, grinding wheels, and cobalt drill bits',
  },
  {
    id: 'blades-discs',
    slug: 'cutting-machines',
    name: 'Cutting Machines & Blades',
    subtitle: 'Carbide blades, abrasive discs & wheels',
    seoTitle: 'Industrial Cutting Machines & Blades — ToolForge',
    seoDescription:
      'Compare industrial cutting tools, circular saws, carbide-tipped saw blades, and abrasive cutting discs built for clean, accurate workshop cuts.',
    seoIntro:
      'Industrial cutting machines paired with matched carbide saw blades and thin abrasive discs for structural framing, sheet stock, and steel fabrication.',
    image: IMAGES.cuttingMachine,
    imageAlt: 'Industrial 355mm metal cut-off cutting machine with vise clamp',
    isIsolated: true,
    backdropClass: 'bg-[#161618]',
  },
];

export const ACCESSORY_SHOWCASE: AccessoryItem[] = [
  {
    id: 'saw-blades-discs',
    name: 'Carbide Saw Blades & Cutting Discs',
    subtitle: '150–180 mm carbide-tipped blades, abrasive wheels & cobalt bits',
    categoryTarget: 'accessories',
    image: IMAGES.accessoriesFlatlay,
    imageAlt:
      'Overhead flat-lay of carbide circular saw blades, abrasive cutting discs, grinding wheels, and drill bits',
  },
  {
    id: 'workshop-consumables',
    name: 'Workshop Tool Kits & Equipment',
    subtitle: 'Stocked drills, grinders, saws, and precision accessories',
    categoryTarget: 'blades-discs',
    image: IMAGES.workbenchTools,
    imageAlt: 'Organized industrial workshop stocked with power tools and accessories',
  },
];

export const BRANDS: BrandInfo[] = [
  {
    name: 'KRONOS',
    fullName: 'KRONOS Industrial Tools',
    tagline: 'Drilling Machines, Rotary & Demolition Hammers',
    hasCatalogueFilter: true,
  },
  {
    name: 'FORGEWORK',
    fullName: 'FORGEWORK Grinding & Torque',
    tagline: 'Angle Grinders & High-Torque Impact Wrenches',
    hasCatalogueFilter: true,
  },
  {
    name: 'VOLTARC',
    fullName: 'VOLTARC Welding',
    tagline: 'Inverter Arc & Workshop Welders',
    hasCatalogueFilter: true,
  },
  {
    name: 'TITANBLADE',
    fullName: 'TITANBLADE Cutting & Bits',
    tagline: 'Circular Saws, Discs & Drill Accessories',
    hasCatalogueFilter: true,
  },
  {
    name: 'STEELCORE',
    fullName: 'STEELCORE Hardware',
    tagline: 'Cordless Screwdrivers & Fastening Systems',
    hasCatalogueFilter: true,
  },
  {
    name: 'APEXWELD',
    fullName: 'APEXWELD Fabrication',
    tagline: 'Industrial Consumables & Torch Assemblies',
    hasCatalogueFilter: false,
  },
];

export const FILTERABLE_BRANDS: BrandName[] = [
  'KRONOS',
  'FORGEWORK',
  'VOLTARC',
  'TITANBLADE',
  'STEELCORE',
];

export const PRODUCTS: Product[] = [
  {
    model: 'PT-DRL-850X',
    name: 'Industrial Drilling Machine',
    brand: 'KRONOS',
    category: 'drilling',
    shortDescription:
      'Heavy-duty variable-speed corded drilling machine engineered for metal and masonry applications.',
    detailDescription:
      'Heavy-duty industrial drilling machine featuring a die-cast aluminum gearbox, keyed steel chuck, and consistent torque output for workshop performance.',
    keySpecSummary: '850 W · 0–3,000 RPM · 13 mm',
    image: IMAGES.drilling,
    imageAlt: 'Industrial Drilling Machine PT-DRL-850X studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#D9DBDD]',
    featured: true,
    applicationImage: IMAGES.heroAction,
    applicationAlt: 'Fabricator working at industrial steel workbench with power tools',
    applicationTitle: 'Steel & Masonry Jobsite Drilling',
    applicationNote:
      'Engineered with hardened steel helical gears and electronic speed control for structural steel drilling, anchor prep, and continuous shop fabrication.',
    gallery: [
      {
        src: IMAGES.drilling,
        alt: 'Front studio view of PT-DRL-850X industrial drilling machine',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#D9DBDD]',
      },
      {
        src: IMAGES.workbenchTools,
        alt: 'PT-DRL-850X in organized industrial workshop showroom',
        caption: 'Workshop Setup',
      },
      {
        src: IMAGES.accessories,
        alt: 'Compatible cobalt and coated steel drill bit accessories',
        caption: 'Drill Bits',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Precision gearbox housing inspection in manufacturing facility',
        caption: 'Quality Check',
      },
    ],
    features: [
      'Die-cast aluminum gearbox housing with hardened steel helical gears',
      '13 mm keyed metal chuck with electronic variable-speed trigger control',
      'Anti-slip ergonomic auxiliary handle with overload safety protection',
      'Reinforced rubber power cord built for active shop and site use',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-DRL-850X' },
      { label: 'Rated Input Power', value: '850 W' },
      { label: 'No-Load Speed', value: '0 – 3,000 RPM' },
      { label: 'Chuck Capacity', value: '13 mm' },
      { label: 'Voltage / Frequency', value: '220–240 V / 50–60 Hz' },
      { label: 'Net Weight', value: '2.4 kg' },
    ],
  },
  {
    model: 'PT-AG-125PRO',
    name: 'Pro Angle Grinder',
    brand: 'FORGEWORK',
    category: 'grinding',
    shortDescription:
      'Compact industrial grinder with reinforced gear housing for continuous metal fabrication.',
    detailDescription:
      'High-torque 125 mm angle grinder built with labyrinth dust sealing and reinforced bevel gears for demanding fabrication floors.',
    keySpecSummary: '1,400 W · 11,000 RPM · 125 mm',
    image: IMAGES.grinding,
    imageAlt: 'Pro Angle Grinder PT-AG-125PRO studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#1C1D1F]',
    featured: true,
    applicationImage: IMAGES.heroAction,
    applicationAlt: 'Metal fabricator grinding structural steel beam with sparks',
    applicationTitle: 'Continuous Metal Fabrication & Weld Prep',
    applicationNote:
      'Designed for heavy beveling, weld seam cleanup, and stainless steel cutting with epoxy-shielded stator windings that resist abrasive metal dust.',
    gallery: [
      {
        src: IMAGES.grinding,
        alt: 'Studio view of PT-AG-125PRO angle grinder',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#1C1D1F]',
      },
      {
        src: IMAGES.heroAction,
        alt: 'Angle grinder in active steel fabrication workshop',
        caption: 'In Application',
      },
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Compatible 125 mm cutting discs and grinding wheels',
        caption: 'Discs & Wheels',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Machined gearhead tolerance inspection',
        caption: 'Engineering',
      },
    ],
    features: [
      'Epoxy-coated motor windings resist abrasive metal dust ingress',
      'Low-profile spiral bevel gear head for tight fabrication clearances',
      'Tool-free burst-resistant wheel guard with rapid angle indexing',
      'Two-position vibration-damping auxiliary handle with spindle lock',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-AG-125PRO' },
      { label: 'Rated Input Power', value: '1,400 W' },
      { label: 'No-Load Speed', value: '11,000 RPM' },
      { label: 'Disc Diameter', value: '125 mm (M14 Spindle)' },
      { label: 'Voltage / Frequency', value: '220–240 V / 50–60 Hz' },
      { label: 'Net Weight', value: '2.2 kg' },
    ],
  },
  {
    model: 'PT-RH-2600',
    name: 'SDS Impact Rotary Hammer',
    brand: 'KRONOS',
    category: 'hammers',
    shortDescription:
      'Multi-mode rotary impact hammer built for structural concrete drilling and light chiseling.',
    detailDescription:
      'Three-mode SDS-Plus rotary hammer delivering high single-impact energy with active torque clutch protection for reinforced concrete.',
    keySpecSummary: '900 W · 3.2 J · 26 mm SDS-Plus',
    image: IMAGES.hammers,
    imageAlt: 'SDS Impact Rotary Hammer PT-RH-2600 studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#1E2022]',
    featured: true,
    applicationImage: IMAGES.aboutWorkshop,
    applicationAlt: 'Organized industrial rotary hammer and drilling equipment workshop',
    applicationTitle: 'Structural Concrete & Anchor Drilling',
    applicationNote:
      'Pneumatic impact mechanism delivers consistent blow energy across dense aggregate while the mechanical safety clutch protects operators on rebar snags.',
    gallery: [
      {
        src: IMAGES.hammers,
        alt: 'Studio view of PT-RH-2600 rotary impact hammer',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#1E2022]',
      },
      {
        src: IMAGES.demolitionHammer,
        alt: 'Heavy demolition hammer companion for chiseling work',
        caption: 'Breaker Line',
        isIsolated: true,
        backdropClass: 'bg-[#D7D9DC]',
      },
      {
        src: IMAGES.accessories,
        alt: 'Compatible drill bits and industrial accessories',
        caption: 'Drill Bits',
      },
      {
        src: IMAGES.workbenchTools,
        alt: 'Concrete and masonry tool setup in workshop showroom',
        caption: 'Workshop',
      },
    ],
    features: [
      'Three-mode selector: rotary drilling, hammer drilling, and chisel lock',
      'Pneumatic hammering mechanism delivering consistent impact force',
      'Mechanical slip clutch protects operator during bit bind-ups',
      'Dust-sealed SDS-Plus bit holder with depth gauge and auxiliary handle',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-RH-2600' },
      { label: 'Rated Input Power', value: '900 W' },
      { label: 'Impact Energy', value: '3.2 J' },
      { label: 'Max Drilling (Concrete)', value: '26 mm SDS-Plus' },
      { label: 'Voltage / Frequency', value: '220–240 V / 50–60 Hz' },
      { label: 'Net Weight', value: '3.1 kg' },
    ],
  },
  {
    model: 'PT-DH-1500',
    name: 'Heavy-Duty Demolition Hammer',
    brand: 'KRONOS',
    category: 'demolition',
    shortDescription:
      'High-impact concrete breaker engineered for heavy chiseling, trenching, and slab removal.',
    detailDescription:
      'Industrial demolition hammer built with a die-cast metal crank housing, dual anti-vibration grips, and high-energy SDS-Max percussion cylinder.',
    keySpecSummary: '1,500 W · 18.5 J · SDS-Max',
    image: IMAGES.demolitionHammer,
    imageAlt: 'Heavy-Duty Demolition Hammer PT-DH-1500 studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#D7D9DC]',
    featured: true,
    applicationImage: IMAGES.qualityWorkshop,
    applicationAlt: 'Industrial engineering team inspecting machined tool housing',
    applicationTitle: 'High-Impact Breaking & Surface Removal',
    applicationNote:
      'Machined cylinder tolerances and dual-side anti-vibration grips sustain full-shift concrete breaking and masonry demolition workloads.',
    gallery: [
      {
        src: IMAGES.demolitionHammer,
        alt: 'Full isolated profile of PT-DH-1500 demolition hammer with chisel',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#D7D9DC]',
      },
      {
        src: IMAGES.hammers,
        alt: 'Companion SDS rotary hammer for pilot drilling',
        caption: 'Companion Drill',
        isIsolated: true,
        backdropClass: 'bg-[#1E2022]',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Precision crankcase housing tolerance verification',
        caption: 'Quality Check',
      },
      {
        src: IMAGES.aboutWorkshop,
        alt: 'Industrial workshop tool storage and service bench',
        caption: 'Workshop',
      },
    ],
    features: [
      'Die-cast metal gear and crankcase housing dissipates sustained heat',
      'Dual-side 360° auxiliary handles absorb recoil during vertical chiseling',
      '12-position chisel indexing lock for accurate trench and edge alignment',
      'Heavy-gauge rubberized power cord built for active demolition sites',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-DH-1500' },
      { label: 'Rated Input Power', value: '1,500 W' },
      { label: 'Single Impact Energy', value: '18.5 J' },
      { label: 'Impact Rate', value: '1,900 BPM' },
      { label: 'Tool Holder', value: 'SDS-Max / Chisel Lock' },
      { label: 'Net Weight', value: '10.2 kg' },
    ],
  },
  {
    model: 'PT-CS-190M',
    name: 'Industrial Circular Saw',
    brand: 'TITANBLADE',
    category: 'circular-saws',
    shortDescription:
      'High-speed circular saw featuring rigid aluminum base plate and precision bevel depth guides.',
    detailDescription:
      'Balanced industrial circular saw crafted for straight, repeatable cuts across sheet stock, structural timber, and light alloy panels.',
    keySpecSummary: '1,650 W · 5,200 RPM · 190 mm',
    image: IMAGES.cutting,
    imageAlt: 'Industrial Circular Saw PT-CS-190M studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#151719]',
    applicationImage: IMAGES.heroAction,
    applicationAlt: 'Industrial workshop cutting and fabrication bench',
    applicationTitle: 'Rip, Cross-Cut & Bevel Fabrication',
    applicationNote:
      'Pairs with TITANBLADE 24T, 40T, and 60T carbide-tipped saw blades for clean kerf geometry in structural framing and sheet processing.',
    gallery: [
      {
        src: IMAGES.cutting,
        alt: 'Studio view of PT-CS-190M circular saw',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#151719]',
      },
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Compatible 150 mm, 165 mm, and 180 mm carbide saw blades',
        caption: 'Saw Blades',
      },
      {
        src: IMAGES.workbenchTools,
        alt: 'Workshop cutting station layout',
        caption: 'Workshop Setup',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Base plate flatness and alignment verification',
        caption: 'Quality Check',
      },
    ],
    features: [
      'Machined aluminum shoe plate engineered for straight rip tracking',
      'Quick-release crimson depth lever and bevel adjustment up to 45 degrees',
      'Carbide-tipped saw blade with transparent protective lower guard',
      'Heavy-duty coiled power cord and ergonomic rear control handle',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-CS-190M' },
      { label: 'Rated Input Power', value: '1,650 W' },
      { label: 'No-Load Speed', value: '5,200 RPM' },
      { label: 'Blade Diameter', value: '190 mm (20 mm Bore)' },
      { label: 'Max Cut Depth (90°)', value: '66 mm' },
      { label: 'Net Weight', value: '4.3 kg' },
    ],
  },
  {
    model: 'PT-IW-680',
    name: 'High-Torque Impact Wrench',
    brand: 'FORGEWORK',
    category: 'impact-wrenches',
    shortDescription:
      'Half-inch square-drive industrial impact wrench for heavy bolting and assembly lines.',
    detailDescription:
      'Reinforced cast-aluminum nose cone impact wrench delivering crisp breakaway torque for steel erection, fleet maintenance, and flange assembly.',
    keySpecSummary: '680 Nm · 1/2" Drive · 7,500 RPM',
    image: IMAGES.impactWrench,
    imageAlt: 'High-Torque Impact Wrench PT-IW-680 studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#CED0D2]',
    applicationImage: IMAGES.qualityWorkshop,
    applicationAlt: 'Machined industrial aluminum housing inspection',
    applicationTitle: 'Structural Bolting & Fleet Maintenance',
    applicationNote:
      'Balanced forward/reverse thumb switch and quick-coupler steel inlet support rapid one-handed bolt removal on fabrication lines and service bays.',
    gallery: [
      {
        src: IMAGES.impactWrench,
        alt: 'Studio profile of PT-IW-680 impact wrench with steel nose cone',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#CED0D2]',
      },
      {
        src: IMAGES.electricScrewdriver,
        alt: 'Companion cordless driver for light fastening',
        caption: 'Driver Line',
        isIsolated: true,
        backdropClass: 'bg-[#D9DBDD]',
      },
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Compatible driver bits and steel hardware accessories',
        caption: 'Attachments',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Precision torque and housing tolerance testing',
        caption: 'Quality Check',
      },
    ],
    features: [
      'Machined stainless-steel nose cone shields twin-hammer impact clutch',
      '1/2-inch square anvil drive with friction ring for rapid socket swaps',
      'Ergonomic red-trimmed overmold grip reduces hand fatigue in service bays',
      'Multi-stage forward/reverse regulator directly behind the trigger',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-IW-680' },
      { label: 'Max Fastening Torque', value: '680 Nm' },
      { label: 'Anvil Drive Size', value: '1/2" Square Drive' },
      { label: 'Free Speed', value: '7,500 RPM' },
      { label: 'Air Inlet / Thread', value: '1/4" NPT Quick Coupler' },
      { label: 'Net Weight', value: '2.1 kg' },
    ],
  },
  {
    model: 'PT-SD-12V',
    name: 'Cordless Electric Screwdriver',
    brand: 'STEELCORE',
    category: 'screwdrivers',
    shortDescription:
      'Compact lithium-ion driver drill with 20-stage torque clutch for precision assembly.',
    detailDescription:
      'Lightweight industrial electric screwdriver engineered with a keyless metal chuck, crimson torque selector ring, and high-efficiency slide battery.',
    keySpecSummary: '12 V Li-Ion · 35 Nm · 20+1 Clutch',
    image: IMAGES.electricScrewdriver,
    imageAlt: 'Cordless Electric Screwdriver PT-SD-12V studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#D9DBDD]',
    applicationImage: IMAGES.aboutWorkshop,
    applicationAlt: 'Organized industrial workshop tool rack and assembly bench',
    applicationTitle: 'Panel Assembly & Electrical Installation',
    applicationNote:
      'Precision 20-position clutch prevents fastener stripping on control cabinets, HVAC sheet metal, and interior fixture installations.',
    gallery: [
      {
        src: IMAGES.electricScrewdriver,
        alt: 'Isolated studio photograph of PT-SD-12V electric screwdriver',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#D9DBDD]',
      },
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Compatible hex screwdriver bits and nut setters',
        caption: 'Hex Bits',
      },
      {
        src: IMAGES.impactWrench,
        alt: 'Heavy-duty impact wrench companion',
        caption: 'Torque Line',
        isIsolated: true,
        backdropClass: 'bg-[#CED0D2]',
      },
      {
        src: IMAGES.aboutWorkshop,
        alt: 'Workshop assembly and calibration bench',
        caption: 'Workshop',
      },
    ],
    features: [
      '20-stage anodized torque collar protects soft alloys and fasteners',
      '10 mm knurled keyless steel chuck grips hex and round-shank bits firmly',
      'Two-speed mechanical transmission for high-speed driving or high torque',
      'Balanced matte grip with quick-release lithium-ion battery pack',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-SD-12V' },
      { label: 'Battery Voltage', value: '12 V Lithium-Ion' },
      { label: 'Max Torque', value: '35 Nm (Hard)' },
      { label: 'Torque Settings', value: '20 + 1 Drill Mode' },
      { label: 'No-Load Speed', value: '0–400 / 0–1,500 RPM' },
      { label: 'Net Weight', value: '1.1 kg' },
    ],
  },
  {
    model: 'PT-WLD-200',
    name: 'Inverter Arc Welder',
    brand: 'VOLTARC',
    category: 'welding',
    shortDescription:
      'Portable industrial inverter welding unit designed for stable arc performance on site.',
    detailDescription:
      'Compact IGBT inverter arc welder providing rapid arc ignition, steady current output, and thermal overload protection for mobile crews.',
    keySpecSummary: '20–200 A · 60% Duty Cycle · IGBT',
    image: IMAGES.welding,
    imageAlt: 'Inverter Arc Welder PT-WLD-200 studio photograph',
    isIsolated: true,
    backdropClass: 'bg-[#111214]',
    applicationImage: IMAGES.heroAction,
    applicationAlt: 'Industrial steel fabrication and welding workshop environment',
    applicationTitle: 'Structural Steel Welding & Field Repair',
    applicationNote:
      'Hot start and arc force circuits ensure reliable rod strikes across structural beams, pipework, and field equipment maintenance.',
    gallery: [
      {
        src: IMAGES.welding,
        alt: 'Studio view of PT-WLD-200 inverter welder',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#111214]',
      },
      {
        src: IMAGES.heroAction,
        alt: 'Steel fabrication bay with sparks and welding equipment',
        caption: 'In Application',
      },
      {
        src: IMAGES.grinding,
        alt: 'Companion weld-prep angle grinder',
        caption: 'Weld Prep',
        isIsolated: true,
        backdropClass: 'bg-[#1C1D1F]',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Industrial quality inspection and fabrication bench',
        caption: 'Quality Check',
      },
    ],
    features: [
      'IGBT inverter topology with digital current readout and smooth arc control',
      'Built-in hot start, arc force, and anti-stick protection circuitry',
      'High-airflow cooling tunnel with automatic thermal overload shutoff',
      'Includes electrode holder, earth clamp, and heavy-duty carry handle',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-WLD-200' },
      { label: 'Output Current Range', value: '20 – 200 A' },
      { label: 'Duty Cycle (40°C)', value: '60% at 200 A' },
      { label: 'Electrode Diameter', value: '1.6 – 4.0 mm' },
      { label: 'Input Voltage', value: '220–240 V / Single Phase' },
      { label: 'Net Weight', value: '5.8 kg' },
    ],
  },
  {
    model: 'PT-ACC-42S',
    name: 'Carbide Blade, Disc & Bit Kit',
    brand: 'TITANBLADE',
    category: 'accessories',
    shortDescription:
      'Complete industrial assortment of carbide saw blades, cutting discs, grinding wheels, and cobalt bits.',
    detailDescription:
      'Precision-ground coated steel drill bits paired with carbide-tipped circular saw blades, ultra-thin abrasive cutting discs, and hex driver bits.',
    keySpecSummary: '42 Pieces · Blades · Discs · Cobalt Bits',
    image: IMAGES.accessoriesFlatlay,
    imageAlt: 'Carbide saw blades, abrasive cutting discs, grinding wheels, and drill bits kit PT-ACC-42S',
    applicationImage: IMAGES.workbenchTools,
    applicationAlt: 'Workshop power tool rack with compatible saws, drills, and accessories',
    applicationTitle: 'Multi-Material Workshop Consumables',
    applicationNote:
      'Covers stainless steel, structural framing, masonry, and sheet metal tasks with standardized arbors matching PT-AG-125PRO, PT-CS-190M, and PT-DRL-850X.',
    gallery: [
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Overhead flat-lay of saw blades, discs, grinding wheels, and bits',
        caption: 'Full Assortment',
      },
      {
        src: IMAGES.drilling,
        alt: 'Paired industrial drilling machine',
        caption: 'Compatible Drill',
        isIsolated: true,
        backdropClass: 'bg-[#D9DBDD]',
      },
      {
        src: IMAGES.cutting,
        alt: 'Paired industrial circular saw',
        caption: 'Compatible Saw',
        isIsolated: true,
        backdropClass: 'bg-[#151719]',
      },
      {
        src: IMAGES.grinding,
        alt: 'Paired industrial angle grinder',
        caption: 'Compatible Grinder',
        isIsolated: true,
        backdropClass: 'bg-[#1C1D1F]',
      },
    ],
    features: [
      'Carbide-tipped 24T, 40T, and 60T circular saw blades for crisp cut edges',
      'Ultra-thin abrasive cutting discs and depressed-center grinding wheels',
      'Titanium/cobalt-coated twist drill bits with 135-degree split-point tips',
      'Magnetic bit holders and hardened hex/Torx/Phillips driver attachments',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-ACC-42S' },
      { label: 'Total Pieces', value: '42-Piece Assortment' },
      { label: 'Circular Saw Blades', value: '150 / 165 / 180 mm (Carbide)' },
      { label: 'Abrasive Discs', value: '115 & 125 mm Cutting / Grinding' },
      { label: 'Drill Bit Sizes', value: '1.5 – 10.0 mm (Coated Steel)' },
      { label: 'Shank Type', value: 'Cylindrical & 1/4" Hex' },
    ],
  },
  {
    model: 'PT-CM-355',
    name: 'Industrial Cut-Off Machine',
    brand: 'TITANBLADE',
    category: 'blades-discs',
    shortDescription:
      'Heavy-duty 355 mm abrasive metal cut-off saw built for rapid structural steel, tube, and rebar cuts.',
    detailDescription:
      'High-powered industrial metal cutting machine featuring a reinforced cast-iron vise base, hinged wheel guard, and ergonomic trigger handle for fabrication bays.',
    keySpecSummary: '2,400 W · 3,900 RPM · 355 mm Disc',
    image: IMAGES.cuttingMachine,
    imageAlt: 'Industrial 355mm metal cut-off cutting machine PT-CM-355 cutting steel tubing',
    isIsolated: true,
    backdropClass: 'bg-[#161618]',
    applicationImage: IMAGES.heroAction,
    applicationAlt: 'Fabricator working with steel cutting equipment in workshop',
    applicationTitle: 'Structural Steel, Pipe & Profile Cutting',
    applicationNote:
      'Engineered with a quick-release angled vise clamp and spark-deflecting guard for repeatable 90-degree and 45-degree cuts in hollow sections, angles, and solid bar stock.',
    gallery: [
      {
        src: IMAGES.cuttingMachine,
        alt: 'Studio view of PT-CM-355 industrial metal cut-off cutting machine',
        caption: 'Product View',
        isIsolated: true,
        backdropClass: 'bg-[#161618]',
      },
      {
        src: IMAGES.cutting,
        alt: 'Companion industrial circular saw for sheet and framing cuts',
        caption: 'Circular Saw',
        isIsolated: true,
        backdropClass: 'bg-[#151719]',
      },
      {
        src: IMAGES.accessoriesFlatlay,
        alt: 'Compatible abrasive cutting discs and carbide saw blades',
        caption: 'Discs & Blades',
      },
      {
        src: IMAGES.qualityWorkshop,
        alt: 'Precision spindle and base clamp tolerance inspection',
        caption: 'Quality Check',
      },
    ],
    features: [
      '2,400 W high-torque motor sustains clean cuts through thick-wall steel tubing',
      'Heavy cast-iron clamping vise with quick-lock lever and 45° miter fence',
      'Full hinged steel wheel guard with spindle lock for fast disc swaps',
      'Spark deflector plate and wide anti-vibration base for stable shop benches',
    ],
    specs: [
      { label: 'Model Number', value: 'PT-CM-355' },
      { label: 'Rated Input Power', value: '2,400 W' },
      { label: 'No-Load Speed', value: '3,900 RPM' },
      { label: 'Wheel Diameter', value: '355 mm (14") / 25.4 mm Bore' },
      { label: 'Voltage / Frequency', value: '220–240 V / 50–60 Hz' },
      { label: 'Net Weight', value: '16.5 kg' },
    ],
  },
];

export const CONTACT_DETAILS = {
  phone: '+1 (800) 555-0194',
  email: 'sales@toolforge.example',
  address: 'Unit 14, Westgate Industrial Estate, Chicago, IL 60609',
} as const;

export function getProductByModel(model?: string): Product {
  if (!model) return PRODUCTS[0];
  const found = PRODUCTS.find(
    (item) => item.model.toLowerCase() === model.toLowerCase(),
  );
  return found ?? PRODUCTS[0];
}

export function getRelatedProducts(model: string): Product[] {
  const preferredOrder: Record<string, string[]> = {
    'PT-DRL-850X': ['PT-RH-2600', 'PT-SD-12V', 'PT-ACC-42S'],
    'PT-AG-125PRO': ['PT-CS-190M', 'PT-WLD-200', 'PT-ACC-42S'],
    'PT-RH-2600': ['PT-DH-1500', 'PT-DRL-850X', 'PT-ACC-42S'],
    'PT-DH-1500': ['PT-RH-2600', 'PT-DRL-850X', 'PT-IW-680'],
    'PT-CS-190M': ['PT-CM-355', 'PT-AG-125PRO', 'PT-ACC-42S'],
    'PT-CM-355': ['PT-CS-190M', 'PT-AG-125PRO', 'PT-ACC-42S'],
    'PT-IW-680': ['PT-SD-12V', 'PT-AG-125PRO', 'PT-ACC-42S'],
    'PT-SD-12V': ['PT-IW-680', 'PT-DRL-850X', 'PT-ACC-42S'],
    'PT-WLD-200': ['PT-AG-125PRO', 'PT-CS-190M', 'PT-IW-680'],
    'PT-ACC-42S': ['PT-DRL-850X', 'PT-CS-190M', 'PT-AG-125PRO'],
  };
  const order = preferredOrder[model];
  if (order) {
    return order
      .map((m) => PRODUCTS.find((p) => p.model === m))
      .filter((p): p is Product => Boolean(p));
  }
  return PRODUCTS.filter((p) => p.model !== model).slice(0, 3);
}

export function getCategoryById(id: CategoryId): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  const normalized = slug.toLowerCase();
  return CATEGORIES.find((cat) => cat.slug === normalized);
}

export function getCategorySlug(id: CategoryId): string {
  return getCategoryById(id)?.slug ?? id;
}

export function productMatchesCategory(
  product: Product,
  selectedCategory: CategoryId | 'all',
): boolean {
  if (selectedCategory === 'all') return true;
  if (selectedCategory === 'blades-discs') {
    return (
      product.category === 'blades-discs' ||
      product.category === 'circular-saws' ||
      product.category === 'accessories'
    );
  }
  return product.category === selectedCategory;
}

