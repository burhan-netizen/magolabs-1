import type { IndustryId } from './industries';

/**
 * How customers name each industry when they search for a web designer, used to work the
 * common search wordings ("best", "company", "agency", "web design", "website development")
 * into each industry page's title, headings and FAQs. Industries not listed here are not
 * aimed at Surat searches and keep their own wording.
 */
export const INDUSTRY_TERMS: Partial<Record<IndustryId, { term: string; service?: string; audience: string[]; noAds?: boolean }>> = {
  'industry-dentists': { term: 'Dentist', audience: ['dentists', 'dental clinics', 'orthodontists'] },
  'industry-ca-firms': { term: 'CA', audience: ['CAs', 'chartered accountants', 'company secretaries'] },
  'industry-manufacturers': { term: 'Manufacturer', audience: ['manufacturers and manufacturing companies', 'exporters and export companies', 'engineering and fabrication companies', 'machinery manufacturers', 'chemical, plastic and packaging companies'] },
  'industry-textile': { term: 'Textile', audience: ['textile companies', 'saree and fabric manufacturers', 'yarn manufacturers', 'embroidery units', 'dyeing and printing mills'] },
  'industry-doctors': { term: 'Doctor', audience: ['doctors', 'clinics', 'paediatricians and child specialists', 'gynaecologists', 'orthopaedic and ENT doctors', 'homeopathy and ayurvedic clinics'] },
  'industry-real-estate': { term: 'Real Estate', audience: ['builders', 'real estate developers', 'real estate agents and property dealers', 'real estate projects'] },
  'industry-hospitals': { term: 'Hospital', audience: ['hospitals', 'eye hospitals and ophthalmologists'] },
  'industry-diamond-jewellery': { term: 'Jewellery', audience: ['diamond companies', 'jewellers and jewellery shops'] },
  'industry-interior-designers': { term: 'Interior Designer', audience: ['interior designers', 'architects'] },
  'industry-solar': { term: 'Solar', audience: ['solar companies', 'solar installers'] },
  'industry-loan-advisors': { term: 'Loan Advisor', audience: ['loan consultants', 'DSAs'] },
  'industry-timber-traders': { term: 'Timber Trader', audience: ['timber traders', 'trading companies'] },
  'industry-ecommerce': { term: 'E-commerce', service: 'Website Development', audience: ['e-commerce brands', 'online stores'] },
  'industry-skin-clinics': { term: 'Skin Clinic', audience: ['skin clinics', 'dermatologists', 'hair transplant clinics', 'cosmetic and plastic surgeons'] },
  'industry-coaching': { term: 'Coaching Institute', audience: ['coaching classes', 'tuition classes', 'IELTS coaching centres'] },
  'industry-restaurants': { term: 'Restaurant', audience: ['restaurants', 'cafes', 'cloud kitchens'] },
  'industry-salons': { term: 'Salon', audience: ['salons', 'beauty parlours', 'spas', 'makeup artists'] },
  'industry-physiotherapists': { term: 'Physiotherapy Clinic', audience: ['physiotherapists', 'physiotherapy clinics'] },
  'industry-gyms': { term: 'Gym', audience: ['gyms', 'yoga studios and yoga classes'] },
  'industry-ivf-centres': { term: 'IVF Centre', audience: ['IVF centres', 'fertility clinics'] },
  'industry-lawyers': { term: 'Lawyer', audience: ['lawyers', 'advocates'], noAds: true },
  'industry-tax-consultants': { term: 'Tax Consultant', audience: ['tax consultants', 'GST consultants'] },
  'industry-financial-advisors': { term: 'Financial Advisor', audience: ['financial advisors', 'mutual fund distributors', 'insurance agents and advisors'] },
  'industry-immigration-consultants': { term: 'Immigration Consultant', audience: ['immigration and visa consultants', 'study abroad and overseas education consultants'] },
  'industry-hotels': { term: 'Hotel', audience: ['hotels', 'banquet halls', 'party plots'] },
  'industry-furniture-stores': { term: 'Furniture Store', audience: ['furniture shops', 'furniture manufacturers', 'home decor stores'] },
  'industry-car-dealers': { term: 'Car Dealer', audience: ['car dealers', 'used car dealers', 'bike showrooms'] },
  'industry-schools': { term: 'School', service: 'Website Development', audience: ['schools'] },
  'industry-diagnostic-labs': { term: 'Pathology Lab', audience: ['pathology labs', 'diagnostic centres'] },
  'industry-psychologists': { term: 'Psychologist', audience: ['psychologists', 'counsellors'] },
  'industry-dietitians': { term: 'Dietitian', audience: ['dietitians', 'nutritionists'] },
  'industry-pharmacies': { term: 'Pharmacy', audience: ['pharmacies', 'medical stores'] },
  'industry-vet-clinics': { term: 'Vet Clinic', audience: ['vet clinics', 'pet clinics'] },
  'industry-preschools': { term: 'Preschool', audience: ['preschools', 'play schools'] },
  'industry-colleges': { term: 'College', service: 'Website Development', audience: ['colleges', 'institutes'] },
  'industry-dance-music-academies': { term: 'Dance Academy', audience: ['dance academies', 'music classes'] },
  'industry-photographers': { term: 'Photographer', audience: ['photographers', 'wedding photographers'] },
  'industry-event-planners': { term: 'Event Planner', audience: ['event planners', 'wedding planners'] },
  'industry-travel-agents': { term: 'Travel Agency', audience: ['travel agencies', 'tour operators'] },
  'industry-caterers': { term: 'Caterer', audience: ['caterers', 'catering services'] },
  'industry-bakeries': { term: 'Bakery', audience: ['bakeries', 'cake shops'] },
  'industry-clothing-stores': { term: 'Clothing Store', audience: ['clothing stores', 'boutiques'] },
  'industry-optical-shops': { term: 'Optical Shop', audience: ['optical shops', 'opticians'] },
  'industry-electronics-shops': { term: 'Electronics Shop', audience: ['electronics shops', 'mobile shops'] },
  'industry-sanitaryware-tiles-dealers': { term: 'Tiles Showroom', audience: ['sanitaryware dealers', 'tiles showrooms'] },
  'industry-food-products': { term: 'Food Products', audience: ['food products companies', 'namkeen manufacturers'] },
  'industry-wholesalers': { term: 'Wholesaler', audience: ['wholesalers', 'distributors'] },
};

/** Lower-case form for running text, keeping acronyms like CA and IVF as they are. */
export function termInText(term: string): string {
  return term.split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');
}

/** "a, b and c". */
export function listJoin(items: string[]): string {
  return items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/** The page title: the strongest wording that fits in 60 characters. */
export function industryTitle(id: IndustryId, fallback: string): string {
  const entry = INDUSTRY_TERMS[id];
  if (!entry) return fallback;
  const service = entry.service ?? 'Website Design';
  const short = entry.service ?? 'Web Design';
  const options = [
    `Best ${entry.term} ${service} Company in Surat | Mago Labs`,
    `Best ${entry.term} ${short} Company in Surat | Mago Labs`,
    `${entry.term} ${service} Company in Surat | Mago Labs`,
    `${entry.term} ${short} Company in Surat | Mago Labs`,
  ];
  return options.find((t) => t.length <= 60) ?? fallback;
}
