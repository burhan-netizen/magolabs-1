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

/** Two questions every listed industry page answers, covering the "best / top / agency / development" searches. */
export function keywordFaqs(id: IndustryId, plural: string): { question: string; answer: string }[] {
  const entry = INDUSTRY_TERMS[id];
  if (!entry) return [];
  const t = termInText(entry.term);
  const isDev = entry.service === 'Website Development';
  return [
    {
      question: `How do I choose the best ${t} ${isDev ? 'website development' : 'website design'} company in Surat?`,
      answer: `Search for the best or top ${t} web design agency in Surat and you will find plenty of options. Ask each one three things: have they built websites for ${plural.toLowerCase()} before, is the site designed from scratch or from a template, and do they handle SEO and your Google Business Profile so the website actually brings enquiries. We design and develop every website from a blank page, include on-page SEO, and show our work and real client results before you decide.`,
    },
    isDev
      ? {
          question: `Do you design the store as well as develop it?`,
          answer: `Yes. We are a website design and development company, so the same team designs your ${t} store around how your customers shop and then builds it, fast on any phone, with a CMS your staff can use, hosting included and no monthly fees.`,
        }
      : {
          question: `Do you offer ${t} website development as well as design?`,
          answer: `Yes. We are a website design and development company, so the same team designs your ${t} website and hand-codes it, fast on any phone, with a CMS your staff can use, hosting included and no monthly fees.`,
        },
  ];
}
