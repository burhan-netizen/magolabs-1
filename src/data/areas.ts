import { AreaPageId, AreaSlug } from './areaSlugs';
import { IndustryId } from './industries';
import { getPackage } from './packages';

export interface Area {
  slug: AreaSlug;
  id: AreaPageId;
  /** How the area is written in text, e.g. "Vesu". */
  name: string;
  /** Hero intro: one or two sentences, specific to the area. */
  intro: string;
  /** Who does business here and what they need online. Unique to each area. */
  local: string[];
  /** Kinds of businesses we build for in this area, shown as chips. */
  businesses: string[];
  /** Industry pages most relevant here. */
  industries: IndustryId[];
  /** Questions specific to this area. Shared questions are added after these. */
  faqs: { question: string; answer: string }[];
  nearby: AreaSlug[];
  /** Word before the name in "website design in Vesu": roads read better with "on". */
  prep?: 'in' | 'on' | 'at';
}

/** "in Vesu", "on Ring Road", "at Majura Gate". */
export function areaIn(area: Pick<Area, 'name' | 'prep'>): string {
  return `${area.prep ?? 'in'} ${area.name}`;
}

const LAUNCH = getPackage('launch');
const GROWTH = getPackage('growth');

/** Questions every area page answers, written with the area's name. */
export function sharedAreaFaqs(area: Pick<Area, 'name' | 'prep'>): { question: string; answer: string }[] {
  const name = area.name;
  const at = areaIn(area);
  return [
    {
      question: `How much does website design cost ${at}?`,
      answer: `Our websites start from ${LAUNCH.inrLabel} for up to 5 pages, live in ${LAUNCH.days} days. Most businesses that want regular enquiries from Google choose Growth, from ${GROWTH.inrLabel}. Every package includes hosting, a CMS and a year of support, with no monthly fees.`,
    },
    {
      question: `Will you come to my office ${at}?`,
      answer: `Yes. We meet clients in person anywhere in Surat, including ${at.replace(/^(on|at) /, '')}, for the first conversation and whenever it helps. Everything else happens on call and WhatsApp, so you never wait on us.`,
    },
    {
      question: 'Do you only design the website, or help it rank too?',
      answer: 'Both. Every website comes with the on-page SEO it needs to rank, and we also offer SEO and Google Business Profile management, so you show up on Google Search and Google Maps when nearby customers look for you.',
    },
  ];
}

