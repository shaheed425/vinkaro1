export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  type: string;
  image: string;
  isSample: boolean;
  summary: string;
  scope: string[];
}

const sampleSteelFramework = '/assets/images/sample-steel-framework.jpg';
const sampleCafe = '/assets/images/sample-modular-cafe.jpg';
const sampleEcoResort = '/assets/images/sample-eco-resort.jpg';
const vinkaroPrefabAccommodation = '/assets/images/projects/vinkaro-prefab-accommodation.jpg';
const vinkaroCraneInstallation = '/assets/images/projects/vinkaro-crane-installation.jpg';
const vinkaroArchedSteelUnits = '/assets/images/projects/vinkaro-arched-steel-units.jpg';
const vinkaroArchedPodFinished = '/assets/images/projects/vinkaro-arched-pod-finished.jpg';

export const PROJECT_CATEGORIES: string[] = [
  'All',
  'Infrastructure Projects',
  'Basement & Foundation Works',
  'Steel Structures',
  'Modular Buildings',
  'Hospitality Projects',
  'Eco Resorts & Cottages',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'vinkaro-prefab-accommodation',
    title: 'Prefabricated Modular Accommodation Unit',
    category: 'Modular Buildings',
    type: 'Defence, Security & Institutional Accommodation',
    image: vinkaroPrefabAccommodation,
    isSample: false,
    summary:
      'Prefabricated insulated modular accommodation building on elevated steel and concrete plinths, designed for durability, safety, and practical usability.',
    scope: [
      'Elevated steel-and-concrete plinth foundation',
      'Insulated wall panels & weather-resistant gable roofing',
      'Rapid site deployment for institutional establishments',
    ],
  },
  {
    id: 'vinkaro-crane-installation',
    title: 'Modular Pod Crane Lifting & Site Installation',
    category: 'Infrastructure Projects',
    type: 'Site Logistics & Modular Deployment',
    image: vinkaroCraneInstallation,
    isSample: false,
    summary:
      'Coordinated crane lifting and on-site placement of factory-fabricated arched modular units for fast, reliable execution.',
    scope: [
      'Factory-to-site transport & crane rigging',
      'Precision base alignment & anchoring',
      'Minimal on-site disruption & quick turnaround',
    ],
  },
  {
    id: 'vinkaro-arched-steel-units',
    title: 'Multi-Unit Arched Steel & Timber-Lined Modules',
    category: 'Steel Structures',
    type: 'Heavy-Duty Steel & Prefab Fabrication',
    image: vinkaroArchedSteelUnits,
    isSample: false,
    summary:
      'Series of arched steel-ribbed modular units featuring interior timber lining and weatherproof corrugated metal cladding.',
    scope: [
      'Customised steel structural ribs & framing',
      'Interior timber finish & insulated shell',
      'Scalable multi-unit hospitality or accommodation layout',
    ],
  },
  {
    id: 'vinkaro-arched-pod-finished',
    title: 'Finished Arched Modular Pod Unit',
    category: 'Eco Resorts & Cottages',
    type: 'Boutique Cottage & Retreat Pod',
    image: vinkaroArchedPodFinished,
    isSample: false,
    summary:
      'Completed arched modular pod with weather-resistant exterior cladding, solid timber entry door, and elevated steel base.',
    scope: [
      'Compact, relocatable modular footprint',
      'Durable exterior cladding & entry steps',
      'Ideal for boutique stays, eco-resorts, and retreats',
    ],
  },
  {
    id: 'concept-steel-custom',
    title: 'Customised Modular Steel Framework System',
    category: 'Steel Structures',
    type: 'Heavy-Duty Prefabricated Steel Structure',
    image: sampleSteelFramework,
    isSample: true,
    summary:
      'Reference showcase of our heavy-duty steel structural framework engineered in customised sizes for dismantling, transport, and multi-site reuse.',
    scope: [
      'Customised dimensions tailored to project requirements',
      'Dismantling and reassembly flexibility',
      'Long-term relocatable structural asset',
    ],
  },
  {
    id: 'concept-drive-in-cafe',
    title: 'Modular Drive-In Café & Commercial Pavilion Concept',
    category: 'Hospitality Projects',
    type: 'Commercial Modular Hospitality',
    image: sampleCafe,
    isSample: true,
    summary:
      'Illustrative modular hospitality concept designed for high-visibility drive-in cafés and commercial F&B outlets.',
    scope: [
      'Modular steel & glass commercial footprint',
      'Outdoor deck & drive-in lane coordination',
      'Relocatable commercial asset design',
    ],
  },
  {
    id: 'concept-eco-resort',
    title: 'Hillside Eco-Resort & Glamping Retreat Concept',
    category: 'Eco Resorts & Cottages',
    type: 'Tourism & Weekend Retreat Concept',
    image: sampleEcoResort,
    isSample: true,
    summary:
      'Illustrative eco-tourism villa and glamping concept tailored for South Indian hillside and nature-retreat terrains.',
    scope: [
      'Low-impact foundation & deck integration',
      'Modular timber-and-steel retreat units',
      'Turnkey partner coordination',
    ],
  },
];
