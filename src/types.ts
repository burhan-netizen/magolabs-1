import type { AreaPageId } from './data/areaSlugs';
import type { CityPageId } from './data/citySlugs';
import type { CityIndustryPageId } from './data/cityIndustrySlugs';

export type PageId =
  | AreaPageId
  | CityPageId
  | CityIndustryPageId
  | 'home'
  | 'about'
  | 'services'
  | 'service-web-design'
  | 'service-seo'
  | 'service-gbp'
  | 'service-copywriting'
  | 'service-social-media'
  | 'service-lead-generation'
  | 'service-paid-ads'
  | 'work'
  | 'work-detail'
  | 'pricing'
  | 'agencies'
  | 'industries'
  | 'industry-dentists'
  | 'industry-ca-firms'
  | 'industry-manufacturers'
  | 'industry-textile'
  | 'industry-consultants'
  | 'industry-digital-products'
  | 'industry-doctors'
  | 'industry-real-estate'
  | 'industry-hospitals'
  | 'industry-diamond-jewellery'
  | 'industry-interior-designers'
  | 'industry-solar'
  | 'industry-loan-advisors'
  | 'industry-timber-traders'
  | 'industry-ecommerce'
  | 'industry-skin-clinics'
  | 'industry-coaching'
  | 'industry-restaurants'
  | 'industry-salons'
  | 'industry-physiotherapists'
  | 'industry-gyms'
  | 'industry-ivf-centres'
  | 'industry-lawyers'
  | 'industry-tax-consultants'
  | 'industry-financial-advisors'
  | 'industry-immigration-consultants'
  | 'industry-hotels'
  | 'industry-furniture-stores'
  | 'industry-car-dealers'
  | 'industry-schools'
  | 'industry-diagnostic-labs'
  | 'industry-psychologists'
  | 'industry-dietitians'
  | 'industry-pharmacies'
  | 'industry-vet-clinics'
  | 'industry-preschools'
  | 'industry-colleges'
  | 'industry-dance-music-academies'
  | 'industry-photographers'
  | 'industry-event-planners'
  | 'industry-travel-agents'
  | 'industry-caterers'
  | 'industry-bakeries'
  | 'industry-clothing-stores'
  | 'industry-optical-shops'
  | 'industry-electronics-shops'
  | 'industry-sanitaryware-tiles-dealers'
  | 'industry-food-products'
  | 'industry-wholesalers'
  | 'insights'
  | 'insights-detail'
  | 'contact'
  | 'sitemap'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface Service {
  id: PageId;
  title: string;
  /** One-line statement of why this service matters, shown above the long description. */
  headline?: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  benefits: string[];
  features: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
  /** Main button text in the hero. Defaults to the free website audit. */
  ctaLabel?: string;
  /** Pre-filled WhatsApp message for this service. */
  whatsappText?: string;
  /** Replaces the default "How we work" note. */
  howWeWork?: string;
  /** Shown as a pricing note: services priced per client, not from a package. */
  pricingNote?: string;
  /** The page heading, written as the phrase people search for (e.g. "SEO Company in Surat").
   *  Defaults to the title. The title stays the short name used in breadcrumbs and lists. */
  h1?: string;
  /** A longer local section for the services that compete on "in Surat" searches. */
  localGuide?: {
    eyebrow: string;
    heading: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
    /** Areas of the city served, listed as plain text. */
    areas: string[];
    /** Related guides from /insights, linked by slug. */
    guides: { slug: string; label: string }[];
  };
}

export interface Industry {
  name: string;
  iconName: string;
  desc: string;
}

export interface Benefit {
  title: string;
  desc: string;
  iconName: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

/** A single client project shown on the Work page, written as a real case study
 *  (challenge -> approach -> outcome) rather than just a link-out. The 3
 *  strongest projects additionally set `business` and `build` so their card
 *  can render the fuller 5-part story (business/challenge/approach/build/outcome). */
export interface CaseStudy {
  id: string;
  clientName: string;
  /** The live site. Left out for projects with no public address to link to;
   *  those link to their case study instead. */
  url?: string;
  domain: string;
  industry: string;
  business?: string;
  challenge: string;
  approach: string;
  build?: string;
  outcome: string;
  /** Measured results after launch, shown as headline numbers on the case study. */
  results?: { value: string; label: string }[];
  scope: string[];
  accent: string;
  logoUrl?: string;
  screenshotUrl?: string;
}

/** A blog post's details from its content/insights Markdown header, as used on the Insights listing page. */
export interface BlogPostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author?: string;
  publishedDate: string;
  coverImageUrl?: string;
}

/** A single post's full content, as used on the Insights detail page. */
export interface BlogPost extends BlogPostSummary {
  bodyHtml: string;
}
