/**
 * City plus industry pages, e.g. /web-design/mumbai/real-estate. Each key is
 * "<city slug>--<industry slug>". Kept in a file with no imports so src/types.ts
 * can use the type without a cycle.
 */
export const CITY_INDUSTRY_KEYS = [
  'mumbai--real-estate',
  'mumbai--ca-firms',
  'mumbai--doctors',
  'mumbai--diamond-jewellery',
  'mumbai--interior-designers',
  'mumbai--restaurants',
  'mumbai--exporters',
  'mumbai--coaching',
  'delhi--coaching',
  'delhi--hospitals',
  'delhi--wholesalers',
] as const;

export type CityIndustryKey = (typeof CITY_INDUSTRY_KEYS)[number];
export type CityIndustryPageId = `ci-${CityIndustryKey}`;

export function isCityIndustryPageId(page: string): page is CityIndustryPageId {
  return page.startsWith('ci-') && (CITY_INDUSTRY_KEYS as readonly string[]).includes(page.slice(3));
}

/** "/web-design/mumbai/real-estate" for "mumbai--real-estate". */
export function cityIndustryPath(key: CityIndustryKey): string {
  const [city, industry] = key.split('--');
  return `/web-design/${city}/${industry}`;
}

/** Short names, kept here (not in cityIndustries.ts) so routes and SEO stay light. */
export const CITY_INDUSTRY_NAMES: Record<CityIndustryKey, { city: string; term: string }> = {
  'mumbai--real-estate': { city: 'Mumbai', term: 'Real Estate' },
  'mumbai--ca-firms': { city: 'Mumbai', term: 'CA Firm' },
  'mumbai--doctors': { city: 'Mumbai', term: 'Doctor' },
  'mumbai--diamond-jewellery': { city: 'Mumbai', term: 'Jewellery' },
  'mumbai--interior-designers': { city: 'Mumbai', term: 'Interior Designer' },
  'mumbai--restaurants': { city: 'Mumbai', term: 'Restaurant' },
  'mumbai--exporters': { city: 'Mumbai', term: 'Import Export' },
  'mumbai--coaching': { city: 'Mumbai', term: 'Coaching' },
  'delhi--coaching': { city: 'Delhi', term: 'Coaching' },
  'delhi--hospitals': { city: 'Delhi', term: 'Hospital' },
  'delhi--wholesalers': { city: 'Delhi', term: 'Wholesale' },
};
