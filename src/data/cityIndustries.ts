import { CitySlug } from './citySlugs';
import { CityIndustryKey, CityIndustryPageId } from './cityIndustrySlugs';

export interface CityIndustry {
  key: CityIndustryKey;
  id: CityIndustryPageId;
  city: CitySlug;
  /** Plural label for headings, e.g. "Real estate businesses". */
  label: string;
  /** Singular search term, title case, e.g. "Real Estate". */
  term: string;
  /** Every sub-type people search for, plural. */
  audience: string[];
  intro: string;
  /** The industry in this city and what that means for a website. Unique to each page. */
  local: string[];
  builds: string[];
  /** Questions specific to this industry in this city. Shared city questions are added after these. */
  faqs: { question: string; answer: string }[];
}

export const CITY_INDUSTRIES: CityIndustry[] = [
  {
    key: 'mumbai--real-estate',
    id: 'ci-mumbai--real-estate',
    city: 'mumbai',
    label: 'Real estate businesses',
    term: 'Real Estate',
    audience: ['builders', 'real estate developers', 'redevelopment developers', 'real estate agents and property dealers', 'real estate projects'],
    intro:
      'Homebuyers in Mumbai shortlist projects online long before they book a site visit. We design and build real estate websites for Mumbai builders, developers and agents that answer their questions and turn visits into site visit bookings.',
    local: [
      'A buyer in Mumbai might compare a tower in Thane, a project in Navi Mumbai, a launch in the western suburbs and a redevelopment in the island city, all in one evening on their phone. Property portals put your project next to every competitor and often send the same lead to several of them. Your own website is the one place where you control the story, show the project properly and get the enquiry directly.',
      'Mumbai buyers are also careful. They check the MahaRERA registration, compare carpet areas, look at the floor plans and read about possession timelines before they call. MahaRERA requires promotions to show the project’s registration number, the MahaRERA website address and the project QR code, so we build these into every project page and keep them easy to find. A website that answers these questions clearly is the one that gets the site visit.',
      'Many developers here run several projects at once, from new launches to society redevelopments. We build websites with a page for each project, an admin panel your sales team can use to update availability, prices and construction progress, and enquiry forms that reach the right salesperson on WhatsApp.',
    ],
    builds: [
      'Project pages with the MahaRERA number, website address and QR code',
      'Floor plans, carpet areas, amenities and location maps',
      'Site visit booking that reaches your sales team on WhatsApp',
      'Brochure downloads, with or without a short form',
      'Redevelopment pages that speak to housing societies',
      'Property listings for agents, searchable by area and budget',
      'Construction progress updates your team can post',
      'A CMS to update inventory and prices without a developer',
    ],
    faqs: [
      { question: 'Do you add the MahaRERA registration number and QR code to the website?', answer: 'Yes. Every project page shows the MahaRERA registration number, the MahaRERA website address and the project QR code clearly, as MahaRERA requires for promotions, along with carpet areas in the terms RERA uses. You confirm the details before anything goes live.' },
      { question: 'Can one website cover several projects?', answer: 'Yes. Most developer websites we plan have a main brand site with a separate page for each project, each with its own floor plans, RERA details, gallery and site visit form, so buyers and Google can find each project on its own.' },
      { question: 'We already get leads from property portals. Why do we need our own website?', answer: 'Portals show your project next to competitors and the same lead often goes to several sellers. Your own website gives buyers who search your project or brand name a place to land, captures enquiries that are only yours, and is where your Google ads and social posts can send people.' },
      { question: 'Can real estate agents in Mumbai list and update properties themselves?', answer: 'Yes. For agents and property dealers we build listing pages searchable by area, budget and configuration, and your team adds, edits and marks properties as sold through the CMS.' },
      { question: 'How do I choose the best real estate website design company in Mumbai?', answer: 'Search for the best or top real estate web design agency in Mumbai and you will find plenty. Ask each one whether they understand MahaRERA requirements, whether the site is designed from scratch or a template, and whether they handle SEO and Google Business Profile so the website actually brings enquiries. We design and develop every site from a blank page, include on-page SEO and show our work and client results before you decide.' },
    ],
  },
];

export function getCityIndustry(id: string): CityIndustry | undefined {
  return CITY_INDUSTRIES.find((ci) => ci.id === id);
}