export const AREAS: Area[] = [
  {
    slug: 'vesu',
    id: 'area-vesu',
    name: 'Vesu',
    intro:
      'Vesu is where a lot of Surat’s newer businesses open their doors: clinics, cafes, salons, showrooms and offices serving some of the city’s busiest residential towers. We design and build websites that help them win those customers.',
    local: [
      'Vesu grew fast, and so did the competition. A new clinic, salon or restaurant here sits a few minutes from a dozen others offering the same thing, and residents choose by searching on their phone and comparing what they find. The business with the clear website, the strong Google profile and the easy WhatsApp button usually gets the call.',
      'If you are looking for the best web design agency in Vesu, look for one that plans the website around that moment: what a nearby customer searches, what they need to see to trust you, and how quickly they can book or call. That is how we build every site.',
    ],
    businesses: ['Clinics and dentists', 'Cafes and restaurants', 'Salons and spas', 'Showrooms', 'Preschools and coaching', 'CA and consultancy offices'],
    industries: ['industry-dentists', 'industry-doctors', 'industry-ca-firms', 'industry-real-estate'],
    faqs: [
      { question: 'Can you help my Vesu business show up for "near me" searches?', answer: 'Yes. "Near me" results come mostly from your Google Business Profile and how well your website backs it up. We set up both together, with your Vesu location, services and timings consistent everywhere.' },
    ],
    nearby: ['piplod', 'vip-road', 'city-light'],
  },
  {
    slug: 'adajan',
    id: 'area-adajan',
    name: 'Adajan',
    intro:
      'Adajan is one of Surat’s largest and most established neighbourhoods, full of clinics, coaching classes, shops and family businesses with loyal local customers. We build websites that help them reach the next ones.',
    local: [
      'Many Adajan businesses have served the same families for years and grew on word of mouth. Now even a referred customer checks Google before visiting, and newer residents in Pal and along LP Savani Road only know what they find online. A business without a proper website loses those customers without ever knowing it.',
      'As a web designer for Adajan businesses, we focus on the basics that win locally: a fast site that works on any phone, clear service pages, your timings and location, and WhatsApp and call buttons that make getting in touch effortless.',
    ],
    businesses: ['Clinics and hospitals', 'Coaching classes and schools', 'Retail shops', 'Restaurants', 'Builders and real estate agents', 'CA firms'],
    industries: ['industry-doctors', 'industry-dentists', 'industry-ca-firms', 'industry-real-estate'],
    faqs: [
      { question: 'We already get customers through referrals. Why do we need a website?', answer: 'Because referred customers check you on Google before they call. A good website confirms the recommendation, and it also brings in the customers who never heard of you, like new residents searching for a business near them.' },
    ],
    nearby: ['nanpura', 'athwa', 'piplod'],
  },
  {
    slug: 'piplod',
    id: 'area-piplod',
    name: 'Piplod',
    intro:
      'Piplod sits between Vesu and Athwa, with commercial complexes, hospitals, clinics and offices that serve customers from across south west Surat. We design websites that turn that traffic into enquiries.',
    local: [
      'Businesses in Piplod’s office complexes and along Dumas Road compete for customers from Vesu, City Light and Athwa at once. Their customers search widely and compare carefully, so a website has to explain clearly what you do and why you are the right choice.',
      'For Piplod clinics, consultants and service businesses, we build websites with a page for each service, credentials up front and a booking or enquiry flow that works in one tap, plus the SEO that helps you show up in searches across the surrounding areas.',
    ],
    businesses: ['Hospitals and specialist clinics', 'Consultants and CA firms', 'Showrooms and retail', 'Restaurants and cafes', 'Real estate offices'],
    industries: ['industry-doctors', 'industry-dentists', 'industry-ca-firms', 'industry-consultants'],
    faqs: [
      { question: 'Can one website bring customers from Vesu, Athwa and City Light too?', answer: 'Yes. We write your service pages and Google Business Profile so they are relevant to the areas your customers come from, not only to your street, and we track which searches bring enquiries.' },
    ],
    nearby: ['vesu', 'city-light', 'athwa'],
  },
  {
    slug: 'city-light',
    id: 'area-city-light',
    name: 'City Light',
    intro:
      'City Light is a busy mix of homes, clinics, restaurants, schools and offices. We design and build websites for City Light businesses that want more of the customers already searching nearby.',
    local: [
      'Along City Light Road and around Parle Point, small businesses serve a dense, well-off neighbourhood that does its research online first. A family choosing a doctor, a coaching class or a restaurant compares two or three options on Google before deciding.',
      'We build websites for City Light businesses that stand out in that comparison: real photos instead of stock, clear prices or packages where they help, reviews where people look for them, and WhatsApp and call buttons on every page.',
    ],
    businesses: ['Clinics and dentists', 'Restaurants and cafes', 'Coaching classes', 'Boutiques and salons', 'Offices and consultants'],
    industries: ['industry-doctors', 'industry-dentists', 'industry-consultants', 'industry-ca-firms'],
    faqs: [
      { question: 'Can you use our own photos instead of stock images?', answer: 'Yes, and we recommend it. Real photos of your place and your team build far more trust than stock images. We can guide you on what to shoot, or arrange the photos for you.' },
    ],
    nearby: ['ghod-dod-road', 'piplod', 'athwa'],
  },
  {
    slug: 'ghod-dod-road',
    prep: 'on',
    id: 'area-ghod-dod-road',
    name: 'Ghod Dod Road',
    intro:
      'Ghod Dod Road is one of Surat’s best known shopping streets, lined with showrooms, boutiques, jewellers, restaurants and clinics. We build websites that bring its customers in before they even reach the road.',
    local: [
      'Shoppers decide where to go before they leave home. They search for the boutique, the jeweller or the restaurant, look at photos and timings, and pick the one that looks right. A Ghod Dod Road business with a strong website and Google profile gets a visit; one without is just another signboard.',
      'For showrooms and retail on Ghod Dod Road, we build websites that show your range properly, with collections, photos, your location and timings, and WhatsApp enquiries that reach your staff directly. Where it makes sense, we add online ordering or catalogue pages your team can update.',
    ],
    businesses: ['Showrooms and boutiques', 'Jewellers', 'Restaurants and cafes', 'Clinics', 'Salons'],
    industries: ['industry-doctors', 'industry-dentists', 'industry-consultants'],
    faqs: [
      { question: 'Can our staff update products and offers on the website?', answer: 'Yes. Every package includes a CMS, so your team can add products, change offers and update photos without a developer.' },
    ],
    nearby: ['city-light', 'athwa', 'majura-gate'],
  },
  {
    slug: 'vip-road',
    prep: 'on',
    id: 'area-vip-road',
    name: 'VIP Road',
    intro:
      'VIP Road runs through some of Surat’s premium homes, offices, hotels and showrooms. Businesses here sell to customers with high expectations, and we design websites that meet them.',
    local: [
      'Customers along VIP Road and in nearby Althan and Bhatar judge a business by how it presents itself. A premium clinic, interior studio, hotel or real estate project with a dated or template website loses the customer before the first conversation.',
      'We design custom websites for VIP Road businesses from a blank page, never a template, with the look and copy that match the quality of the service, and the SEO and Google Business Profile setup that puts them in front of the right searches.',
    ],
    businesses: ['Premium clinics', 'Interior designers and architects', 'Hotels and banquets', 'Real estate projects', 'Showrooms'],
    industries: ['industry-real-estate', 'industry-doctors', 'industry-dentists', 'industry-consultants'],
    faqs: [
      { question: 'Do you use templates?', answer: 'No. Every website is designed from a blank page around your business and your customers, and you own it fully at the end.' },
    ],
    nearby: ['vesu', 'city-light', 'piplod'],
  },
  {
    slug: 'athwa',
    id: 'area-athwa',
    name: 'Athwa',
    intro:
      'Athwa and Athwa Lines are home to some of Surat’s longest established offices, hospitals, CA firms and professional practices. We build websites that give them the online presence their reputation deserves.',
    local: [
      'Many of Athwa’s professional firms and practices have decades of standing, but a website that was built years ago, or none at all. New clients now check a firm online before calling, and an outdated site quietly sends them elsewhere.',
      'We design websites for Athwa’s CA firms, lawyers, consultants and hospitals that are clean, credible and easy to navigate: a page for each service, profiles of the people behind the firm, and an enquiry route that reaches you directly.',
    ],
    businesses: ['CA firms', 'Law and consultancy offices', 'Hospitals and clinics', 'Corporate offices', 'Educational institutes'],
    industries: ['industry-ca-firms', 'industry-consultants', 'industry-doctors', 'industry-dentists'],
    faqs: [
      { question: 'Our firm’s website is very old. Do you rebuild existing sites?', answer: 'Yes. We rebuild from scratch, move over what is worth keeping, and set up redirects so you do not lose what the old site already ranks for.' },
    ],
    nearby: ['nanpura', 'majura-gate', 'ghod-dod-road'],
  },
  {
    slug: 'nanpura',
    id: 'area-nanpura',
    name: 'Nanpura',
    intro:
      'Nanpura is in the heart of old Surat, home to family businesses, professional offices, clinics and traders who have been part of the city for generations. We help them look as established online as they are in person.',
    local: [
      'Businesses in Nanpura and the surrounding central areas often run on long relationships and reputation. That reputation now needs a home online: when someone hears your name, they search for it, and what they find decides whether they call.',
      'We build websites for Nanpura businesses that tell your story properly, how long you have served Surat, what you do and who you do it for, with simple ways to reach you by call or WhatsApp, and the Google profile that helps people find your door.',
    ],
    businesses: ['Family-run shops and traders', 'Clinics', 'CA and law offices', 'Caterers and food businesses', 'Community organisations'],
    industries: ['industry-ca-firms', 'industry-doctors', 'industry-manufacturers'],
    faqs: [
      { question: 'We have been in business for decades. Will a website really make a difference?', answer: 'It protects what you have built. Customers and their children now search before they visit, and a business with no website or an outdated one looks smaller than it is. A good website makes your history visible.' },
    ],
    nearby: ['athwa', 'majura-gate', 'adajan'],
  },
  {
    slug: 'majura-gate',
    prep: 'at',
    id: 'area-majura-gate',
    name: 'Majura Gate',
    intro:
      'Majura Gate sits at a busy junction of hospitals, office complexes and the textile trade along Ring Road. We design and build websites for the businesses that work here.',
    local: [
      'Around Majura Gate, hospitals, diagnostic centres and clinics serve patients from all over Surat and South Gujarat, while office complexes house traders, consultants and service businesses. Their customers come from far beyond the neighbourhood and find them through Google.',
      'For Majura Gate businesses, we build websites that make it easy for someone from outside the area to understand what you offer, trust you, and find you: clear service pages, doctor or team profiles, directions, and enquiry and appointment routes that work on any phone.',
    ],
    businesses: ['Hospitals and diagnostic centres', 'Specialist clinics', 'Textile traders', 'Consultants', 'Office-based businesses'],
    industries: ['industry-doctors', 'industry-textile', 'industry-consultants', 'industry-ca-firms'],
    faqs: [
      { question: 'Our patients come from outside Surat. Can the website help them find us?', answer: 'Yes. We build pages around what patients from other towns search for, add clear directions and timings, and set up your Google Business Profile so you appear in searches from across the region.' },
    ],
    nearby: ['ring-road', 'athwa', 'nanpura'],
  },
  {
    slug: 'ring-road',
    prep: 'on',
    id: 'area-ring-road',
    name: 'Ring Road',
    intro:
      'Ring Road is the centre of Surat’s textile trade, lined with wholesale markets for sarees, dress materials and fabrics that ship across India and abroad. We build websites that bring textile traders new buyers.',
    local: [
      'A Ring Road trader’s buyers are retailers and wholesalers from other cities, and more of them now search online for suppliers before they travel or call. A trader with a proper website, a clear catalogue and WhatsApp enquiries reaches buyers that a shop in the market never would.',
      'We build websites for Ring Road textile traders and wholesalers with catalogue pages your team can update, minimum order and dispatch details, and WhatsApp enquiries that go straight to your sales team, plus the SEO that helps buyers searching for your products find you.',
    ],
    businesses: ['Saree and dress material wholesalers', 'Fabric traders', 'Textile agents', 'Embroidery and lace businesses', 'Logistics and transport'],
    industries: ['industry-textile', 'industry-manufacturers'],
    faqs: [
      { question: 'Can buyers see our catalogue and enquire on WhatsApp?', answer: 'Yes. We build catalogue pages with photos and details for each design or range, with a WhatsApp button that sends us the exact product a buyer is asking about.' },
    ],
    nearby: ['majura-gate', 'varachha', 'katargam'],
  },
  {
    slug: 'varachha',
    id: 'area-varachha',
    name: 'Varachha',
    intro:
      'Varachha is the heart of Surat’s diamond industry and one of its busiest commercial areas, full of diamond firms, jewellers, shops, clinics and coaching classes. We design websites that help them grow beyond the neighbourhood.',
    local: [
      'From diamond units to jewellery showrooms, Varachha businesses deal with buyers who expect proof before they trust. A diamond or jewellery business with a professional website, clear product pages and certifications up front looks like the established company it is.',
      'Varachha’s shops, clinics and coaching classes also serve a huge residential population that searches on mobile. We build fast, mobile-first websites for both: catalogues and enquiry forms for trade, and booking, timings and WhatsApp for local customers.',
    ],
    businesses: ['Diamond manufacturers and traders', 'Jewellers', 'Clinics and hospitals', 'Coaching classes', 'Retail shops'],
    industries: ['industry-manufacturers', 'industry-doctors', 'industry-dentists'],
    faqs: [
      { question: 'Do you build websites for diamond and jewellery businesses?', answer: 'Yes. We build product and catalogue pages, show certifications and company credentials clearly, and set up enquiry routes for trade buyers and retail customers.' },
    ],
    nearby: ['katargam', 'ring-road', 'kamrej'],
  },
  {
    slug: 'katargam',
    id: 'area-katargam',
    name: 'Katargam',
    intro:
      'Katargam is one of Surat’s big industrial and diamond areas, with diamond units, embroidery and textile workshops, manufacturers and a large residential population. We build websites for the businesses that work here.',
    local: [
      'Many Katargam manufacturers and workshops do excellent work for clients across India but have little or nothing online. When a new buyer searches for them, they find nothing, and move on to a competitor who looks more established.',
      'We build websites for Katargam manufacturers that show capacity, machinery, products and the clients you work with, with enquiry forms that reach the right person. For local shops and clinics, we build simple, fast sites that help nearby customers find and contact you.',
    ],
    businesses: ['Diamond units', 'Embroidery and textile workshops', 'Manufacturers', 'Clinics', 'Local shops'],
    industries: ['industry-manufacturers', 'industry-textile', 'industry-doctors'],
    faqs: [
      { question: 'We are a manufacturer with no website. Where do we start?', answer: 'Ask for a free website plan. We look at what buyers in your sector search for and what they need to see, and suggest the smallest website that gets you there.' },
    ],
    nearby: ['varachha', 'amroli', 'ring-road'],
  },
  {
    slug: 'amroli',
    id: 'area-amroli',
    name: 'Amroli',
    intro:
      'Amroli, north of the Tapi, is growing fast, with new homes, schools, clinics, shops and workshops opening every year. We design websites that help Amroli businesses get found by the families moving in.',
    local: [
      'New residents in Amroli and nearby Utran and Kosad do not know which local businesses to trust. They search on Google and pick from what they find. A business that shows up with a clear website, reviews and directions wins those first customers and often keeps them for years.',
      'We build fast, simple websites for Amroli businesses, with your services, timings, location and WhatsApp, and set up your Google Business Profile so you show up when someone nearby searches.',
    ],
    businesses: ['Clinics', 'Schools and coaching classes', 'Retail shops', 'Builders and real estate', 'Textile and embroidery units'],
    industries: ['industry-doctors', 'industry-real-estate', 'industry-textile'],
    faqs: [
      { question: 'We are a small local business. Is a website worth it for us?', answer: 'Yes, if it is built to bring calls. Our Launch package is designed for small businesses that need a professional presence, a Google profile that works and a simple way for customers to reach them.' },
    ],
    nearby: ['utran', 'katargam', 'varachha'],
  },
  {
    slug: 'utran',
    id: 'area-utran',
    name: 'Utran',
    intro:
      'Utran is one of Surat’s growing northern areas, with new residential projects, schools, clinics and shops. We build websites for Utran businesses and builders that want to be found first.',
    local: [
      'With new housing projects bringing in families, Utran businesses have a real chance to become the go-to name for their area. The first ones that show up properly on Google, with a website, reviews and clear directions, are the ones new residents remember.',
      'We design websites for Utran builders, clinics, schools and shops: project pages and site visit booking for real estate, booking and timings for clinics, and simple WhatsApp-first sites for local stores.',
    ],
    businesses: ['Builders and real estate projects', 'Clinics', 'Schools and preschools', 'Retail shops', 'Restaurants'],
    industries: ['industry-real-estate', 'industry-doctors', 'industry-dentists'],
    faqs: [
      { question: 'Can you build a website for our housing project in Utran?', answer: 'Yes. We build project websites with plans, amenities, location, RERA details and site visit booking, and an admin panel so you can update availability yourself.' },
    ],
    nearby: ['amroli', 'katargam', 'varachha'],
  },
  {
    slug: 'kamrej',
    id: 'area-kamrej',
    name: 'Kamrej',
    intro:
      'Kamrej, on the highway east of Surat, is home to manufacturing units, textile and processing businesses, warehouses and new residential projects. We build websites that help Kamrej businesses reach buyers far beyond the area.',
    local: [
      'Many businesses in and around Kamrej sell to buyers across India and abroad who will never visit the area. For them, the website is the factory tour: it has to show capacity, products, quality and credentials clearly enough that a buyer is ready to talk.',
      'We build websites for Kamrej manufacturers, processors and builders with product and capacity pages, certifications, enquiry forms that reach your sales team, and the SEO that helps buyers searching for your products find you, not just people who already know your name.',
    ],
    businesses: ['Manufacturers', 'Textile and processing units', 'Warehousing and logistics', 'Builders and real estate', 'Schools'],
    industries: ['industry-manufacturers', 'industry-textile', 'industry-real-estate'],
    faqs: [
      { question: 'Can a website help us win buyers from other states and abroad?', answer: 'Yes. Buyers search for the product and the city, then shortlist suppliers whose websites answer their questions. We build pages around those searches, in clear English, with the details buyers ask for before they send an enquiry.' },
    ],
    nearby: ['varachha', 'katargam', 'ring-road'],
  },
];

export function getArea(id: string): Area | undefined {
  return AREAS.find((area) => area.id === id);
}
