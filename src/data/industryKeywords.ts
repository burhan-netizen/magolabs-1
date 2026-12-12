import type { IndustryId } from './industries';

/**
 * How customers name each industry when they search for a web designer, used to work the
 * common search wordings ("best", "company", "agency", "web design", "website development")
 * into each industry page's title, headings and FAQs. Industries not listed here are not
 * aimed at Surat searches and keep their own wording.
 */
export const INDUSTRY_TERMS: Partial<Record<IndustryId, { term: string; service?: string }>> = {
  'industry-dentists': { term: 'Dentist' },
  'industry-ca-firms': { term: 'CA' },
  'industry-manufacturers': { term: 'Manufacturer' },
  'industry-textile': { term: 'Textile' },
  'industry-doctors': { term: 'Doctor' },
  'industry-real-estate': { term: 'Real Estate' },
  'industry-hospitals': { term: 'Hospital' },
  'industry-diamond-jewellery': { term: 'Jewellery' },
  'industry-interior-designers': { term: 'Interior Designer' },
  'industry-solar': { term: 'Solar' },
  'industry-loan-advisors': { term: 'Loan Advisor' },
  'industry-timber-traders': { term: 'Timber Trader' },
  'industry-ecommerce': { term: 'E-commerce', service: 'Website Development' },
  'industry-skin-clinics': { term: 'Skin Clinic' },
  'industry-coaching': { term: 'Coaching Institute' },
  'industry-restaurants': { term: 'Restaurant' },
  'industry-salons': { term: 'Salon' },
  'industry-physiotherapists': { term: 'Physiotherapy Clinic' },
  'industry-gyms': { term: 'Gym' },
  'industry-ivf-centres': { term: 'IVF Centre' },
  'industry-lawyers': { term: 'Lawyer' },
  'industry-tax-consultants': { term: 'Tax Consultant' },
  'industry-financial-advisors': { term: 'Financial Advisor' },
  'industry-immigration-consultants': { term: 'Immigration Consultant' },
  'industry-hotels': { term: 'Hotel' },
  'industry-furniture-stores': { term: 'Furniture Store' },
  'industry-car-dealers': { term: 'Car Dealer' },
};

/** Lower-case form for running text, keeping acronyms like CA and IVF as they are. */
export function termInText(term: string): string {
  return term.split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');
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
