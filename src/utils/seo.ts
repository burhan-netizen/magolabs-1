import { INDUSTRY_TERMS, industryTitle } from '../data/industryKeywords';
import type { IndustryId } from '../data/industries';
import { PageId } from '../types';
import { AREA_SLUGS, AREA_NAMES, areaInBySlug, type AreaPageId } from '../data/areaSlugs';
import { CITY_SLUGS, CITY_NAMES, type CityPageId } from '../data/citySlugs';
import { CITY_INDUSTRY_KEYS, CITY_INDUSTRY_NAMES, type CityIndustryPageId } from '../data/cityIndustrySlugs';
import { getPathFromPage } from './pageRoutes';

export interface SEOConfig {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  /** Pixel size of ogImage, when known. Apps that show link previews can lay the
   *  card out before the image has downloaded. */
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogType?: 'website' | 'article' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image';
}

export const SEO_CONFIG_MAP: Record<PageId, SEOConfig> = {
  home: {
    title: 'Top-Rated Website Design Company in Surat | Mago Labs',
    description: 'Top-rated website design company in Surat. Custom websites, SEO and Google Maps setup that bring enquiries. One clinic went from 25 to 58 patients a day.',
    // What link previews show when the homepage is shared. Kept separate from the
    // page title above, which is written for search and must not change.
    ogTitle: 'Mago Labs | Websites that get you found, trusted and chosen',
    ogDescription: 'Custom websites that turn visitors into customers. One clinic went from 25 to 58 patients a day. Founder-led studio in Surat. Get a free website audit.',
    ogImage: 'https://www.magolabs.in/og-image-home.png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  about: {
    title: 'About Mago Labs | Founder-Led Digital Studio in Surat',
    description: 'Meet Burhan Kapasi, founder of Mago Labs in Surat. Custom websites for clinics, CA firms and manufacturers. You work directly with the founder.',
    ogTitle: 'About Mago Labs & Founder Burhan Kapasi | Surat',
    ogDescription: 'Founder-led website design and development in Surat, built around custom engineering, real conversion strategy, and direct client access.',
    ogImage: 'https://www.magolabs.in/og-image-about.jpg',
    ogType: 'profile',
    twitterCard: 'summary_large_image'
  },
  services: {
    title: 'Website, SEO & Google Business Services in Surat | Mago Labs',
    description: 'Websites are our main service: custom-designed, hand-coded and live in 5 to 28 days. SEO, Google Business Profile, copywriting and branding alongside.',
    ogTitle: 'Website, SEO & Google Business Services in Surat | Mago Labs',
    ogDescription: 'Websites are our main service: custom-designed, hand-coded and live in 5 to 28 days. SEO, Google Business Profile, copywriting and branding alongside.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-web-design': {
    title: 'Website Design Services in Surat, Custom-Coded | Mago Labs',
    description: 'Website design company in Surat building custom, hand-coded websites that bring enquiries. Published prices from ₹24,999, live in 5 to 28 days.',
    ogTitle: 'Website Design Services in Surat, Custom-Coded | Mago Labs',
    ogDescription: 'Custom-coded websites built for speed, mobile experience, and conversions, not templates.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-seo': {
    title: 'SEO Company in Surat | Local SEO Services | Mago Labs',
    description: 'Technical, on-page, and local SEO for Surat businesses, built to improve search visibility for the terms your customers actually search before they call.',
    ogTitle: 'SEO Company in Surat | Local SEO Services | Mago Labs',
    ogDescription: 'Technical, on-page, and local SEO built around real buyer search intent for Surat businesses.',
    ogImage: 'https://www.magolabs.in/og-image-seo.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-gbp': {
    title: 'Google Business Profile Optimization in Surat | Mago Labs',
    description: 'Google Business Profile setup and optimisation for Surat businesses: accurate profile, right categories, more reviews and better Google Maps visibility.',
    ogTitle: 'Google Business Profile Optimization in Surat | Mago Labs',
    ogDescription: 'Google Business Profile and Google Maps optimization for Surat businesses, built to turn nearby searches into calls.',
    ogImage: 'https://www.magolabs.in/og-image-gbp.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-copywriting': {
    title: 'Conversion Copywriting Services in Surat | Mago Labs',
    description: 'Clear, human website copy written to build trust and guide visitors toward an enquiry, without generic AI filler or corporate jargon.',
    ogTitle: 'Conversion Copywriting Services in Surat | Mago Labs',
    ogDescription: 'Human-written website copy built around real buyer psychology, not AI filler.',
    ogImage: 'https://www.magolabs.in/og-image-copywriting.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-social-media': {
    title: 'Social Media Management for Businesses | Mago Labs',
    description: 'Instagram, Facebook and LinkedIn managed for your business: content planned, designed, written and posted on schedule, with a plain-English report every month.',
    ogTitle: 'Social Media Management for Businesses | Mago Labs',
    ogDescription: 'Planned, designed and posted for you, in a voice that sounds like your business.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-lead-generation': {
    title: 'Lead Generation Services for Businesses | Mago Labs',
    description: 'Researched prospect lists, verified decision makers and personalised outreach, plus landing pages and forms that turn interest into enquiries you can follow up.',
    ogTitle: 'Lead Generation Services for Businesses | Mago Labs',
    ogDescription: 'The right prospects, the right contacts, and a message worth replying to.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'service-paid-ads': {
    title: 'Meta Ads and Google Ads Management | Mago Labs',
    description: 'Facebook, Instagram and Google ads planned, set up and managed around enquiries, not likes. Tracking set up properly and a clear report on where every rupee went.',
    ogTitle: 'Meta Ads and Google Ads Management | Mago Labs',
    ogDescription: 'Ads built around enquiries, with tracking you can trust and reports you can read.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  work: {
    title: 'Website Design Portfolio & Case Studies | Mago Labs',
    description: 'Websites Mago Labs has built for clinics, CA firms, manufacturers and more, and what changed after launch. One CA firm signed 34 new clients.',
    ogTitle: 'Website Design Portfolio & Case Studies | Mago Labs',
    ogDescription: 'Real businesses, real problems solved. See what changed for each client and why it mattered.',
    ogImage: 'https://www.magolabs.in/og-image-portfolio.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  insights: {
    title: 'Web Design, SEO & Digital Growth Insights | Mago Labs',
    description: 'Plain-English guides on website design, local SEO, and digital growth to help Surat businesses understand what actually moves the needle online.',
    ogTitle: 'Web Design, SEO & Digital Growth Insights | Mago Labs',
    ogDescription: 'Plain-English guides on website design, local SEO, and digital growth for business owners.',
    ogImage: 'https://www.magolabs.in/og-image-insights.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  // Generic fallback only , real values for each post come from content/insights and are
  // applied via updateDocumentSEO's custom* params once the post loads (see InsightDetail.tsx).
  'insights-detail': {
    title: 'Insights | Mago Labs',
    description: 'Digital growth, SEO, and web design insights from Mago Labs.',
    ogTitle: 'Insights | Mago Labs',
    ogDescription: 'Digital growth, SEO, and web design insights from Mago Labs.',
    ogImage: 'https://www.magolabs.in/og-image-insights.jpg',
    ogType: 'article',
    twitterCard: 'summary_large_image'
  },
  // Generic fallback only , real values for each case study come from getCaseStudySEO
  // (src/data/caseStudies.ts) and are applied via updateDocumentSEO's custom* params
  // once WorkDetail resolves the slug (see WorkDetail.tsx).
  'work-detail': {
    title: 'Website Design Case Study | Mago Labs',
    description: 'A real client project: the challenge, the approach, and what changed.',
    ogTitle: 'Website Design Case Study | Mago Labs',
    ogDescription: 'A real client project: the challenge, the approach, and what changed.',
    ogImage: 'https://www.magolabs.in/og-image-portfolio.jpg',
    ogType: 'article',
    twitterCard: 'summary_large_image'
  },
  pricing: {
    title: 'Website Design Pricing & Packages | Mago Labs',
    description: 'Clear website pricing from Mago Labs. Four custom packages: Launch, Growth, Scale and Commerce. Live in 5 to 28 days, with a fixed quote and no hidden fees.',
    ogTitle: 'Website Pricing | Mago Labs',
    ogDescription: 'Four custom website packages with clear starting prices. A fixed quote before any work starts.',
    ogImage: 'https://www.magolabs.in/og-image-pricing.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  industries: {
    title: 'Website Design by Industry in Surat | Mago Labs',
    description: 'Websites for dentists, doctors, hospitals, CA firms, textile, builders, jewellers, solar, coaching and more, planned around how your customers decide.',
    ogTitle: 'Website Design by Industry in Surat | Mago Labs',
    ogDescription: 'Every website planned around the questions your customers ask before they call.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  agencies: {
    title: 'White Label Web Development for Agencies | Mago Labs',
    description: 'White label website design and development for agencies. Custom, hand-coded sites built under your brand, on time, with a direct line to the founder.',
    ogTitle: 'White Label Web Development for Agencies | Mago Labs',
    ogDescription: 'Custom websites built under your agency brand. You keep the client and the credit. We do the work, quietly and on time.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-dentists': {
    title: 'Dentist Website Design & SEO in Surat | Mago Labs',
    description: 'Dentist website design and SEO in Surat: appointment booking, treatment pages and local SEO. One clinic went from 25 to 58 patients a day in two months.',
    ogTitle: 'Dentist Website Design & SEO in Surat | Mago Labs',
    ogDescription: 'A clinic website that shows your experience and makes booking easy.',
    ogImage: 'https://www.magolabs.in/og-image-dentists.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-ca-firms': {
    title: 'CA Website Design & SEO in Surat | Mago Labs',
    description: 'Website design and SEO for CA firms in Surat. Trust-focused sites with a page per service. One firm signed 34 new clients within three months of launch.',
    ogTitle: 'CA Website Design & SEO in Surat | Mago Labs',
    ogDescription: 'A website that lets prospective clients check your firm before they call.',
    ogImage: 'https://www.magolabs.in/og-image-ca-firms.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-manufacturers': {
    title: 'Manufacturer Website Design in Surat | Mago Labs',
    description: 'Website design for manufacturers and B2B suppliers in Surat: product catalogues, enquiry forms and admin panels that show buyers your real scale.',
    ogTitle: 'Manufacturer Website Design in Surat | Mago Labs',
    ogDescription: 'A website that shows buyers the real scale of your business.',
    ogImage: 'https://www.magolabs.in/og-image-manufacturers.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-textile': {
    title: 'Textile Website Design & SEO in Surat | Mago Labs',
    description: 'Website design and SEO for textile mills, processors and traders in Surat: product ranges, capacity, enquiry forms and an admin panel your team can update.',
    ogTitle: 'Textile Website Design & SEO in Surat | Mago Labs',
    ogDescription: 'A website that shows buyers the real scale of your textile business.',
    ogImage: 'https://www.magolabs.in/og-image-manufacturers.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-consultants': {
    title: 'Website Design for Consultants & Consulting Firms | Mago Labs',
    description: 'Websites for consultants and professional service firms: clear service pages, credentials up front and a booking flow that turns visitors into consultations.',
    ogTitle: 'Websites for Consultants | Mago Labs',
    ogDescription: 'A website that wins trust before the first meeting.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-digital-products': {
    title: 'Sales Pages for Coaches, Courses & Digital Products | Mago Labs',
    description: 'High-converting sales pages for coaches, course creators and digital products: copy that sells, mobile-first design and checkout in one step.',
    ogTitle: 'Sales Pages for Digital Products | Mago Labs',
    ogDescription: 'A sales page that explains, earns trust and takes the order on its own.',
    ogImage: 'https://www.magolabs.in/og-image-copywriting.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-doctors': {
    title: 'Doctor & Clinic Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for doctors and clinics in Surat: doctor profiles, specialty pages, appointment booking and Google Maps setup.',
    ogTitle: 'Doctor & Clinic Website Design in Surat | Mago Labs',
    ogDescription: 'A clinic website that shows your qualifications and makes booking easy.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-real-estate': {
    title: 'Builder & Real Estate Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for builders, developers and real estate agents in Surat: project pages, RERA details, site visit booking and brochure enquiries.',
    ogTitle: 'Builder & Real Estate Website Design in Surat | Mago Labs',
    ogDescription: 'A website that presents every project properly and books site visits.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-hospitals': {
    title: 'Hospital Website Design & SEO in Surat | Mago Labs',
    description: 'Hospital website design and SEO in Surat: a page per department, doctor profiles and OPD timings, emergency details on every page and appointment requests.',
    ogTitle: 'Hospital Website Design & SEO in Surat | Mago Labs',
    ogDescription: 'A hospital website that helps patients find the right department and reach you fast.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-diamond-jewellery': {
    title: 'Diamond & Jewellery Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for diamond manufacturers, traders and jewellery brands in Surat: collection pages, certifications up front and discreet enquiries.',
    ogTitle: 'Diamond & Jewellery Website Design in Surat | Mago Labs',
    ogDescription: 'A website that shows your goods and your standing before the first enquiry.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-interior-designers': {
    title: 'Interior Designer Website Design in Surat | Mago Labs',
    description: 'Portfolio websites for interior designers and architects in Surat: a page per project, your process, consultation booking and Google Maps setup.',
    ogTitle: 'Interior Designer Website Design in Surat | Mago Labs',
    ogDescription: 'A portfolio website that turns people who like your style into consultations.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-solar': {
    title: 'Solar Company Website Design in Surat & Gujarat | Mago Labs',
    description: 'Website design and SEO for solar companies: project pages, clear subsidy and installation steps, and quote requests for homes, businesses and industry.',
    ogTitle: 'Solar Company Website Design in Surat & Gujarat | Mago Labs',
    ogDescription: 'A solar website that shows your projects and turns research into quote requests.',
    ogImage: 'https://www.magolabs.in/og-image-manufacturers.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-loan-advisors': {
    title: 'Website Design for Loan Advisors & DSA Firms | Mago Labs',
    description: 'Websites for loan advisors and DSA firms: separate paths for borrowers and partners, EMI and eligibility calculators, and your banking experience up front.',
    ogTitle: 'Website Design for Loan Advisors & DSA Firms | Mago Labs',
    ogDescription: 'A loan advisory website that looks established from day one.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-timber-traders': {
    title: 'Website Design for Timber Traders & Importers | Mago Labs',
    description: 'Websites for timber importers and traders: a catalogue by species, size and grade, your scale up front, and enquiry forms that capture product and quantity.',
    ogTitle: 'Website Design for Timber Traders & Importers | Mago Labs',
    ogDescription: 'A timber website that shows bulk buyers your range and your scale.',
    ogImage: 'https://www.magolabs.in/og-image-manufacturers.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-ecommerce': {
    title: 'E-commerce Website Development in Surat | Mago Labs',
    description: 'Custom e-commerce websites in Surat: product and category pages, cart, checkout with UPI and cards, and an admin panel for products, stock and orders.',
    ogTitle: 'E-commerce Website Development in Surat | Mago Labs',
    ogDescription: 'A store of your own that is fast, trustworthy and easy to buy from.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-skin-clinics': {
    title: 'Skin & Hair Clinic Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for skin, hair and cosmetology clinics in Surat: treatment pages, doctor credentials, consultation booking and Google Maps.',
    ogTitle: 'Skin & Hair Clinic Website Design in Surat | Mago Labs',
    ogDescription: 'A clinic website that explains each treatment and makes booking easy.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-coaching': {
    title: 'Coaching Institute Website Design in Surat | Mago Labs',
    description: 'Websites for coaching institutes and tuition classes in Surat: course pages with fees, faculty, honest results, a refund policy and demo class booking.',
    ogTitle: 'Coaching Institute Website Design in Surat | Mago Labs',
    ogDescription: 'A coaching website that answers parents\' questions and books demo classes.',
    ogImage: 'https://www.magolabs.in/og-image-services.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-restaurants': {
    title: 'Restaurant & Cafe Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for restaurants and cafes in Surat: a menu you can update, table booking, party enquiries and direct ordering without app commission.',
    ogTitle: 'Restaurant & Cafe Website Design in Surat | Mago Labs',
    ogDescription: 'A restaurant website that shows your food and fills your tables.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-salons': {
    title: 'Salon & Spa Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for salons and spas in Surat: service and price lists, galleries of your work, bridal enquiries and appointment booking.',
    ogTitle: 'Salon & Spa Website Design in Surat | Mago Labs',
    ogDescription: 'A salon website that shows your work and fills your appointment book.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-physiotherapists': {
    title: 'Physiotherapy Clinic Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for physiotherapists in Surat: a page per condition, qualifications, home visit details and session booking by call or WhatsApp.',
    ogTitle: 'Physiotherapy Clinic Website Design in Surat | Mago Labs',
    ogDescription: 'A physio website that helps patients in pain find and book you.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-gyms': {
    title: 'Gym & Fitness Studio Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for gyms in Surat: membership plans, batch and ladies-only timings, trainer profiles, trial booking and a page for each branch.',
    ogTitle: 'Gym & Fitness Studio Website Design in Surat | Mago Labs',
    ogDescription: 'A gym website that shows your plans and timings and books trials.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-ivf-centres': {
    title: 'IVF Centre Website Design in Surat | Mago Labs',
    description: 'Website design and SEO for IVF and fertility centres in Surat: clear treatment pages, specialist profiles, private enquiries and content within the ART Act.',
    ogTitle: 'IVF Centre Website Design in Surat | Mago Labs',
    ogDescription: 'An IVF centre website couples can trust, with private enquiries.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-lawyers': {
    title: 'Lawyer & Law Firm Website Design in Surat | Mago Labs',
    description: 'Website design for lawyers and law firms in Surat: advocate profiles, practice areas, a disclaimer page and content within Bar Council of India Rule 36.',
    ogTitle: 'Lawyer & Law Firm Website Design in Surat | Mago Labs',
    ogDescription: 'An informational law firm website that stays within the BCI rules.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-immigration-consultants': {
    title: 'Immigration Consultant Website Design in Surat | Mago Labs',
    description: 'Websites for immigration and study abroad consultants in Surat: a page for each country and visa, honest registrations, no visa guarantees and local SEO.',
    ogTitle: 'Immigration Consultant Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat immigration and study abroad consultants that families trust: country pages, real credentials and no visa guarantees.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-hotels': {
    title: 'Hotel and Banquet Hall Website Design in Surat | Mago Labs',
    description: 'Websites for hotels and banquet halls in Surat: room and venue pages, direct booking, full prices with taxes, wedding enquiry forms and local SEO.',
    ogTitle: 'Hotel and Banquet Hall Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat hotels and banquet halls that win direct bookings: real rooms and venues, honest prices and event enquiries.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-furniture-stores': {
    title: 'Furniture Store Website Design in Surat | Mago Labs',
    description: 'Websites for furniture showrooms and home decor stores in Surat: catalogues with sizes, materials and prices, showroom visits, delivery areas and local SEO.',
    ogTitle: 'Furniture Store Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat furniture stores that show real pieces, honest prices and stock, and bring families into the showroom.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-schools': {
    title: 'Best School Website Development Company in Surat | Mago Labs',
    description: 'School website development in Surat: admission enquiries, FRC approved fees, CBSE and GSEB disclosures, notices, transport and photos shared with consent.',
    ogTitle: 'School Website Development in Surat | Mago Labs',
    ogDescription: 'Websites for Surat schools that answer parents, show approved fees and board disclosures, and turn admission enquiries into visits.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-psychologists': {
    title: 'Best Psychologist Website Design Company in Surat | Mago Labs',
    description: 'Websites for psychologists and counsellors in Surat: who you help, RCI registration shown correctly, private booking, online sessions and local SEO.',
    ogTitle: 'Psychologist and Counsellor Website Design in Surat | Mago Labs',
    ogDescription: 'Calm, private websites for Surat psychologists and counsellors that explain who you help, show your credentials honestly and make booking a first session easy.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-photographers': {
    title: 'Best Photographer Web Design Company in Surat | Mago Labs',
    description: 'Websites for photographers and wedding photographers in Surat: fast portfolio galleries, packages, date enquiries, private client galleries and local SEO.',
    ogTitle: 'Photographer and Wedding Photographer Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat photographers that show your best work fast on a phone and turn a couple or a brand into a booked date.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-travel-agents': {
    title: 'Best Travel Agency Web Design Company in Surat | Mago Labs',
    description: 'Websites for travel agencies and tour operators in Surat: package pages with clear prices and inclusions, fixed departures, visa pages, enquiry forms and SEO.',
    ogTitle: 'Travel Agency and Tour Operator Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat travel agencies that show real itineraries and honest prices and turn a browsing traveller into a trip enquiry.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-sanitaryware-tiles-dealers': {
    title: 'Best Tiles Showroom Web Design Company in Surat | Mago Labs',
    description: 'Websites for sanitaryware dealers and tiles showrooms in Surat: live catalogues, box calculators, brand pages, showroom visits, Google profile and SEO.',
    ogTitle: 'Sanitaryware Dealer and Tiles Showroom Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat tile and bathware dealers that show what is really on display and turn a search into a showroom visit or a quantity enquiry.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-food-products': {
    title: 'Best Food Products Web Design Company in Surat | Mago Labs',
    description: 'Websites for food products companies and namkeen manufacturers in Surat: product catalogues, FSSAI label details, distributor pages, online stores and SEO.',
    ogTitle: 'Food Products Company and Namkeen Manufacturer Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat food brands that show every product with its label facts and turn a search into a distributor enquiry, bulk order or online sale.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-wholesalers': {
    title: 'Best Wholesaler Web Design Company in Surat | Mago Labs',
    description: 'Websites for wholesalers and distributors in Surat: brand catalogues, trade logins, retailer order forms, pages for new principals, and SEO.',
    ogTitle: 'Wholesaler and Distributor Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat wholesalers and distributors that make reordering easy for retailers and show companies you can be trusted with their brand.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-electronics-shops': {
    title: 'Best Electronics Shop Web Design Company in Surat | Mago Labs',
    description: 'Websites for electronics shops and mobile shops in Surat: real stock and prices, EMI and exchange, used phones, repairs, Google profile and SEO.',
    ogTitle: 'Electronics Shop and Mobile Shop Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat electronics and mobile shops that show real stock, honest prices and EMI terms and turn an online price check into a store visit.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-optical-shops': {
    title: 'Best Optical Shop Web Design Company in Surat | Mago Labs',
    description: 'Websites for optical shops and opticians in Surat: frames and lenses with honest prices, eye test bookings, contact lenses, Google profile and SEO.',
    ogTitle: 'Optical Shop and Optician Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat optical shops and opticians that explain lenses clearly, show real frames and prices and turn a search into an eye test booking.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-clothing-stores': {
    title: 'Best Clothing Store Web Design Company in Surat | Mago Labs',
    description: 'Websites for clothing stores and boutiques in Surat: collections with prices and sizes, bridal trial bookings, online stores, Google profile and SEO.',
    ogTitle: 'Clothing Store and Boutique Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat clothing stores and boutiques that show the real collection with prices and sizes and turn a scroll into a store visit or an order.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-bakeries': {
    title: 'Best Bakery Web Design Company in Surat | Mago Labs',
    description: 'Websites for bakeries and cake shops in Surat: cake catalogues, eggless options, custom cake orders, delivery areas, FSSAI details, Google profile and SEO.',
    ogTitle: 'Bakery and Cake Shop Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat bakeries and cake shops that show real cakes with real prices, mark eggless clearly and turn a birthday plan into an order.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-caterers': {
    title: 'Best Caterer Web Design Company in Surat | Mago Labs',
    description: 'Websites for caterers and catering services in Surat: wedding, Jain and corporate menus, per plate pricing, tasting bookings, FSSAI details, enquiries and SEO.',
    ogTitle: 'Caterer and Catering Service Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat caterers that show real menus, real events and honest per plate prices, and turn a family planning a function into an enquiry.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-event-planners': {
    title: 'Best Event Planner Web Design Company in Surat | Mago Labs',
    description: 'Websites for event planners and wedding planners in Surat: event type pages, real event stories, corporate sections, date and guest count enquiries and SEO.',
    ogTitle: 'Event Planner and Wedding Planner Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat event planners that show the events you have run and turn a family or a company into a booked date.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-dance-music-academies': {
    title: 'Best Dance Academy Website Design Company in Surat | Mago Labs',
    description: 'Websites for dance academies and music classes in Surat: style and instrument pages, batch timings, fees, trial class booking, videos and local SEO.',
    ogTitle: 'Dance Academy and Music Class Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat dance academies and music classes that show styles, instruments, teachers, batch timings and how to book a trial class.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-colleges': {
    title: 'Best College Website Development Company in Surat | Mago Labs',
    description: 'College and institute websites in Surat: course pages, fees, UGC and AICTE disclosures, admission guidance, faculty profiles, enquiry forms and local SEO.',
    ogTitle: 'College and Institute Website Development in Surat | Mago Labs',
    ogDescription: 'Websites for Surat colleges and institutes that answer students and parents: courses, fees, approvals, admission steps and how to enquire.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-preschools': {
    title: 'Best Preschool Website Design Company in Surat | Mago Labs',
    description: 'Websites for preschools and play schools in Surat: class and age pages, admission steps, real photos, daycare timings, visit booking and local SEO.',
    ogTitle: 'Preschool and Play School Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat preschools and play schools that show parents your classes, ages, teachers, timings and how to book a visit.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-vet-clinics': {
    title: 'Best Vet Clinic Website Design Company in Surat | Mago Labs',
    description: 'Websites for vet clinics and pet clinics in Surat: vet profiles, timings, emergency details, appointment requests, grooming and boarding pages, and local SEO.',
    ogTitle: 'Vet Clinic and Pet Clinic Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat vet clinics and pet clinics that show your vets, hours and emergency number and stay within the veterinary code of ethics.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-pharmacies': {
    title: 'Best Pharmacy Website Design Company in Surat | Mago Labs',
    description: 'Websites for pharmacies and medical stores in Surat: store timings, delivery areas, prescription upload, licence details and local SEO within drug rules.',
    ogTitle: 'Pharmacy and Medical Store Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat pharmacies and medical stores that show timings and licence details, take prescriptions on WhatsApp and stay within drug advertising rules.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-dietitians': {
    title: 'Best Dietitian Website Design Company in Surat | Mago Labs',
    description: 'Websites for dietitians and nutritionists in Surat: specialty pages, honest credentials, online consultation booking and payment, and local SEO.',
    ogTitle: 'Dietitian and Nutritionist Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat dietitians and nutritionists that explain what you specialise in, show your qualifications honestly and let clients book and pay online.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-diagnostic-labs': {
    title: 'Best Pathology Lab Website Design Company in Surat | Mago Labs',
    description: 'Websites for pathology labs and diagnostic centres in Surat: test prices, home collection booking, report download, NABL details and local SEO.',
    ogTitle: 'Pathology Lab and Diagnostic Centre Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat labs that list every test with its price, take home collection bookings and show NABL accreditation the right way.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-car-dealers': {
    title: 'Car Dealer Website Design in Surat | Mago Labs',
    description: 'Websites for new and used car dealers in Surat: stock pages with honest prices, test drive booking, exchange enquiries, finance pages and local SEO.',
    ogTitle: 'Car Dealer Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat car dealers that show real stock with full prices and turn browsing buyers into test drives and showroom visits.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-financial-advisors': {
    title: 'Financial Advisor Website Design in Surat | Mago Labs',
    description: 'Websites for insurance agents, mutual fund distributors and investment advisers in Surat: clear service pages, registration details shown and local SEO.',
    ogTitle: 'Financial Advisor Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat insurance and financial advisors that show your registration and stay within IRDAI, SEBI and AMFI rules.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'industry-tax-consultants': {
    title: 'Tax & GST Consultant Website Design in Surat | Mago Labs',
    description: 'Website design for tax and GST consultants in Surat: a page for each service, document checklists, secure uploads, honest credentials and local SEO.',
    ogTitle: 'Tax & GST Consultant Website Design in Surat | Mago Labs',
    ogDescription: 'Websites for Surat tax and GST consultants that list each service and make sending documents easy.',
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  contact: {
    title: 'Contact Mago Labs | Free Website Audit in Surat',
    description: 'Get a free website audit from Mago Labs, Surat. Send your website address, or WhatsApp or call Burhan Kapasi directly on +91 9099245605.',
    ogTitle: 'Discuss Your Project | Mago Labs, Surat',
    ogDescription: 'Speak directly with Burhan Kapasi about your website and digital strategy. No account managers, no runaround.',
    ogImage: 'https://www.magolabs.in/og-image-contact.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  sitemap: {
    title: 'Sitemap | Mago Labs',
    description: 'Every page on the Mago Labs website: services, pricing, industries, client case studies and insights.',
    ogTitle: 'Mago Labs HTML Sitemap',
    ogDescription: 'Full layout and structure of custom-engineered website design and local search ranking services.',
    ogImage: 'https://www.magolabs.in/default-og.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  privacy: {
    title: 'Privacy Policy | Mago Labs',
    description: 'How Mago Labs collects, uses, and protects the personal information you share through our website and contact forms.',
    ogTitle: 'Privacy Policy | Mago Labs',
    ogDescription: 'How Mago Labs collects, uses, and protects your personal information.',
    ogImage: 'https://www.magolabs.in/default-og.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  terms: {
    title: 'Terms of Service | Mago Labs',
    description: 'The terms that govern using the Mago Labs website and working with us on a web design, SEO, or copywriting project.',
    ogTitle: 'Terms of Service | Mago Labs',
    ogDescription: 'The terms that govern using the Mago Labs website and working with us.',
    ogImage: 'https://www.magolabs.in/default-og.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  'not-found': {
    title: 'Page Not Found (404) | Mago Labs',
    description: 'The page you were looking for doesn\u2019t exist or may have moved. Explore our services, portfolio, or get in touch with Mago Labs.',
    ogTitle: 'Page Not Found | Mago Labs',
    ogDescription: 'The page you were looking for doesn\u2019t exist or may have moved.',
    ogImage: 'https://www.magolabs.in/default-og.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  },
  ...(Object.fromEntries(AREA_SLUGS.map((slug) => [`area-${slug}`, {
    title: `Best Website Design ${areaInBySlug(slug)}, Surat | Mago Labs`,
    description: `Looking for the best web designer ${areaInBySlug(slug)}, Surat? Mago Labs designs and builds custom websites, SEO and Google Business Profiles for ${AREA_NAMES[slug]} businesses.`,
    ogTitle: `Website Design ${areaInBySlug(slug)}, Surat | Mago Labs`,
    ogDescription: `Custom websites, SEO and Google Business Profiles for businesses ${areaInBySlug(slug)}. We come to you.`,
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image',
  } satisfies SEOConfig])) as Record<AreaPageId, SEOConfig>),
  ...(Object.fromEntries(CITY_SLUGS.map((slug) => [`city-${slug}`, {
    title: `Website Design Company in ${CITY_NAMES[slug]} | Mago Labs`,
    description: `Looking for a website design company in ${CITY_NAMES[slug]}? Mago Labs designs and builds custom websites, SEO and Google Business Profiles for ${CITY_NAMES[slug]} businesses, fully remote, from a fixed price.`,
    ogTitle: `Website Design Company in ${CITY_NAMES[slug]} | Mago Labs`,
    ogDescription: `Custom websites, SEO and Google Business Profiles for ${CITY_NAMES[slug]} businesses, built by a founder-led studio.`,
    ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image',
  } satisfies SEOConfig])) as Record<CityPageId, SEOConfig>),
  ...(Object.fromEntries(CITY_INDUSTRY_KEYS.map((key) => {
    const { city, term } = CITY_INDUSTRY_NAMES[key];
    const long = `${term} Website Design Company in ${city} | Mago Labs`;
    const title = long.length <= 60 ? long : `${term} Website Design in ${city} | Mago Labs`;
    return [`ci-${key}`, {
      title,
      description: `${term} website design and development in ${city}: project pages, enquiries and SEO built for how ${city} buyers decide. Fully remote, from a fixed price.`,
      ogTitle: title,
      ogDescription: `${term} websites, SEO and Google Business Profiles for ${city} businesses.`,
      ogImage: 'https://www.magolabs.in/og-image-web-design.jpg',
      ogType: 'website',
      twitterCard: 'summary_large_image',
    } satisfies SEOConfig];
  })) as Record<CityIndustryPageId, SEOConfig>),
};

/**
 * Dynamically updates document title, meta descriptions, and Open Graph / Twitter tags.
 */
// Industry page titles carry the wording people search with ("best", "company").
for (const [id, entry] of Object.entries(INDUSTRY_TERMS)) {
  if (!entry) continue;
  const config = SEO_CONFIG_MAP[id as IndustryId];
  if (!config) continue;
  const title = industryTitle(id as IndustryId, config.title);
  config.title = title;
  config.ogTitle = title;
}

export function updateDocumentSEO(
  pageId: PageId,
  customTitle?: string,
  customDescription?: string,
  customOgImage?: string,
  customPath?: string
): void {
  const defaultConfig = SEO_CONFIG_MAP[pageId];
  
  const finalTitle = customTitle || defaultConfig?.title || 'Mago Labs | Custom Website Design Agency';
  const finalDescription = customDescription || defaultConfig?.description || 'We build premium, custom-designed websites.';
  const finalOgTitle = customTitle || defaultConfig?.ogTitle || finalTitle;
  const finalOgDesc = customDescription || defaultConfig?.ogDescription || finalDescription;
  const finalOgImage = customOgImage || defaultConfig?.ogImage || 'https://www.magolabs.in/default-og.jpg';
  const finalOgType = defaultConfig?.ogType || 'website';
  const finalTwitterCard = defaultConfig?.twitterCard || 'summary_large_image';
  const finalPath = customPath || getPathFromPage(pageId);

  // 1. Update Document Title
  document.title = finalTitle;

  // Helper function to create/update meta tags
  const setMetaTag = (attribute: 'name' | 'property', attrVal: string, contentVal: string) => {
    let tag = document.querySelector(`meta[${attribute}="${attrVal}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attribute, attrVal);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', contentVal);
  };

  // 2. Standard Meta Description
  setMetaTag('name', 'description', finalDescription);

  // 3. Open Graph Tags
  setMetaTag('property', 'og:title', finalOgTitle);
  setMetaTag('property', 'og:description', finalOgDesc);
  setMetaTag('property', 'og:image', finalOgImage);
  // The image's size is only stated for pages that declare it, and only while the
  // page's own image is the one in use.
  const sized = !customOgImage && defaultConfig?.ogImageWidth && defaultConfig?.ogImageHeight;
  for (const [name, value] of [['og:image:width', defaultConfig?.ogImageWidth], ['og:image:height', defaultConfig?.ogImageHeight]] as const) {
    if (sized) setMetaTag('property', name, String(value));
    else document.querySelector(`meta[property="${name}"]`)?.remove();
  }
  setMetaTag('property', 'og:type', finalOgType);
  setMetaTag('property', 'og:url', `https://www.magolabs.in${finalPath}`);

  // 4. Twitter Card Tags
  setMetaTag('name', 'twitter:card', finalTwitterCard);
  setMetaTag('name', 'twitter:title', finalOgTitle);
  setMetaTag('name', 'twitter:description', finalOgDesc);
  setMetaTag('name', 'twitter:image', finalOgImage);

  // 5. Canonical URL Link Tag (skipped for 404s, a page that isn't real shouldn't claim a canonical)
  let linkCanonical = document.querySelector('link[rel="canonical"]');
  if (pageId === 'not-found') {
    linkCanonical?.remove();
  } else {
    const canonicalUrl = `https://www.magolabs.in${finalPath}`;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);
  }

  // 6. Tell search engines not to index the 404 page
  setMetaTag('name', 'robots', pageId === 'not-found' ? 'noindex, nofollow' : 'index, follow');
}

/**
 * Backward compatibility helper function
 */
export function updateSEO(title: string, description: string): void {
  document.title = title;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', description);
}

/** The page title for an Insights post. Google cuts titles at roughly 60 characters,
 *  so the brand is added only when it still fits. Long post titles stand alone. */
export function insightPageTitle(postTitle: string): string {
  const branded = `${postTitle} | Mago Labs`;
  return branded.length <= 60 ? branded : postTitle;
}

/** A meta description Google will show in full (about 160 characters). Longer text is
 *  cut at the last full sentence that fits, or failing that at a word, never mid-word. */
export function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max);
  const sentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '));
  if (sentenceEnd >= 100) return slice.slice(0, sentenceEnd + 1);
  return `${slice.slice(0, slice.lastIndexOf(' ', max - 1)).replace(/[,;:.\s]+$/, '')}…`;
}
