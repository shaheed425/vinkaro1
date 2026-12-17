export interface InfrastructureCapability {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  isSampleVisual: boolean;
  icon: 'Shield' | 'Layers' | 'Grid' | 'Building2';
  highlights: string[];
}

export interface CoreService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  images?: string[];
  imageAlt: string;
  isSampleVisual: boolean;
  highlights: string[];
  idealFor: string[];
}

const sampleCafe = '/assets/images/sample-modular-cafe.jpg';
const sampleSteelFramework = '/assets/images/sample-steel-framework.jpg';
const sampleBasementFoundation = '/assets/images/sample-basement-foundation.jpg';
const infraPebFacility = '/assets/images/infra-peb-facility.jpg';
const serviceHomestays = '/assets/images/service-homestays.jpg';
const serviceGlamping = '/assets/images/service-glamping.jpg';
const serviceSanitation = '/assets/images/service-sanitation.jpg';
const serviceSiteOffice = '/assets/images/service-site-office.jpg';
const projectPrefabAccommodation = '/assets/images/projects/vinkaro-prefab-accommodation.jpg';
const projectCraneInstallation = '/assets/images/projects/vinkaro-crane-installation.jpg';
const projectArchedSteel = '/assets/images/projects/vinkaro-arched-steel-units.jpg';

export const INFRASTRUCTURE_CAPABILITIES: InfrastructureCapability[] = [
  {
    id: 'camp-house-infra',
    title: 'Modular Camp House & Accommodation',
    description:
      'Prefabricated modular camp houses, workforce accommodation, staff quarters, and institutional support facilities built on elevated plinths for durability and rapid deployment.',
    image: projectPrefabAccommodation,
    imageAlt: 'Prefabricated modular camp house structure on elevated steel and concrete plinths',
    isSampleVisual: false,
    icon: 'Shield',
    highlights: [
      'Modular camp houses & staff quarters',
      'Elevated plinth & structural base',
      'Insulated panels & weather-resistant roof',
      'Site, safety & durability focus',
    ],
  },
  {
    id: 'basement-foundation',
    title: 'Basement & Foundation-Related Construction',
    description:
      'Precision-planned basement and foundation works engineered to support modular superstructures, commercial facilities, and heavy structural loads.',
    image: sampleBasementFoundation,
    imageAlt: 'Reinforced concrete basement and foundation construction site',
    isSampleVisual: true,
    icon: 'Layers',
    highlights: [
      'Site-aligned foundation planning',
      'Basement structural coordination',
      'Interface readiness for modular units',
      'Quality-focused execution tracking',
    ],
  },
  {
    id: 'structural-framework',
    title: 'Structural Framework Solutions',
    description:
      'Heavy-duty prefabricated steel structural frameworks in customised dimensions designed for strength, dismantling, and multi-site reuse.',
    image: sampleSteelFramework,
    imageAlt: 'Heavy-duty prefabricated modular steel structural framework',
    isSampleVisual: true,
    icon: 'Grid',
    highlights: [
      'Customised modular steel frame sizes',
      'Dismantling and reassembly flexibility',
      'Easy transport across sites',
      'Long-term reusable structural asset',
    ],
  },
  {
    id: 'prefab-infrastructure',
    title: 'Prefabricated Infrastructure & PEB Integration',
    description:
      'Coordinating Pre-Engineered Building (PEB) systems and prefabricated unit integration for rapid, reliable commercial and institutional deployment.',
    image: infraPebFacility,
    imageAlt: 'Modern Pre-Engineered Building (PEB) institutional and commercial facility',
    isSampleVisual: true,
    icon: 'Building2',
    highlights: [
      'PEB structural system coordination',
      'Prefabricated module integration',
      'Vendor & fabricator alignment',
      'Reduced on-site disruption',
    ],
  },
];

