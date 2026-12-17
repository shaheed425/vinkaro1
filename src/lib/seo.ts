import { COMPANY } from '../data/company';

const DEFAULT_PRIMARY_DOMAIN = 'https://vinkaroindia.com';

export const PRIMARY_DOMAIN = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_PRIMARY_DOMAIN
).replace(/\/+$/, '');

export const SITE_DOMAINS = [
  'https://vinkaroindia.com',
  'https://vinkarollp.com',
  'https://vinkaro.co.in',
] as const;

export interface SitemapRoute {
  path: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: number;
}

export const SITE_ROUTES: SitemapRoute[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/infrastructure', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/steel-structures', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
];

export function buildStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': `${PRIMARY_DOMAIN}/#organization`,
        name: COMPANY.legalName,
        alternateName: COMPANY.shortName,
        description: COMPANY.roleSummary,
        url: PRIMARY_DOMAIN,
        logo: `${PRIMARY_DOMAIN}/vinkaro-logo.png`,
        image: `${PRIMARY_DOMAIN}/assets/images/hero/vinkaro-approved-hero.jpg`,
        telephone: COMPANY.contact.phone,
        email: COMPANY.contact.email,
        sameAs: [...SITE_DOMAINS],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Suit No. 93, 6th Floor, Palakats Tower, Thykoodam, Vyttila',
          addressLocality: 'Cochin',
          addressRegion: 'Kerala',
          postalCode: '682019',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'State', name: 'Kerala' },
          { '@type': 'State', name: 'Tamil Nadu' },
          { '@type': 'State', name: 'Karnataka' },
          { '@type': 'Country', name: 'India' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: COMPANY.contact.phone,
          email: COMPANY.contact.email,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Malayalam'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${PRIMARY_DOMAIN}/#website`,
        url: PRIMARY_DOMAIN,
        name: COMPANY.legalName,
        description: COMPANY.tagline,
        publisher: {
          '@id': `${PRIMARY_DOMAIN}/#organization`,
        },
      },
    ],
  };
}
