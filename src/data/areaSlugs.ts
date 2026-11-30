/**
 * The Surat areas that have their own "website design in <area>" page.
 * Kept in a file with no imports so src/types.ts can use the type without a cycle.
 */
export const AREA_SLUGS = [
  'vesu',
  'adajan',
  'piplod',
  'city-light',
  'ghod-dod-road',
  'vip-road',
  'athwa',
  'nanpura',
  'majura-gate',
  'ring-road',
  'varachha',
  'katargam',
  'amroli',
  'utran',
  'kamrej',
] as const;

export type AreaSlug = (typeof AREA_SLUGS)[number];
export type AreaPageId = `area-${AreaSlug}`;

export const AREA_PAGE_IDS = AREA_SLUGS.map((slug) => `area-${slug}` as AreaPageId);

export function isAreaPageId(page: string): page is AreaPageId {
  return page.startsWith('area-') && (AREA_SLUGS as readonly string[]).includes(page.slice(5));
}

/** Display names, kept here (not in areas.ts) so the footer stays light. */
export const AREA_NAMES: Record<AreaSlug, string> = {
  vesu: 'Vesu', adajan: 'Adajan', piplod: 'Piplod', 'city-light': 'City Light', 'ghod-dod-road': 'Ghod Dod Road',
  'vip-road': 'VIP Road', athwa: 'Athwa', nanpura: 'Nanpura', 'majura-gate': 'Majura Gate', 'ring-road': 'Ring Road',
  varachha: 'Varachha', katargam: 'Katargam', amroli: 'Amroli', utran: 'Utran', kamrej: 'Kamrej',
};

const ROAD_PREP: Partial<Record<AreaSlug, 'on' | 'at'>> = { 'ghod-dod-road': 'on', 'vip-road': 'on', 'ring-road': 'on', 'majura-gate': 'at' };

/** "in Vesu", "on Ring Road", "at Majura Gate". */
export function areaInBySlug(slug: AreaSlug): string {
  return `${ROAD_PREP[slug] ?? 'in'} ${AREA_NAMES[slug]}`;
}
