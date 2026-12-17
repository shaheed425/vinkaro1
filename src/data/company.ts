export interface SteelSpec {
  label: string;
  value: string;
  metric: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: 'Layers' | 'Handshake' | 'Boxes' | 'ShieldCheck' | 'Move' | 'TrendingUp' | 'Compass';
}

export const COMPANY = {
  legalName: 'VINKARO MODULAR INTEGRATION LLP',
  shortName: 'VINKARO',
  tagline: 'Built on Trust. Designed for Life.',
  subHeadline: 'YOUR TURNKEY PROJECT PARTNER. ONE POINT. COMPLETE SOLUTION.',
  designIntro:
    'VINKARO develops its own designs and concepts, which are manufactured and executed in collaboration with qualified manufacturers, OEM partners and specialised fabricators.',
  turnkeyLead:
    'From initial concept and planning to manufacturer integration, project coordination and execution.',
  positioning:
    'YOUR TURNKEY PROJECT PARTNER. ONE POINT. COMPLETE SOLUTION. From initial concept and planning to manufacturer integration, project coordination and execution.',
  roleSummary:
    'We specialise in planning, coordinating and delivering customised modular and prefabricated solutions for residential, commercial, tourism, hospitality and institutional applications.',
  extendedSummary:
    "From compact tiny homes and permanent living spaces to commercial buildings, hospitality facilities, camp accommodation and specialised shelters, VINKARO brings together design concepts, suitable materials, manufacturing partners and execution planning to deliver practical solutions tailored to each project's requirements.",
  commitment:
    'At VINKARO, we believe every space has a purpose and every project deserves a practical solution. Whether it is a permanent home, a tourism development, a commercial establishment or a specialised institutional facility, we bring ideas, resources and execution partners together to create spaces designed for real-world needs.',
  address: {
    lines: [
      'Suit No. 93, 6th Floor, Palakats Tower,',
      'Thykoodam, Vyttila, Ernakulam District,',
      'Cochin, Kerala – 682019',
    ],
    full: 'Suit No. 93, 6th Floor, Palakats Tower, Thykoodam, Vyttila, Ernakulam District, Cochin, Kerala – 682019',
    mapQuery:
      'Palakats+Tower+Thykoodam+Vyttila+Ernakulam+Cochin+Kerala+682019',
  },
  contact: {
    phone: '+91 97452 01515',
    phoneHref: 'tel:+919745201515',
    whatsapp: '+91 97452 01515',
    whatsappNumber: '919745201515',
    email: 'projects@vinkaroindia.com',
    emailHref: 'mailto:projects@vinkaroindia.com',
    secondaryEmail: 'vinkaroindia@gmail.com',
    secondaryEmailHref: 'mailto:vinkaroindia@gmail.com',
  },
  operatingFocus: {
    privateCommercial: {
      title: 'Private & Commercial Projects',
      regions: ['Kerala', 'Tamil Nadu', 'Karnataka'],
      description:
        'End-to-end modular planning, hospitality development, and commercial structural integration across South India.',
    },
    centralGovernment: {
      title: 'Central Government Projects',
      regions: ['Pan-India Execution'],
      description:
        'Coordinated infrastructure, basement, and heavy-duty structural framework delivery capabilities across India.',
    },
  },
  steelFramework: {
    headline: 'ONE INVESTMENT. MANY YEARS OF USE.',
    supporting:
      'Designed for durability, flexibility and the freedom to relocate whenever required.',
    specs: [
      { label: 'Dimensions', value: 'Customised', metric: 'Tailored to Project Needs' },
      { label: 'Length / Width', value: 'Flexible Span', metric: 'Site-Specific Sizing' },
      { label: 'Height', value: 'Customised', metric: 'Project-Specific Clearance' },
      { label: 'Structure', value: 'Heavy-Duty Steel', metric: 'Structural Framework' },
      { label: 'Type', value: 'Prefabricated', metric: 'Modular Structure' },
    ] satisfies SteelSpec[],
    advantages: [
      'Strong and durable construction',
      'Long service life with proper maintenance',
      'Dismantling flexibility',
      'Easy transportation',
      'Reassembly at another location',
      'Reusable at multiple locations',
      'Cost-effective long-term investment',
    ],
  },
  processSteps: [
    {
      step: '01',
      title: 'Land & Site Feasibility Assessment',
      description: 'Evaluating site conditions, access, utilities, and spatial potential.',
    },
    {
      step: '02',
      title: 'Concept Development & Space Planning',
      description: 'Structuring layouts and functional zones around project goals.',
    },
    {
      step: '03',
      title: 'Customised Design Coordination',
      description: 'Tailoring modular configurations and finishes to client requirements.',
    },
    {
      step: '04',
      title: 'OEM & Manufacturing Partner Sourcing',
      description: 'Selecting vetted fabricators and specialised modular manufacturers.',
    },
    {
      step: '05',
      title: 'Material & Specification Coordination',
      description: 'Aligning structural systems, insulated panels, and material quality.',
    },
    {
      step: '06',
      title: 'Project Planning & Execution Coordination',
      description: 'Coordinating schedules, foundations, and multi-vendor workflows.',
    },
    {
      step: '07',
      title: 'Installation & Delivery Coordination',
      description: 'Overseeing site readiness, assembly, and dependable handover.',
    },
  ] satisfies ProcessStep[],
  whyChoose: [
    {
      title: 'Customised Solutions for Different Applications',
      description:
        'Purpose-built modular systems spanning residential, commercial, tourism, hospitality, and institutional needs.',
      icon: 'Boxes',
    },
    {
      title: 'Practical & Functional Designs',
      description:
        'Thoughtful space planning focused on real-world usability, comfort, and income-generating potential.',
      icon: 'Compass',
    },
    {
      title: 'Modern Prefabrication Technologies',
      description:
        'Factory-engineered structural systems and insulated envelopes for faster, cleaner site deployment.',
      icon: 'Layers',
    },
    {
      title: 'Quality-Focused Material Selection',
      description:
        'Durable steel, insulated panels, and dependable finishes backed by our Human Life First mindset.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Efficient Project Planning',
      description:
        'Structured timelines and transparent coordination from initial feasibility through final delivery.',
      icon: 'TrendingUp',
    },
    {
      title: 'Reliable Manufacturing Partnerships',
      description:
        'Access to vetted OEMs, structural fabricators, and specialised suppliers across India.',
      icon: 'Handshake',
    },
    {
      title: 'Tailored to Site & Client Requirements',
      description:
        'Every project is adapted to terrain, operational demands, safety standards, and long-term goals.',
      icon: 'Move',
    },
  ] satisfies WhyChooseItem[],
};
