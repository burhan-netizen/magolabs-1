/**
 * Indian cities outside Surat that have their own "website design company in <city>" page.
 * We work with these businesses fully remotely. Kept in a file with no imports so
 * src/types.ts can use the type without a cycle.
 */
export const CITY_SLUGS = [
  'mumbai',
  'delhi',
  'bengaluru',
  'hyderabad',
  'chennai',
  'kolkata',
  'pune',
  'ahmedabad',
  'morbi',
  'vadodara',
  'rajkot',
  'jamnagar',
  'gandhinagar',
  'bhavnagar',
  'anand',
  'vapi',
  'ankleshwar',
  'bharuch',
  'khambhat',
] as const;

export type CitySlug = (typeof CITY_SLUGS)[number];
export type CityPageId = `city-${CitySlug}`;

export const CITY_PAGE_IDS = CITY_SLUGS.map((slug) => `city-${slug}` as CityPageId);

export function isCityPageId(page: string): page is CityPageId {
  return page.startsWith('city-') && (CITY_SLUGS as readonly string[]).includes(page.slice(5));
}

/** Display names, kept here (not in cities.ts) so the footer stays light. */
export const CITY_NAMES: Record<CitySlug, string> = {
  mumbai: 'Mumbai', delhi: 'Delhi', bengaluru: 'Bengaluru', hyderabad: 'Hyderabad', chennai: 'Chennai',
  kolkata: 'Kolkata', pune: 'Pune', ahmedabad: 'Ahmedabad', morbi: 'Morbi', vadodara: 'Vadodara', rajkot: 'Rajkot', jamnagar: 'Jamnagar', gandhinagar: 'Gandhinagar', bhavnagar: 'Bhavnagar', anand: 'Anand', vapi: 'Vapi', ankleshwar: 'Ankleshwar', bharuch: 'Bharuch', khambhat: 'Khambhat',
};