const tinyHouse1 = '/assets/images/tiny-house-1.jpg';
const tinyHouse2 = '/assets/images/tiny-house-2.jpg';
const tinyHouse3 = '/assets/images/tiny-house-3.jpg';
const tinyHouse4 = '/assets/images/tiny-house-4.jpg';
const projectArchedPod = '/assets/images/projects/vinkaro-arched-pod-finished.jpg';

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'tiny-houses',
    number: '01',
    title: 'Tiny Houses – A Better Way to Live',
    shortDescription:
      'Smart, stylish and affordable modular homes designed for anyone seeking comfortable, independent permanent living. Your Space. Your Comfort. Your Own Way of Living.',
    fullDescription:
      'Smart, stylish and affordable modular homes designed for anyone seeking comfortable, independent permanent living. Your Space. Your Comfort. Your Own Way of Living.',
    image: tinyHouse1,
    images: [tinyHouse1, tinyHouse2, tinyHouse3, tinyHouse4, projectArchedPod],
    imageAlt: 'Smart, stylish and affordable modular tiny house for independent permanent living',
    isSampleVisual: false,
    highlights: [
      'Compact & permanent living layouts',
      'Weekend retreats & studio homes',
      'Insulated, weather-resilient construction',
      'Faster site installation',
    ],
    idealFor: ['Homeowners', 'Landowners', 'Independent living'],
  },
  {
    id: 'modular-cottages',
    number: '02',
    title: 'Prefabricated Cottages & Farmhouses',
    shortDescription:
      'Custom-designed cottages, farmhouses and holiday homes integrating structural systems, insulated panels and modern interior finishes.',
    fullDescription:
      'Custom-designed cottages, farmhouses and holiday homes integrating structural systems, insulated panels and modern interior finishes tailored to your land and lifestyle.',
    image: serviceHomestays,
    imageAlt: 'Prefabricated cottages and farmhouses with timber decks',
    isSampleVisual: false,
    highlights: [
      'Custom-designed cottages & farmhouses',
      'Structural steel & insulated panel systems',
      'Modern interior finishes',
      'Tailored exterior & deck coordination',
    ],
    idealFor: ['Estate owners', 'Private retreats', 'Holiday homes'],
  },
  {
    id: 'tourism-hospitality',
    number: '03',
    title: 'Tourism & Hospitality Developments',
    shortDescription:
      'Boutique cottages, homestays, eco-resorts, glamping units and modular villas designed to support tourism and hospitality businesses.',
    fullDescription:
      'Boutique cottages, homestays, eco-resorts, glamping units and modular villas designed to support tourism and hospitality businesses—transforming scenic plots into income-generating destinations.',
    image: serviceGlamping,
    imageAlt: 'Tourism & hospitality glamping domes and eco-resort villas',
    isSampleVisual: false,
    highlights: [
      'Boutique cottages & homestays',
      'Eco-resorts & tourism villas',
      'Glamping units & nature retreats',
      'Phased expansion capability',
    ],
    idealFor: ['Resort developers', 'Homestay operators', 'Tourism investors'],
  },
  {
    id: 'modular-cafes',
    number: '04',
    title: 'Modular Cafés & Commercial Spaces',
    shortDescription:
      'Drive-in cafés, coffee shops, food outlets, retail spaces and customised commercial establishments with efficient construction solutions.',
    fullDescription:
      'Drive-in cafés, coffee shops, food outlets, retail spaces and customised commercial establishments with efficient construction solutions engineered for fast launch and strong visual appeal.',
    image: sampleCafe,
    imageAlt: 'Modular drive-in café and commercial retail pavilion',
    isSampleVisual: true,
    highlights: [
      'Drive-in cafés & coffee shops',
      'Food outlets & retail spaces',
      'Relocatable commercial footprints',
      'Efficient, fast-track execution',
    ],
    idealFor: ['F&B brands', 'Retail entrepreneurs', 'Commercial plots'],
  },
  {
    id: 'arched-modular-cottages',
    number: '05',
    title: 'Arched Modular Cottages & Pods',
    shortDescription:
      'Factory-finished arched modular cottages and resort pods engineered for rapid crane-assisted installation, weather resilience, and immediate site readiness.',
    fullDescription:
      'Factory-finished arched modular cottages and resort pods engineered for rapid crane-assisted installation, insulated interiors, and durable steel-framed construction—ideal for resorts, homestays, and scenic retreats.',
    image: projectCraneInstallation,
    imageAlt: 'Crane lifting and site installation of an arched modular cottage unit',
    isSampleVisual: false,
    highlights: [
      'Factory-finished arched cottage units',
      'Rapid crane-assisted site installation',
      'Insulated roof & weather-resilient shell',
      'Ready for resorts, homestays & retreats',
    ],
    idealFor: ['Resort developers', 'Homestay owners', 'Farmhouse & retreat plots'],
  },
  {
    id: 'institutional-camp',
    number: '06',
    title: 'Institutional & Camp Accommodation',
    shortDescription:
      'Modular accommodation buildings, workforce housing, staff facilities, educational infrastructure and institutional buildings.',
    fullDescription:
      'Modular accommodation buildings, workforce housing, staff facilities, educational infrastructure and institutional buildings—delivered with dependable structural quality and practical layouts.',
    image: projectArchedSteel,
    imageAlt: 'Multi-unit modular camp and institutional accommodation structures',
    isSampleVisual: false,
    highlights: [
      'Modular accommodation buildings',
      'Workforce housing & staff facilities',
      'Educational infrastructure',
      'Scalable institutional buildings',
    ],
    idealFor: ['Institutions', 'Project camps', 'Educational campuses'],
  },
  {
    id: 'sanitation-facilities',
    number: '07',
    title: 'Modular Toilets & Sanitation Facilities',
    shortDescription:
      'Customised prefabricated toilet blocks, washroom units, shower facilities and integrated sanitation solutions for camps, institutions and commercial establishments.',
    fullDescription:
      'Customised prefabricated toilet blocks, washroom units, shower facilities and integrated sanitation solutions for camps, institutions and commercial establishments.',
    image: serviceSanitation,
    imageAlt: 'Modern prefabricated modular sanitation and restroom facility',
    isSampleVisual: true,
    highlights: [
      'Prefabricated toilet blocks & washrooms',
      'Shower & integrated sanitation units',
      'Easy plumbing & site hookup planning',
      'Hygienic, durable interior surfaces',
    ],
    idealFor: ['Project camps', 'Institutions', 'Public & commercial venues'],
  },
  {
    id: 'site-offices',
    number: '08',
    title: 'Site Offices & Industrial Facilities',
    shortDescription:
      'Portable site offices, workforce facilities, storage units and customised modular buildings for industrial and project locations.',
    fullDescription:
      'Portable site offices, workforce facilities, storage units and customised modular buildings for industrial and project locations—built for relocation and multi-site reusability.',
    image: serviceSiteOffice,
    imageAlt: 'Portable dark navy and white prefabricated modular site office cabin',
    isSampleVisual: true,
    highlights: [
      'Portable site offices & control rooms',
      'Workforce & storage units',
      'Customised steel & PEB buildings',
      'Relocatable across project sites',
    ],
    idealFor: ['Industrial plants', 'Infrastructure sites', 'Commercial yards'],
  },
];
