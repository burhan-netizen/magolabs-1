import { PageId } from '../types';
import { getPackage } from './packages';

export type IndustryId = 'industry-dentists' | 'industry-ca-firms' | 'industry-manufacturers' | 'industry-textile' | 'industry-consultants' | 'industry-digital-products' | 'industry-doctors' | 'industry-real-estate' | 'industry-hospitals' | 'industry-diamond-jewellery' | 'industry-interior-designers' | 'industry-solar' | 'industry-loan-advisors' | 'industry-timber-traders' | 'industry-ecommerce' | 'industry-skin-clinics' | 'industry-coaching' | 'industry-restaurants' | 'industry-salons' | 'industry-physiotherapists' | 'industry-gyms' | 'industry-ivf-centres' | 'industry-lawyers' | 'industry-tax-consultants' | 'industry-financial-advisors' | 'industry-immigration-consultants' | 'industry-hotels' | 'industry-furniture-stores' | 'industry-car-dealers' | 'industry-schools' | 'industry-diagnostic-labs' | 'industry-psychologists' | 'industry-dietitians' | 'industry-pharmacies' | 'industry-vet-clinics' | 'industry-preschools' | 'industry-colleges';

export interface Industry {
  id: IndustryId;
  /** Short name used in links and menus. */
  label: string;
  eyebrow: string;
  /** Headline, split so the last part can carry the brand highlight. */
  headline: string;
  headlineMark: string;
  intro: string;
  problems: { title: string; desc: string }[];
  builds: string[];
  /** Case study ids from src/data/caseStudies.ts. The first one leads. */
  caseIds: string[];
  faqs: { question: string; answer: string }[];
  /** Local search section: plain words on website design and SEO for this industry in Surat. */
  local?: { heading: string; paragraphs: string[] };
}

const LAUNCH = getPackage('launch');
const GROWTH = getPackage('growth');
const COMMERCE = getPackage('commerce');

const COST_ANSWER = (what: string) =>
  `Our website packages start from ${LAUNCH.inrLabel} for a ${what} with up to 5 pages, live in ${LAUNCH.days} days. Most businesses that want enquiries from Google choose Growth, from ${GROWTH.inrLabel}. Every package includes hosting, a CMS and a year of support, with no monthly fees.`;

export const INDUSTRIES: Industry[] = [
  {
    id: 'industry-dentists',
    label: 'Dentists',
    eyebrow: 'Dentist website design and SEO in Surat',
    headline: 'New patients look you up',
    headlineMark: 'before they book.',
    intro:
      'A dental clinic website has two jobs: show a new patient why they can trust you, and make booking easy. We design and build websites for dentists in Surat from scratch, with the SEO that helps nearby patients find you.',
    problems: [
      { title: 'Your experience is invisible online.', desc: 'Years of practice mean little to a new patient if there is nothing to find when they search for you.' },
      { title: 'Booking takes too many steps.', desc: 'If a patient has to hunt for your number, they book with the clinic that made it easy.' },
      { title: 'Nearby patients find other clinics first.', desc: 'People search for a dentist near them. If you do not show up, you are not considered.' },
    ],
    builds: [
      'Appointment booking built into the site',
      'Click-to-call and WhatsApp on every page',
      'Treatment pages patients can understand',
      'Doctor profile, experience and qualifications',
      'Google Maps and local SEO setup',
      'Clinic gallery and patient reviews',
    ],
    caseIds: ['drmihirshah'],
    faqs: [
      { question: 'Can patients book appointments on the website?', answer: 'Yes. We build a booking flow into the site, along with click-to-call and WhatsApp, so a patient can reach you in one tap.' },
      { question: 'Will my clinic show up on Google Maps?', answer: 'We set up local SEO on the website, and we can set up and manage your Google Business Profile too. Nobody can honestly promise a specific position, but together they give you the best chance.' },
      { question: 'How much does a dentist website cost in Surat?', answer: COST_ANSWER('dental clinic website') },
      { question: 'Do you do SEO for dentists in Surat?', answer: 'Yes. We build the website for local search from day one: a page for each treatment, your area named the way patients search, fast pages and clinic schema. Our SEO service and Google Business Profile setup take it further.' },
    ],
    local: {
      heading: 'Website design and SEO for dentists in Surat',
      paragraphs: [
        'When someone in Adajan, Vesu or Varachha searches for a dentist, Google shows them the clinics it trusts most: the ones with a clear website, a complete Google Business Profile and real reviews. A dental website built for that search is how a good clinic gets the patients it deserves.',
        'We build each dentist website around the treatments patients search for, like root canal, implants, braces and teeth whitening, with a page for each one, your clinic timings, a map and booking in one tap. Then we set up SEO and your Google Business Profile so the website and your Maps listing work together.',
        'One dental clinic we built for went from 25 to 58 patients a day within two months of launch. Results depend on the clinic, but the method is the same: be easy to find, easy to trust and easy to book.',
      ],
    },
  },
  {
    id: 'industry-ca-firms',
    label: 'CA firms',
    eyebrow: 'CA website design and SEO in Surat',
    headline: 'Clients check your firm online',
    headlineMark: 'before they call.',
    intro:
      'Even a referred client looks you up first. We build clean, trust-focused websites for CA firms in Surat that make it easy to understand your services and get in touch.',
    problems: [
      { title: 'No website means no way to check.', desc: 'A prospective client who cannot find your firm online has nothing to confirm you are the right choice.' },
      { title: 'An outdated site works against you.', desc: 'It signals the opposite of what a client wants from the firm handling their accounts.' },
      { title: 'Enquiries only come through referrals.', desc: 'People searching Google for a CA in your area never find out you exist.' },
    ],
    builds: [
      'A clear page for each area of practice',
      'Partner profiles and credentials',
      'Enquiry form and click-to-call',
      'Content structure that is easy to scan',
      'SEO foundation and local search setup',
      'Fast, mobile-first pages',
    ],
    caseIds: ['darshangalani', 'kdmayani', 'jaymehta', 'mnp'],
    faqs: [
      { question: 'Our firm has never had a website. Where do we start?', answer: 'Ask for a free website plan. Darshan Galani & Co. started with no website at all, and signed 34 new clients within three months of launch.' },
      { question: 'We already have a website. Can you rebuild it?', answer: 'Yes. Two of the CA firms we work with came to us with an existing website that was not bringing enquiries, and we rebuilt both from scratch.' },
      { question: 'How much does a CA firm website cost in Surat?', answer: COST_ANSWER('CA firm website') },
      { question: 'Does the website follow ICAI guidelines?', answer: 'We write CA firm websites to keep to the ICAI guidelines on websites: factual information about the firm, its partners and its services, with no solicitation or claims of being the best. Your firm stays responsible for the final content, so we take you through it before launch.' },
      { question: 'Do you do SEO for CA firms in Surat?', answer: 'Yes. People search for a CA for GST, income tax, audit or company registration in their area. We build a page for each service you offer and set up local SEO and your Google Business Profile so your firm shows up for those searches.' },
    ],
    local: {
      heading: 'Website design and SEO for CA firms in Surat',
      paragraphs: [
        'Business owners in Surat search for a CA for GST registration, income tax returns, audits and company formation. A CA website that explains each of these clearly, in plain words, is what turns that search into a call to your firm.',
        'We design CA websites with a page for each area of practice, partner profiles and credentials, and an enquiry form and WhatsApp that reach you directly. SEO and your Google Business Profile help your firm show up when someone nearby searches.',
        'Darshan Galani & Co. had no website at all. Within three months of launching the one we built, the firm signed 34 new clients.',
      ],
    },
  },
  {
    id: 'industry-manufacturers',
    label: 'Manufacturers and B2B suppliers',
    eyebrow: 'Manufacturer website design in Surat and across India',
    headline: 'Buyers research suppliers',
    headlineMark: 'before they commit.',
    intro:
      'A serious buyer checks you out online before the first call. We build websites that show the real scale of your business and turn that research into enquiries.',
    problems: [
      { title: 'Nothing to find during due diligence.', desc: 'A buyer who searches for you and finds nothing has no way to confirm you are an established company.' },
      { title: 'A dated website undersells you.', desc: 'It does not reflect the scale or standing your business actually has in the market.' },
      { title: 'Sales conversations have no backup.', desc: 'After a meeting or a call, there is nothing online to support what your team said.' },
    ],
    builds: [
      'Full product or service catalogue',
      'Enquiry forms that reach you directly',
      'Company profile, capacity and credentials',
      'Admin panel so your team can update content',
      'SEO foundation so buyers can find you',
      'Fast, mobile-first pages',
    ],
    caseIds: ['prabhakarprocessors', 'santoshtimbers', 'solway'],
    faqs: [
      { question: 'Can the website show our full product range?', answer: 'Yes. For Santosh Timbers we built a full product catalogue with a direct enquiry form.' },
      { question: 'Can our team update the website without a developer?', answer: 'Yes. For Prabhakar Processors we built a custom admin panel, so their team manages content on their own.' },
    ],
  },
  {
    id: 'industry-textile',
    label: 'Textile businesses',
    eyebrow: 'Textile website design and SEO in Surat',
    headline: 'Buyers check your mill online',
    headlineMark: 'before they place an order.',
    intro:
      'Surat runs on textiles, and buyers from across India and abroad now research a mill, processor or trader online before the first call. We build websites that show your range, your capacity and your standing in the market.',
    problems: [
      { title: 'Your reputation is offline only.', desc: 'Years of standing in the market mean little to a new buyer who searches for you and finds an old or empty website.' },
      { title: 'Buyers cannot see your range.', desc: 'Without clear pages for your fabrics, processes and capacity, a buyer has to call just to learn what you do, and many will not.' },
      { title: 'Updating the site needs a developer.', desc: 'When every new product or photo needs someone technical, the website stops matching the business within months.' },
    ],
    builds: [
      'Pages for each fabric, process or product range',
      'Capacity, machinery and certifications up front',
      'Enquiry forms and WhatsApp that reach your team directly',
      'Admin panel so your team can update products and photos',
      'SEO foundation so buyers searching for your products find you',
      'Fast, mobile-first pages for buyers on the move',
    ],
    caseIds: ['prabhakarprocessors'],
    faqs: [
      { question: 'Can our team update the website without a developer?', answer: 'Yes. For Prabhakar Processors, a Surat dyeing and printing mill, we built a custom admin panel so their team manages content on their own.' },
      { question: 'Can the website show our full range of fabrics and processes?', answer: 'Yes. We plan a clear page for each range or process, with photos and specifications, so a buyer understands what you do before they call.' },
      { question: 'Do you work with textile traders as well as mills?', answer: 'Yes. Mills, processors, manufacturers and traders all need the same thing from a website: to look as established online as they are in the market, and to make enquiries easy.' },
      { question: 'How much does a textile website cost in Surat?', answer: COST_ANSWER('textile business website') },
      { question: 'Do you do SEO for textile businesses?', answer: 'Yes. Buyers search for the fabric, the process and the city, like rayon fabric manufacturer Surat or digital printing mill Surat. We build pages around those searches so the right buyers find you, not just people who already know your name.' },
    ],
    local: {
      heading: 'Website design and SEO for textile businesses in Surat',
      paragraphs: [
        'Surat is the textile capital of India, and buyers know it. When a garment brand, wholesaler or exporter looks for a new supplier, they search for the fabric or process and the city, then compare the mills and traders whose websites answer their questions.',
        'We build textile websites with a page for each fabric, process or product range, your capacity, machinery and certifications up front, and enquiry forms and WhatsApp that reach your sales team. SEO makes sure those pages show up for the searches buyers actually make.',
        'Your team keeps it current through a simple admin panel, so new products and photos go live without a developer.',
      ],
    },
  },
  {
    id: 'industry-consultants',
    label: 'Consultants',
    eyebrow: 'Websites for consultants and professional services',
    headline: 'Clients judge your expertise',
    headlineMark: 'before the first meeting.',
    intro:
      'In consulting, trust is the product. We build websites that make your expertise easy to understand, put your credentials up front and move a careful visitor towards booking a consultation.',
    problems: [
      { title: 'You look smaller than you are.', desc: 'A thin or generic website makes an experienced consultant look like just another freelancer with a laptop.' },
      { title: 'Your services are hard to understand.', desc: 'If a visitor cannot tell what you do and who it is for within a few seconds, they move on to a firm that explains it better.' },
      { title: 'There is no clear next step.', desc: 'Without an obvious way to book a call, interested visitors leave and forget your name.' },
    ],
    builds: [
      'A clear page for each service you offer',
      'Founder profile, credentials and technologies',
      'Consultation booking flow and click-to-call',
      'Copy written for buyers who compare several firms',
      'SEO foundation and LinkedIn-ready link previews',
      'Fast, mobile-first pages',
    ],
    caseIds: ['astrabizz'],
    faqs: [
      { question: 'We are a small consultancy. Can our website compete with bigger firms?', answer: 'Yes. For Astrabizz Consultancy we built a site that positions a focused team as a credible digital transformation partner, so they can hold their own when pitching to bigger companies.' },
      { question: 'Will you write the content for our services?', answer: 'Yes. Conversion copywriting is part of what we do. We turn what you know into plain language a buyer understands quickly.' },
      { question: 'Can clients book a consultation on the website?', answer: 'Yes. We build a consultation booking flow, along with click-to-call and WhatsApp, so an interested visitor can reach you in one step.' },
    ],
  },
  {
    id: 'industry-digital-products',
    label: 'Coaches and digital products',
    eyebrow: 'Sales pages for coaches, courses and digital products',
    headline: 'A sales page has to sell',
    headlineMark: 'without anyone on a call.',
    intro:
      'Ebooks, guides, courses and coaching programmes are sold by the page alone. We write and build sales pages that explain the offer, earn trust and take the order, for visitors who arrive cold from social media on their phones.',
    problems: [
      { title: 'Visitors arrive cold.', desc: 'Someone tapping through from Instagram knows nothing about you. The page has to answer every question before they lose interest.' },
      { title: 'Generic copy does not convert.', desc: 'A page full of hype and vague promises reads like every other offer, and the visitor scrolls on.' },
      { title: 'Checkout loses buyers.', desc: 'Every extra step between "I want this" and "paid" costs you sales.' },
    ],
    builds: [
      'Long-form sales page written around one clear promise',
      'Free samples or previews that let the product prove itself',
      'Reviews, FAQ and guarantee where buyers look for them',
      'One-step checkout and instant delivery',
      'Brand identity if you are starting from scratch',
      'Mobile-first design for social media traffic',
    ],
    caseIds: ['momrise', 'tinyhumans'],
    faqs: [
      { question: 'Have you built sales pages for digital products before?', answer: 'Yes. Momrise and Tiny Humans, Big Feelings are our own digital product brands. We wrote, designed and built both sales pages, so we test what we recommend on our own products first.' },
      { question: 'Do you write the sales copy as well?', answer: 'Yes. On a sales page the words do most of the selling, so conversion copywriting is included, not an extra.' },
      { question: 'Can the page take payments and deliver the product?', answer: 'Yes. We set up checkout and instant delivery, so a buyer can pay and receive the product in one step.' },
    ],
  },
  {
    id: 'industry-doctors',
    label: 'Doctors and clinics',
    eyebrow: 'Doctor and clinic website design and SEO in Surat',
    headline: 'Patients search for a doctor',
    headlineMark: 'before they visit.',
    intro:
      'Most patients now look up a doctor online before the first visit. We design and build websites for doctors and clinics in Surat that show your qualifications clearly and make an appointment one tap away.',
    problems: [
      { title: 'Patients cannot check your credentials.', desc: 'Your qualifications and years of practice reassure a new patient, but only if they can find them.' },
      { title: 'Your timings and location are hard to find.', desc: 'A patient who cannot quickly see when you are available and how to reach you calls another clinic.' },
      { title: 'Nearby patients find other doctors first.', desc: 'People search for a specialist near them. If your clinic does not show up, you are not considered.' },
    ],
    builds: [
      'Appointment booking, click-to-call and WhatsApp',
      'Doctor profiles with qualifications and registration',
      'A clear page for each specialty and treatment',
      'Clinic timings, location and Google Maps',
      'Local SEO and Google Business Profile setup',
      'Fast, mobile-first pages for patients on their phones',
    ],
    caseIds: ['drmihirshah'],
    faqs: [
      { question: 'Does the website follow NMC rules on advertising?', answer: 'We keep doctor and clinic websites factual, as the NMC conduct rules expect: qualifications, registration, specialties, timings and how to reach you, with no exaggerated claims or guaranteed results. You stay responsible for the final content, so we take you through it before launch.' },
      { question: 'How much does a doctor or clinic website cost in Surat?', answer: COST_ANSWER('clinic website') },
      { question: 'Do you do SEO for doctors in Surat?', answer: 'Yes. Patients search for a specialty and an area, like skin specialist in Vesu or orthopaedic doctor in Adajan. We build pages around those searches and set up your Google Business Profile so your clinic shows up.' },
    ],
    local: {
      heading: 'Website design and SEO for doctors in Surat',
      paragraphs: [
        'Whether you run a single clinic or a group practice, patients in Surat compare doctors on Google before they book. A clear doctor website, with your qualifications, specialties, timings and location, is often what decides which clinic they call.',
        'We build clinic websites with a page for each specialty and treatment, doctor profiles, booking in one tap and Google Maps. Then we set up local SEO and your Google Business Profile so nearby patients find you first.',
        'We work with general physicians, specialists, skin and hair clinics, physiotherapists, and eye and IVF centres. For multispeciality hospitals, see our hospital website design page.',
      ],
    },
  },
  {
    id: 'industry-real-estate',
    label: 'Builders and real estate',
    eyebrow: 'Builder and real estate website design in Surat',
    headline: 'Home buyers shortlist projects',
    headlineMark: 'before they visit a site.',
    intro:
      'Buyers in Surat compare projects online long before they visit a sample flat. We design and build websites for builders, developers and real estate agents that present each project properly and turn visitors into site visits.',
    problems: [
      { title: 'Your projects live only in brochures and WhatsApp.', desc: 'A buyer who searches for your project and finds nothing official starts to doubt it.' },
      { title: 'Buyers cannot find the details they need.', desc: 'Floor plans, amenities, location and RERA details scattered across PDFs make buyers give up.' },
      { title: 'Portal leads are shared with everyone.', desc: 'Leads from property portals go to several builders at once. Enquiries from your own website come to you alone.' },
    ],
    builds: [
      'A page for each project with plans and amenities',
      'RERA registration details shown on every project',
      'Site visit booking, click-to-call and WhatsApp',
      'Location maps and nearby landmarks',
      'Brochure downloads that capture the enquiry',
      'Admin panel to add projects and update availability',
    ],
    caseIds: [],
    faqs: [
      { question: 'Will the website show RERA details for our projects?', answer: 'Yes. The RERA Act asks for the project registration number and the authority website address in project advertising, so we show both on every project page. You confirm the details before launch.' },
      { question: 'Can we add new projects ourselves?', answer: 'Yes. We build an admin panel so your team can add a new project, update plans and mark units as sold without a developer.' },
      { question: 'How much does a builder or real estate website cost in Surat?', answer: COST_ANSWER('real estate website') },
      { question: 'Do you do SEO for builders and real estate in Surat?', answer: 'Yes. Buyers search for the area and the home they want, like 3 BHK flats in Vesu or new projects in Pal. We build project and location pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for builders and real estate in Surat',
      paragraphs: [
        'From Vesu and Pal to Adajan and Dumas Road, Surat buyers research projects on Google and property portals before they visit. A builder website that shows each project clearly, with plans, amenities, location and RERA details, earns their trust before your sales team meets them.',
        'We build real estate websites for builders, developers and agents: project pages, site visit booking, brochure downloads that capture the enquiry, and an admin panel to keep availability current. SEO and your Google Business Profile help buyers find your projects by area.',
        'Every enquiry from your own website is yours alone, not shared with other builders on a portal.',
      ],
    },
  },
  {
    id: 'industry-hospitals',
    label: 'Hospitals',
    eyebrow: 'Hospital website design and SEO in Surat',
    headline: 'Patients compare hospitals',
    headlineMark: 'before they walk in.',
    intro:
      'Before a planned surgery, a delivery or a specialist consultation, patients and their families look a hospital up online. We build hospital websites that show your departments, doctors and facilities clearly and make an appointment or an emergency call one tap away.',
    problems: [
      { title: 'Families cannot find the right department.', desc: 'A long, cluttered site makes a worried family hunt for the specialty they need, and many call another hospital instead.' },
      { title: 'Your doctors and facilities do not show.', desc: 'Consultants, equipment, accreditations and insurance tie-ups are why patients choose a hospital, and most hospital websites bury them.' },
      { title: 'Emergency and contact details are hard to reach.', desc: 'In an urgent moment, the emergency number and directions have to be visible on every page, especially on a phone.' },
    ],
    builds: [
      'A page for each department and specialty',
      'Doctor profiles with qualifications, registration and OPD timings',
      'Emergency number, directions and Google Maps on every page',
      'Appointment requests, click-to-call and WhatsApp',
      'Facilities, accreditations, and insurance and TPA tie-ups up front',
      'Admin panel so your team can update doctors and timings',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can each department have its own page?', answer: 'Yes. We give every department and specialty its own page, with the doctors who practise there, the treatments offered and a way to book. It helps patients find what they need, and it helps those pages show up on Google.' },
      { question: 'Can our team update doctor timings without a developer?', answer: 'Yes. We build an admin panel so your team can add a doctor, change OPD timings or update a department page themselves.' },
      { question: 'Does the website follow NMC rules on advertising?', answer: 'We keep hospital websites factual, as the NMC conduct rules expect for doctors: qualifications, registration, specialties, timings and how to reach you, with no exaggerated claims or guaranteed results. You confirm the final content before launch.' },
      { question: 'Can we show our accreditations and insurance tie-ups?', answer: 'Yes. Accreditations such as NABH, and the insurance companies and TPAs you work with, get a clear place on the site, so patients can check them before they come in. You confirm every detail before launch.' },
      { question: 'How much does a hospital website cost in Surat?', answer: COST_ANSWER('hospital website') },
      { question: 'Do you do SEO for hospitals in Surat?', answer: 'Yes. Patients search for the treatment and the area, like maternity hospital in Adajan or orthopaedic hospital in Surat. We build department pages around those searches and set up your Google Business Profile so your hospital shows up.' },
    ],
    local: {
      heading: 'Website design and SEO for hospitals in Surat',
      paragraphs: [
        'From Athwa and Majura Gate to Adajan, Vesu and Varachha, Surat has hospitals for every specialty, and patients compare them on Google before they choose. The hospital whose website answers their questions clearly is often the one they call.',
        'We build hospital websites with a page for each department, doctor profiles and OPD timings, facilities and accreditations up front, and the emergency number and directions on every page.',
        'Local SEO and your Google Business Profile help patients across Surat find the right department when they search.',
      ],
    },
  },
  {
    id: 'industry-diamond-jewellery',
    label: 'Diamond and jewellery businesses',
    eyebrow: 'Diamond and jewellery website design in Surat',
    headline: 'Buyers check your name online',
    headlineMark: 'before they trust you with an order.',
    intro:
      'Surat cuts and polishes most of the world\'s diamonds, and trade buyers, retailers and jewellery customers now look a business up before they send an enquiry. We build websites that present your goods properly, show your certifications and make a discreet enquiry easy.',
    problems: [
      { title: 'Your standing does not show online.', desc: 'A business with decades in the trade can look like a newcomer if the website is old, thin or missing.' },
      { title: 'Photos do not do the goods justice.', desc: 'Dull or slow images make fine work look ordinary, and a buyer moves on to a supplier whose site looks the part.' },
      { title: 'Buyers cannot see what proves quality.', desc: 'Certification labs, hallmarking and your process reassure a buyer, but only if the website puts them where they look.' },
    ],
    builds: [
      'Collection and product pages with sharp, fast-loading photos',
      'Certification, hallmarking and process details up front',
      'Discreet enquiry options: call, WhatsApp and a short form',
      'Separate paths for trade buyers and retail customers',
      'Admin panel so your team can add pieces and photos',
      'SEO foundation so buyers searching for what you make find you',
    ],
    caseIds: [],
    faqs: [
      { question: 'Do you build websites for diamond manufacturers and traders, or only jewellery shops?', answer: 'Both. A manufacturer or trader needs a site that earns the trust of trade buyers and makes it easy to request stock or a meeting. A jewellery brand or showroom needs collection pages and an easy way to enquire or visit. We plan the site around who buys from you.' },
      { question: 'Can we show our certifications and hallmarking on the website?', answer: 'Yes. We give certifications, the labs you work with and hallmarking details a clear place on the site, so a buyer can check them before they enquire. You confirm every detail before launch.' },
      { question: 'Can the website sell jewellery online?', answer: 'Yes. Our Commerce package is built for online sales. Many jewellery businesses start with collection pages and enquiries, and add online sales once they know which pieces sell.' },
      { question: 'How much does a diamond or jewellery website cost in Surat?', answer: COST_ANSWER('diamond or jewellery website') },
      { question: 'Do you do SEO for diamond and jewellery businesses?', answer: 'Yes. Buyers search for the product and the place, like lab grown diamond manufacturer Surat or diamond jewellery showroom in Surat. We build pages around those searches and set up your Google Business Profile so nearby customers find your showroom.' },
    ],
    local: {
      heading: 'Website design and SEO for diamond and jewellery businesses in Surat',
      paragraphs: [
        'From Varachha and Mahidharpura to Katargam and the Surat Diamond Bourse, the city\'s diamond trade runs on reputation. A buyer who has not met you yet looks you up first, and the website is often the first thing they judge.',
        'We build diamond and jewellery websites with collection and product pages, certification and hallmarking details where buyers look for them, and discreet ways to enquire by call, WhatsApp or a short form. Trade buyers and retail customers each get a clear path.',
        'An admin panel keeps the site current as stock changes, and SEO and your Google Business Profile help buyers find you when they search.',
      ],
    },
  },
  {
    id: 'industry-interior-designers',
    label: 'Interior designers and architects',
    eyebrow: 'Interior designer website design in Surat',
    headline: 'Clients choose a designer',
    headlineMark: 'from the portfolio they can see.',
    intro:
      'Before a homeowner or business calls an interior designer or architect, they look through the work. We build portfolio websites that show your projects well, explain how you work and turn a visitor who likes your style into a consultation.',
    problems: [
      { title: 'Your best work is buried in Instagram.', desc: 'A feed mixes everything together. A client looking for a kitchen or an office has to scroll to find the project that would convince them.' },
      { title: 'Clients cannot tell how you work.', desc: 'Without your process, timelines and what you handle, a client is unsure what hiring you involves and puts off the call.' },
      { title: 'Nearby clients find other studios first.', desc: 'People search for an interior designer in their area. If your studio does not show up on Google, you are not considered.' },
    ],
    builds: [
      'A page for each project, with photos and the brief behind it',
      'Portfolio filtered by type: homes, offices, shops, restaurants',
      'Your process, services and what a project involves',
      'Consultation booking, call and WhatsApp on every page',
      'Admin panel so you can add new projects yourself',
      'SEO and Google Business Profile so nearby clients find you',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can we add new projects to the website ourselves?', answer: 'Yes. We build an admin panel so you can add a project, its photos and a short description without a developer.' },
      { question: 'We already post on Instagram. Do we need a website?', answer: 'Instagram shows your latest posts. A website lets a client find the exact kind of project they want, understand your process and contact you, and it can show up on Google when someone searches for an interior designer in their area.' },
      { question: 'Do you build websites for architects too?', answer: 'Yes. Architects and interior designers both need a strong portfolio, a clear account of how they work and an easy way to start a conversation. We plan the site around the kind of projects you want more of.' },
      { question: 'How much does an interior designer website cost in Surat?', answer: COST_ANSWER('portfolio website') },
      { question: 'Do you do SEO for interior designers?', answer: 'Yes. Clients search for the service and the area, like interior designer in Vesu or office interior designer Surat. We build pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for interior designers in Surat',
      paragraphs: [
        'New homes in Vesu, Pal and Adajan, offices along Ring Road and showrooms across the city all start with someone looking for a designer they can trust. Most of them look through portfolios online before they call anyone.',
        'We build interior design and architecture websites with a page for each project, a portfolio sorted by the kind of work, your process laid out simply, and call, WhatsApp and consultation booking on every page.',
        'SEO and your Google Business Profile help clients in your part of Surat find your studio when they search.',
      ],
    },
  },
  {
    id: 'industry-solar',
    label: 'Solar companies',
    eyebrow: 'Solar company website design in Surat and Gujarat',
    headline: 'Solar buyers compare installers',
    headlineMark: 'before they ask for a quote.',
    intro:
      'Homeowners, factories and corporate buyers research a solar company online before they invite a site survey. We build websites that show your projects, explain the process and subsidies clearly and turn that research into quote requests.',
    problems: [
      { title: 'Buyers cannot see your track record.', desc: 'Installed capacity, past projects and the brands you use are what convince a buyer, and most solar websites hide them or leave them out.' },
      { title: 'Subsidies and process confuse people.', desc: 'A homeowner unsure how the subsidy or the approval works puts off the decision, or calls the installer who explained it clearly.' },
      { title: 'Quote requests are hard to make.', desc: 'If asking for a quote means hunting for a phone number, many visitors leave before they ask.' },
    ],
    builds: [
      'Project pages with capacity, location and photos',
      'Separate pages for homes, businesses and industry',
      'Clear steps for the survey, installation and subsidy process',
      'Quote request form, call and WhatsApp on every page',
      'Brands, warranties and certifications up front',
      'SEO and Google Business Profile so local buyers find you',
    ],
    caseIds: ['solway'],
    faqs: [
      { question: 'Have you built websites for solar companies before?', answer: 'Yes. We built the website for SolWay Energies, a solar and B2B energy distributor, around the proof corporate buyers look for before they trust a new supplier.' },
      { question: 'Can the website explain the rooftop solar subsidy?', answer: 'Yes. We can add a clear page on how the subsidy and the approval process work, linking to the official government portal for the current rules. You confirm the details before launch, and we keep the wording in line with the official source.' },
      { question: 'Can homeowners and businesses get separate information?', answer: 'Yes. A homeowner and a factory owner ask different questions, so we give each their own page and their own quote request.' },
      { question: 'How much does a solar company website cost?', answer: COST_ANSWER('solar company website') },
      { question: 'Do you do SEO for solar companies?', answer: 'Yes. Buyers search for the service and the place, like rooftop solar installer Surat or solar EPC company Gujarat. We build pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for solar companies in Surat and Gujarat',
      paragraphs: [
        'Gujarat is one of India\'s busiest solar markets, and Surat homeowners, textile units and factories all compare installers before they sign. A website that shows real projects and explains the process plainly wins that comparison.',
        'We build solar websites with project pages, separate sections for homes and businesses, the survey, installation and subsidy steps laid out simply, and a quote request on every page.',
        'SEO and your Google Business Profile help buyers in Surat and across Gujarat find you when they search for an installer.',
      ],
    },
  },
  {
    id: 'industry-loan-advisors',
    label: 'Loan advisors and DSA firms',
    eyebrow: 'Website design for loan advisors and DSA firms',
    headline: 'Borrowers check an advisor',
    headlineMark: 'before they share their numbers.',
    intro:
      'A borrower is careful about who sees their finances, and a lender or partner checks you out before working with you. We build websites for loan advisors, DSA firms and debt syndicators that look established and give every visitor a clear next step.',
    problems: [
      { title: 'Every advisor looks the same.', desc: 'Generic loan sites with stock photos and long lists of products give a borrower no reason to choose you.' },
      { title: 'Borrowers and partners get one muddled path.', desc: 'A borrower needs funding and a DSA partner wants to send you business. When the site speaks to both at once, it convinces neither.' },
      { title: 'Your experience does not show.', desc: 'Years inside banks and NBFCs is your strongest selling point, and most advisory websites barely mention it.' },
    ],
    builds: [
      'Separate enquiry paths for borrowers and partners',
      'EMI and eligibility calculators',
      'Directors and team section that shows your banking experience',
      'A clear page for each loan type you arrange',
      'WhatsApp shortcut and click-to-call',
      'Fast, premium pages that look established from day one',
    ],
    caseIds: ['centurion'],
    faqs: [
      { question: 'Have you built websites for loan advisory firms before?', answer: 'Yes. We built the website for Centurion Strategic Ventures, a loan advisory and debt syndication firm, with separate enquiry flows for borrowers and partners, EMI and eligibility calculators and a directors section.' },
      { question: 'Can the website have EMI and eligibility calculators?', answer: 'Yes. Calculators let a borrower check their numbers before they call, which brings you better prepared enquiries.' },
      { question: 'Can we list the banks and NBFCs we work with?', answer: 'Yes, where you have their permission to use their names and logos. You confirm the list before launch.' },
      { question: 'How much does a loan advisor website cost?', answer: COST_ANSWER('loan advisory website') },
      { question: 'Do you do SEO for loan advisors?', answer: 'Yes. Borrowers search for the loan and the place, like business loan consultant Surat or home loan advisor near me. We build a page for each loan type around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for loan advisors in Surat and Gujarat',
      paragraphs: [
        'Surat\'s traders, manufacturers and home buyers borrow constantly, and many of them look for an advisor online before they speak to their bank. The advisor who looks established and explains things plainly gets the call.',
        'We build loan advisory websites with a page for each loan type, calculators that let a borrower check their numbers, separate paths for borrowers and DSA partners, and your team\'s experience up front.',
        'SEO and your Google Business Profile help borrowers in Surat and across Gujarat find you when they search.',
      ],
    },
  },
  {
    id: 'industry-timber-traders',
    label: 'Timber traders and importers',
    eyebrow: 'Website design for timber traders and importers',
    headline: 'Bulk buyers check a supplier',
    headlineMark: 'before they pick up the phone.',
    intro:
      'Contractors, furniture makers and builders buying timber in bulk want to know they are dealing with a real, established company. We build websites for timber importers and traders that show your range and your scale and make a bulk enquiry easy.',
    problems: [
      { title: 'Buyers find nothing to confirm your scale.', desc: 'A business built on years of relationships can look like a small yard if there is no website to show what it really handles.' },
      { title: 'Your range is hard to see.', desc: 'Without a page for each species, size and grade, a buyer has to call just to find out whether you stock what they need.' },
      { title: 'Enquiries come in without the details.', desc: 'A vague enquiry means a slow quote. A good form asks for the product and quantity up front.' },
    ],
    builds: [
      'A product catalogue by species, size and grade',
      'Your import origins, stock and yard details up front',
      'An enquiry form that asks for product and quantity',
      'Call and WhatsApp that reach your sales team',
      'Admin panel to keep the catalogue current',
      'SEO foundation so buyers searching for your products find you',
    ],
    caseIds: ['santoshtimbers'],
    faqs: [
      { question: 'Have you built a website for a timber business before?', answer: 'Yes. We built the website for Santosh Timbers, one of India\'s largest timber importers, from scratch, with a full product catalogue and a direct enquiry form.' },
      { question: 'Can the website show our full range of timber?', answer: 'Yes. We plan a page for each species or product line with sizes, grades and photos, so a buyer knows what you stock before they call.' },
      { question: 'Do you also build websites for plywood, laminate and building material traders?', answer: 'Yes. Any business selling materials in bulk needs the same things from a website: a clear catalogue, proof that it is established, and an enquiry that captures what the buyer needs.' },
      { question: 'How much does a timber business website cost?', answer: COST_ANSWER('timber business website') },
      { question: 'Do you do SEO for timber traders?', answer: 'Yes. Buyers search for the product and the place, like teak wood supplier Surat or timber importer Gujarat. We build product pages around those searches so the right buyers find you.' },
    ],
    local: {
      heading: 'Website design and SEO for timber traders in Surat and Gujarat',
      paragraphs: [
        'Gujarat is one of India\'s main timber gateways, and builders, contractors and furniture makers in Surat buy in bulk. Before they place a large order with a new supplier, they look the business up.',
        'We build timber websites with a catalogue by species, size and grade, your import origins and stock up front, and an enquiry form that captures the product and quantity so your team can quote quickly.',
        'An admin panel keeps the catalogue current, and SEO helps buyers searching for your products find you first.',
      ],
    },
  },
  {
    id: 'industry-ecommerce',
    label: 'E-commerce stores',
    eyebrow: 'E-commerce website development in Surat',
    headline: 'Shoppers decide in seconds',
    headlineMark: 'whether your store feels safe to buy from.',
    intro:
      'A shopper who lands on your store from Google or Instagram judges it fast: does it load, does it look trustworthy, can they find the product and pay without fuss. We build custom online stores for brands, manufacturers and retailers that make buying easy and give you full ownership of the store.',
    problems: [
      { title: 'Marketplaces take the margin and the customer.', desc: 'Selling only on marketplaces means fees on every order and no way to reach the buyer again. Your own store keeps both.' },
      { title: 'Slow, cluttered stores lose the sale.', desc: 'Every extra second and every confusing step between the product and payment costs you orders, especially on a phone.' },
      { title: 'The store is hard to keep up to date.', desc: 'When adding a product, changing a price or running a sale needs a developer, the store falls behind the business.' },
    ],
    builds: [
      'Product and category pages with search and filters',
      'Cart, checkout and an Indian payment gateway',
      'Fast, mobile-first pages built for shoppers on their phones',
      'Admin panel for products, prices, stock and orders',
      'WhatsApp and order updates for customers',
      'SEO foundation so shoppers searching for your products find you',
    ],
    caseIds: [],
    faqs: [
      { question: 'How much does an e-commerce website cost in Surat?', answer: `Our Commerce package starts from ${COMMERCE.inrLabel}, live in ${COMMERCE.days} days, with product and category pages, search and filters, cart, checkout and payment gateway integration. Every package includes hosting, a CMS and a year of support, with no monthly fees.` },
      { question: 'Should we use Shopify, WooCommerce or a custom store?', answer: 'It depends on how many products you sell, how you want to manage them and what you want to own. We tell you honestly which suits you, and our guide comparing Shopify, WooCommerce and a custom store explains the trade-offs.' },
      { question: 'Can we manage products and orders ourselves?', answer: 'Yes. We build an admin panel so your team can add products, change prices and stock, run offers and see orders without a developer.' },
      { question: 'Which payment methods can customers use?', answer: 'We connect an Indian payment gateway, so customers can pay by UPI, cards, net banking and wallets, and cash on delivery if you offer it.' },
      { question: 'Do you build stores for textile and saree businesses?', answer: 'Yes. Surat textile, saree and fashion brands are a natural fit: we plan categories, sizes, colours and fabric details so shoppers find the right piece fast.' },
      { question: 'Do you do SEO for e-commerce stores?', answer: 'Yes. Shoppers search for the product, like cotton kurti online or Surat saree wholesale. We set up category and product pages around those searches so your store can show up for them.' },
    ],
    local: {
      heading: 'E-commerce website development in Surat',
      paragraphs: [
        'Surat makes much of what India wears, and more of its textile, saree and fashion businesses now sell straight to buyers online. A store of your own lets you set your prices, keep your customers and stop paying a marketplace on every order.',
        'We build custom online stores with clear categories, fast product pages, a simple checkout with UPI, cards and cash on delivery, and an admin panel your team can run every day.',
        'SEO and fast, mobile-first pages help shoppers searching for your products find the store and buy without fuss.',
      ],
    },
  },
  {
    id: 'industry-skin-clinics',
    label: 'Skin and hair clinics',
    eyebrow: 'Skin and hair clinic website design in Surat',
    headline: 'Patients research a skin clinic',
    headlineMark: 'long before they book.',
    intro:
      'Acne, hair fall, pigmentation or a cosmetic treatment: patients read up for weeks before they choose a dermatologist or a hair clinic. We build skin and hair clinic websites that explain each treatment clearly, show the doctor\'s credentials and make booking a consultation one tap away.',
    problems: [
      { title: 'Treatments are explained badly or not at all.', desc: 'A patient comparing laser, peels or hair treatments wants plain answers. A clinic that gives them earns the booking.' },
      { title: 'Credentials get lost among offers.', desc: 'Discount banners and stock photos make a qualified dermatologist look like any salon. Patients look for the doctor behind the clinic.' },
      { title: 'Nearby patients find other clinics first.', desc: 'People search for a skin or hair clinic in their area. If yours does not show up, you are not considered.' },
    ],
    builds: [
      'A clear page for each treatment and concern',
      'Doctor profiles with qualifications and registration',
      'Consultation booking, call and WhatsApp on every page',
      'Clinic timings, location and Google Maps',
      'Admin panel to add treatments and update content',
      'Local SEO and Google Business Profile setup',
    ],
    caseIds: ['drmihirshah'],
    faqs: [
      { question: 'Does the website follow NMC rules on advertising?', answer: 'We keep skin and hair clinic websites factual, as the NMC conduct rules expect: qualifications, registration, treatments, timings and how to reach you, with no exaggerated claims or guaranteed results. You stay responsible for the final content, so we take you through it before launch.' },
      { question: 'Can we show before and after photos?', answer: 'Only with the patient\'s written consent, and in a way that stays factual and makes no promises about results. We will talk it through with you and you decide what goes on the site.' },
      { question: 'Can each treatment have its own page?', answer: 'Yes. A page for each treatment or concern answers patients\' questions and gives Google a page to show for each search, like laser hair removal or hair fall treatment.' },
      { question: 'How much does a skin clinic website cost in Surat?', answer: COST_ANSWER('clinic website') },
      { question: 'Do you do SEO for skin and hair clinics?', answer: 'Yes. Patients search for the treatment and the area, like skin specialist in Vesu or hair transplant in Surat. We build treatment pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for skin and hair clinics in Surat',
      paragraphs: [
        'From Adajan and Vesu to Varachha and City Light, Surat has dermatologists, hair clinics and cosmetology centres on almost every main road, and patients compare them online before they book a consultation.',
        'We build skin and hair clinic websites with a page for each treatment, the doctor\'s qualifications up front, consultation booking in one tap, and clinic timings and directions.',
        'Local SEO and your Google Business Profile help patients in your part of Surat find your clinic when they search for a treatment.',
      ],
    },
  },
  {
    id: 'industry-coaching',
    label: 'Coaching institutes',
    eyebrow: 'Coaching institute website design in Surat',
    headline: 'Parents check a coaching class',
    headlineMark: 'before they pay the fees.',
    intro:
      'Parents and students compare coaching institutes carefully: courses, faculty, fees, results and what happens if a student leaves midway. We build coaching and tuition class websites that answer those questions honestly and turn visits into demo class bookings.',
    problems: [
      { title: 'Course details are hard to find.', desc: 'Duration, batch timings and fees buried in PDFs or WhatsApp messages make parents call around, and many call another institute.' },
      { title: 'Results are shown in ways that raise doubts.', desc: 'Topper banners with no context can mislead, and the 2024 coaching advertising guidelines set rules on how results are shown.' },
      { title: 'Booking a demo class takes too much effort.', desc: 'If a parent cannot book a demo or reach you in one tap, the interest fades before admission season ends.' },
    ],
    builds: [
      'A page for each course with duration, batches and fees',
      'Faculty pages with real qualifications',
      'A clear fee refund and exit policy',
      'Results shown honestly, with written consent',
      'Demo class booking, call and WhatsApp on every page',
      'Branch pages and Google Business Profile setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'What do the 2024 coaching guidelines mean for our website?', answer: 'The Ministry of Education\'s 2024 model guidelines expect coaching centres to publish details such as tutor qualifications, courses, fees and the refund policy, and the 2024 consumer authority guidelines limit how results and toppers are advertised. Whether the Ministry guidelines bind you depends on your state\'s rules. We build the site so these details are easy to keep accurate, and you confirm them before launch.' },
      { question: 'Can we show our toppers and results?', answer: 'Yes, honestly and with each student\'s written consent, stating the course they took. We avoid guarantees of ranks or marks, which the guidelines do not allow.' },
      { question: 'Can parents book a demo class on the website?', answer: 'Yes. We add demo class booking by form, call and WhatsApp on every page, so an interested parent can reach you in one step.' },
      { question: 'How much does a coaching institute website cost in Surat?', answer: COST_ANSWER('coaching institute website') },
      { question: 'Do you do SEO for coaching classes?', answer: 'Yes. Parents search for the course and the area, like NEET coaching in Adajan or class 10 tuition in Vesu. We build course and branch pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for coaching classes in Surat',
      paragraphs: [
        'From Adajan and Vesu to Varachha and Katargam, Surat parents choose coaching for board exams, NEET, JEE and more, and most of them shortlist institutes online before they visit.',
        'We build coaching institute websites with a page for each course and branch, faculty profiles, fees and a clear refund policy, results shown honestly, and demo class booking in one tap.',
        'Local SEO and a Google Business Profile for each branch help parents in your area find you when admissions open.',
      ],
    },
  },
  {
    id: 'industry-restaurants',
    label: 'Restaurants and cafes',
    eyebrow: 'Restaurant and cafe website design in Surat',
    headline: 'Diners check the menu online',
    headlineMark: 'before they choose where to eat.',
    intro:
      'Before a family dinner, a date or a party booking, people look up the menu, the photos and the location. We build restaurant and cafe websites that show your food properly, keep the menu current and make a table booking, a party enquiry or a direct order easy.',
    problems: [
      { title: 'Your menu lives only on delivery apps.', desc: 'When the only menu online is on an aggregator, every order through it costs you commission, and the customer belongs to the app.' },
      { title: 'Photos and timings are out of date.', desc: 'Old prices, missing dishes or wrong timings send a diner somewhere else, and they rarely tell you why.' },
      { title: 'Party and catering enquiries get lost.', desc: 'Birthday, kitty party and corporate bookings are your best orders, and most restaurant websites give them no clear way in.' },
    ],
    builds: [
      'A menu page your team can update in minutes',
      'Food and ambience photos that load fast on phones',
      'Table booking, call and WhatsApp on every page',
      'Party, catering and banquet enquiry forms',
      'Direct ordering, so repeat customers can skip the apps',
      'Google Business Profile and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can we update the menu and prices ourselves?', answer: 'Yes. We build an admin panel so your team can change dishes, prices and photos without a developer, so the website always matches what you serve.' },
      { question: 'Can customers order directly from our website?', answer: 'Yes. We can add direct ordering with online payment or cash on delivery, so regular customers can order from you without going through a delivery app.' },
      { question: 'Can we take party and catering enquiries?', answer: 'Yes. A separate enquiry form for parties, catering and banquets asks for the date, number of guests and budget, so your team can reply with a quote quickly.' },
      { question: 'How much does a restaurant website cost in Surat?', answer: COST_ANSWER('restaurant website') },
      { question: 'Do you do SEO for restaurants and cafes?', answer: 'Yes. Diners search for food and an area, like best cafe in Vesu or Gujarati thali in Adajan. We set up your Google Business Profile and build pages around those searches so nearby diners find you.' },
    ],
    local: {
      heading: 'Website design and SEO for restaurants and cafes in Surat',
      paragraphs: [
        'Surat is a city that eats out, from VR Mall and Dumas Road to the cafes of Vesu, Pal and Adajan. With new places opening every month, diners look up the menu, photos and reviews before they choose.',
        'We build restaurant and cafe websites with a menu your team keeps current, fast photo galleries, table booking and WhatsApp, party and catering enquiries, and direct ordering for regulars.',
        'Your Google Business Profile and local SEO help hungry people nearby find you when they search.',
      ],
    },
  },
  {
    id: 'industry-salons',
    label: 'Salons and spas',
    eyebrow: 'Salon and spa website design in Surat',
    headline: 'Clients pick a salon',
    headlineMark: 'from what they see online.',
    intro:
      'Whether it is a haircut, a bridal package or a spa day, clients compare salons by their work, their services and how easy it is to book. We build salon and spa websites that show your work, list your services and prices clearly and fill your appointment book.',
    problems: [
      { title: 'Your work is only on Instagram.', desc: 'A feed mixes everything together. A bride looking for makeup or a client looking for a colour specialist has to scroll to find proof.' },
      { title: 'Services and prices are unclear.', desc: 'If a client cannot see what you offer and roughly what it costs, they message three salons and book with the one that replies first.' },
      { title: 'Booking needs a phone call.', desc: 'Many clients want to book late at night. If they cannot, they book wherever they can.' },
    ],
    builds: [
      'Service and price list your team can update',
      'Galleries for hair, makeup, bridal, nails and spa work',
      'Appointment booking, call and WhatsApp on every page',
      'Bridal and package enquiry forms',
      'Stylist and therapist profiles',
      'Google Business Profile and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can clients book appointments on the website?', answer: 'Yes. We add appointment requests by form, call and WhatsApp, and can connect a booking tool you already use, so clients can book any time of day.' },
      { question: 'Can we show bridal packages separately?', answer: 'Yes. Bridal and party packages get their own page with your work and an enquiry form that asks for the date and the services needed.' },
      { question: 'Can we update services, prices and photos ourselves?', answer: 'Yes. We build an admin panel so you can change prices, add services and upload new work without a developer.' },
      { question: 'How much does a salon website cost in Surat?', answer: COST_ANSWER('salon website') },
      { question: 'Do you do SEO for salons and spas?', answer: 'Yes. Clients search for the service and the area, like bridal makeup in Adajan or unisex salon in Vesu. We set up your Google Business Profile and build pages around those searches.' },
    ],
    local: {
      heading: 'Website design and SEO for salons and spas in Surat',
      paragraphs: [
        'From bridal studios in Adajan and Pal to unisex salons and spas across Vesu, City Light and Ghod Dod Road, Surat clients look at work and prices online before they book, especially for weddings.',
        'We build salon and spa websites with clear service and price lists, galleries of your real work, stylist profiles, bridal enquiry forms and booking by form, call or WhatsApp.',
        'Your Google Business Profile and local SEO help clients nearby find you when they search for a salon.',
      ],
    },
  },
  {
    id: 'industry-physiotherapists',
    label: 'Physiotherapists',
    eyebrow: 'Physiotherapy clinic website design in Surat',
    headline: 'Patients in pain search',
    headlineMark: 'for a physio nearby.',
    intro:
      'Back pain, a sports injury or recovery after surgery: patients search for a physiotherapist they can reach easily and trust. We build physiotherapy clinic websites that explain the conditions you treat, show your qualifications and make booking a session simple.',
    problems: [
      { title: 'Patients cannot tell what you treat.', desc: 'A list of machines means little to a patient. They search for their problem, like knee pain or a frozen shoulder, and want to know you treat it.' },
      { title: 'Home visits and timings are hidden.', desc: 'Many patients cannot travel. If home visits, timings and fees are not clear, they call someone else.' },
      { title: 'Nearby patients find other clinics first.', desc: 'People search for a physiotherapist near them. If your clinic does not show up, you are not considered.' },
    ],
    builds: [
      'A page for each condition and treatment',
      'Physiotherapist profiles with qualifications',
      'Home visit and clinic session details',
      'Session booking, call and WhatsApp on every page',
      'Clinic timings, location and Google Maps',
      'Local SEO and Google Business Profile setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can each condition we treat have its own page?', answer: 'Yes. A page for back pain, knee pain, sports injuries, post-surgery rehab and the other conditions you treat answers patients\' questions and gives Google a page to show for each search.' },
      { question: 'Can we offer home visit bookings?', answer: 'Yes. We add a home visit section with the areas you cover and a booking request that asks for the patient\'s location and condition.' },
      { question: 'Will the website make claims about results?', answer: 'No. We keep the content factual: your qualifications, the conditions you treat, how a session works and how to reach you, with no promised outcomes. You confirm the final content before launch.' },
      { question: 'How much does a physiotherapy clinic website cost in Surat?', answer: COST_ANSWER('clinic website') },
      { question: 'Do you do SEO for physiotherapists?', answer: 'Yes. Patients search for the problem and the area, like physiotherapist in Adajan or back pain treatment in Vesu. We build condition pages around those searches and set up your Google Business Profile.' },
    ],
    local: {
      heading: 'Website design and SEO for physiotherapists in Surat',
      paragraphs: [
        'Across Surat, from Adajan and Pal to Vesu and Varachha, patients with pain or an injury search for a physiotherapist close to home, and often for one who can visit them.',
        'We build physiotherapy clinic websites with a page for each condition you treat, your qualifications, home visit details and booking by form, call or WhatsApp.',
        'Local SEO and your Google Business Profile help patients in your part of Surat find your clinic when they need it.',
      ],
    },
  },
  {
    id: 'industry-gyms',
    label: 'Gyms and fitness studios',
    eyebrow: 'Gym and fitness studio website design in Surat',
    headline: 'People compare gyms online',
    headlineMark: 'before they walk in for a trial.',
    intro:
      'Before joining a gym, people want to know the fees, the timings, whether there is a ladies-only batch and whether they can try it first. We build gym and fitness studio websites in Surat that answer those questions plainly, show your real floor and trainers, and turn a visit into a booked trial.',
    problems: [
      { title: 'Your fees are a secret.', desc: 'When plans are only shared on WhatsApp after someone asks, many people never ask. They join the gym that showed its monthly, quarterly and yearly plans up front.' },
      { title: 'Timings and batches are out of date.', desc: 'Morning and evening slots, ladies-only batches, class schedules and Sunday hours change often. If the website is wrong, the first visit starts with a closed door or the wrong batch.' },
      { title: 'Instagram cannot rank for you.', desc: 'Reels show energy, but they do not answer what people search for, like a gym near them in Vesu or a ladies gym in Adajan, and Google does not rank a feed for those searches.' },
    ],
    builds: [
      'Membership plans and fees your team can update',
      'Batch timings, ladies-only batches and class schedules',
      'Trial booking, call and WhatsApp on every page',
      'Trainer profiles with their real certifications',
      'Real photos of your floor, equipment and studios',
      'Branch pages, Google Maps and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Should we show membership fees on the website?', answer: 'In most cases, yes. People compare gyms on price, timings and distance, and a plan table answers the first question before they call. Your team can update plans and offers from the admin panel, and your pause, freeze and refund rules sit next to the plans so members know the terms before they pay. You decide what goes live.' },
      { question: 'Can people book a trial on the website?', answer: 'Yes. A trial request by form, call or WhatsApp, with the branch and batch already filled in, so your front desk knows who is coming and when. Under the CCPA\'s 2022 guidelines on misleading advertisements, a trial you call free has to be free, so if your trial has a charge, we show it as a paid trial.' },
      { question: 'Can we show member transformations?', answer: 'Only real ones, with each member\'s written consent, saying what they did and over how long. The Consumer Protection Act, 2019 and the CCPA\'s 2022 guidelines treat false guarantees and claims you cannot back up as misleading, so we avoid promises like a fixed weight loss in a fixed number of days. You confirm the final content before launch.' },
      { question: 'Can ladies-only batches have their own section?', answer: 'Yes. Ladies-only batches get their own timings, plans and details of what is included, like Zumba, yoga or group classes, so a woman deciding whether to join can see everything without having to ask.' },
      { question: 'Can members renew or pay online?', answer: 'Yes. We can add online payment by UPI and cards for new memberships and renewals, linked to the plans on the site.' },
      { question: 'How much does a gym website cost in Surat?', answer: COST_ANSWER('gym website') },
      { question: 'Do you do SEO for gyms in Surat?', answer: 'Yes. People search for the workout and the area, like gym in Vesu, ladies gym in Adajan or yoga classes in Pal. We build branch and programme pages around those searches and set up a Google Business Profile for each branch.' },
    ],
    local: {
      heading: 'Website design and SEO for gyms in Surat',
      paragraphs: [
        'Surat has gyms on almost every main road, from large unisex gyms in Vesu, Adajan and Pal to ladies-only studios, yoga centres and functional training boxes across Varachha, Katargam and Piplod. Most people shortlist two or three online, check the fees and timings, and walk into the one that made it easy.',
        'Many Surat gyms run separate ladies-only batches, and some close on Sundays or run more than one branch. We build gym websites where each branch has its own page with its address, timings, batches and plans, so the right details show up for the right part of the city.',
        'Local SEO and a Google Business Profile for each branch help people nearby find you when they search, and the website gives them a reason to book a trial instead of scrolling on.',
      ],
    },
  },
  {
    id: 'industry-ivf-centres',
    label: 'IVF and fertility centres',
    eyebrow: 'IVF centre website design in Surat',
    headline: 'Couples read for months',
    headlineMark: 'before they call a fertility clinic.',
    intro:
      'Choosing an IVF centre is a private and often painful decision, and most couples research quietly online long before they book a first consultation. We build websites for IVF and fertility centres in Surat that explain treatments in plain words, show who your specialists are, keep enquiries discreet and stay within the ART Act and PCPNDT rules.',
    problems: [
      { title: 'Big promises make couples wary.', desc: 'Pages full of the best IVF centre, huge success numbers and guaranteed results look like every other clinic. Couples who have read for months trust a site that explains the process honestly and tells them what to expect.' },
      { title: 'Treatments are explained in jargon.', desc: 'IUI, ICSI, frozen embryo transfer and egg freezing mean little to a couple at the start. If no page explains each one simply, who it suits and how many visits it takes, they keep searching.' },
      { title: 'Enquiring feels too exposed.', desc: 'Many couples do not want to call a front desk or explain their situation in a crowded waiting area. A long form or a public-feeling contact page puts off the very people who are ready to reach out.' },
    ],
    builds: [
      'A plain-language page for each treatment, from IUI to egg freezing',
      'Specialist profiles with qualifications and registration',
      'A short, private consultation request by form or WhatsApp',
      'What happens at the first visit, the tests and a typical cycle',
      'ART registration details and a page on how you protect privacy',
      'Local SEO and Google Business Profile setup for your centre',
    ],
    caseIds: [],
    faqs: [
      { question: 'What can an IVF centre say on its website under the ART Act?', answer: 'Section 32 of the Assisted Reproductive Technology (Regulation) Act, 2021 bars any clinic from advertising sex selective ART in any manner, including on the internet, and section 22 of the PCPNDT Act, 1994 bars advertising sex determination or sex selection. So the site never mentions choosing the sex of a baby, and any genetic testing you offer is described only for the medical purposes the law allows. Section 21 also asks clinics to counsel couples on their chances of success, costs and risks, so we keep the site factual and leave those conversations to your consultation. You confirm the final content before launch.' },
      { question: 'Can we show our success rates?', answer: 'We advise against headline success numbers. Results depend on age, diagnosis and treatment, so a single percentage misleads, and the NMC conduct rules for doctors discourage exaggerated claims and promised results. Under section 21 of the ART Act your doctors already discuss the chances of success with each couple during counselling, which is the right place for it. The site explains the process, who you treat and what to expect instead.' },
      { question: 'How do you keep patient enquiries private?', answer: 'The consultation form asks only for a name, a phone number and a preferred time, never for medical details, and it goes straight to the person you choose. The site runs on HTTPS, we add a clear privacy notice and consent line in line with the DPDP Act, 2023, and WhatsApp messages open in a private chat. The ART Act also asks clinics to keep the information of couples and donors confidential, so we never use patient names or stories without written consent.' },
      { question: 'Can we show our ART registration on the website?', answer: 'Yes. Section 16 of the ART Act asks clinics to display their registration certificate at the clinic, and we can also show your registration number and its validity on the website, so couples can see you are registered before they visit. You confirm the details before launch.' },
      { question: 'Can couples from outside Surat plan their visits from the site?', answer: 'Yes. We add a page for couples travelling in from nearby towns, explaining how many visits a typical cycle needs, which steps can be done closer to home if your doctors allow it, and how to reach the centre, so they can plan time off work and travel before they book.' },
      { question: 'How much does an IVF centre website cost in Surat?', answer: COST_ANSWER('fertility clinic website') },
      { question: 'Do you do SEO for IVF centres in Surat?', answer: 'Yes. Couples search for a treatment and the city or area, like IVF centre in Surat, IUI treatment in Adajan or egg freezing in Surat. We build a page for each treatment around those searches and set up your Google Business Profile so your centre shows up.' },
    ],
    local: {
      heading: 'Website design and SEO for IVF centres in Surat',
      paragraphs: [
        'Surat has fertility centres spread across the city, from Ghod Dod Road and Athwa to Adajan, Vesu and Varachha, and couples usually compare several before booking a first consultation. Most do that research on a phone, late at night and in private, so the centre whose site answers their questions calmly and clearly is often the one they contact.',
        'We build IVF centre websites with a plain-language page for each treatment, your specialists and their qualifications, what the first visit involves, your ART registration details and a short, private way to ask for a consultation. Nothing on the site promises a result or mentions choosing the sex of a baby, so it stays within the ART Act and the PCPNDT Act.',
        'If couples travel to you from the towns around Surat, they search before they make the trip. Local SEO, your Google Business Profile and treatment pages written around what couples actually search help them find your centre, and a clear page on visits and travel helps them plan.',
      ],
    },
  },
  {
    id: 'industry-lawyers',
    label: 'Lawyers and law firms',
    eyebrow: 'Lawyer and law firm website design in Surat',
    headline: 'A law firm website should inform,',
    headlineMark: 'never advertise.',
    intro:
      'Clients, and the CAs, banks and businesses who refer them, look up an advocate before they call. We build informational websites for lawyers and law firms in Surat that set out who you are, your enrolment and qualifications and your areas of practice, kept within Rule 36 of the Bar Council of India Rules. There are no testimonials, no claims to be the best and no promised outcomes on the site.',
    problems: [
      { title: 'Most templates break Rule 36.', desc: 'Agency templates built for other businesses come with client reviews, case wins, "top lawyer" banners and book-now pop-ups. For an advocate in India, that is advertising and solicitation, and it can lead to misconduct proceedings.' },
      { title: 'Nobody can check who you are.', desc: 'A name and a mobile number on a directory listing tells a careful client very little. People want to see your enrolment, the Bar Council you are on, your qualifications and where your office is before they trust you with a matter.' },
      { title: 'Portal listings are not your own.', desc: 'Paid lawyer listings rank advocates, collect ratings and pass enquiries around. The Madras High Court has held that such listings breach Rule 36, and you control none of what they show about you.' },
    ],
    builds: [
      'Advocate and partner profiles with enrolment details and qualifications',
      'Areas of practice described in plain, factual language',
      'A disclaimer page visitors accept before entering the site',
      'Office address, hours, map, phone and email',
      'An articles section with author name and enrolment details',
      'Secure hosting, your own domain email and clean search basics',
    ],
    caseIds: [],
    faqs: [
      { question: 'Are lawyers in India allowed to have a website?', answer: 'Yes, within limits. Rule 36 of the Bar Council of India Rules bars advocates from soliciting work or advertising, directly or indirectly. A proviso added in 2008 allows website information as set out in the Schedule to the rule: name, address, telephone numbers, email, enrolment details, the Bar Council and Bar Association you belong to, professional and academic qualifications and areas of practice. The BCI restated this in its circular of 17 July 2026 and warned that anything beyond those particulars may amount to misconduct under Section 35 of the Advocates Act, 1961. So we build an informational website around that list, not an advertisement.' },
      { question: 'What will the website leave out?', answer: 'Client testimonials and reviews, case wins and success rates, words like best, top or leading, comparisons with other advocates, fee offers, free consultation pop-ups and photos connected with your cases or court premises. Rule 36 bars publicity in connection with cases you are engaged in, and the BCI\'s July 2026 circular names testimonials, claims of superiority and guaranteed outcomes as things advocates must avoid online. You confirm every line before launch.' },
      { question: 'Why do law firm websites show a disclaimer first?', answer: 'Many Indian law firm websites open with a short disclaimer the visitor accepts before going further. It says the Bar Council of India Rules do not permit advocates to advertise or solicit work, that the visitor is looking for information on their own, and that nothing on the site is legal advice or creates a lawyer and client relationship. It is a common and sensible practice, but it does not make up for content that breaks the rule, so the rest of the site still stays within the Schedule. We word it with you.' },
      { question: 'Can we publish articles and legal updates?', answer: 'Yes. Explaining the law is different from asking for work, and the BCI\'s July 2026 circular expects legal awareness content to say who wrote it, with their status, State Bar Council and enrolment number. We set up an articles section with those details on every piece. Articles should explain the law in general terms, never discuss your own matters or clients and never suggest a guaranteed result.' },
      { question: 'Can people contact us through the website?', answer: 'Yes. Your address, phone numbers and email are part of the information the rule allows, and we add a plain contact page with a short form for clients and others who have already chosen to reach you. The form asks only for a name, a phone number, an email and a one-line subject, never for the details of a matter, and the site runs on HTTPS with a privacy notice in line with the DPDP Act, 2023. There are no pop-ups, chatbots or adverts pushing people to book.' },
      { question: 'Will the website show up on Google?', answer: 'It is built to. We handle the technical side: fast pages, clear titles, structured data and Google Search Console, so the site appears when people search your name or your firm, and a factual page for each area of practice gives Google something to show for related searches. We do not run paid ads, write "best lawyer in Surat" claims or chase reviews, because that would be advertising under Rule 36.' },
      { question: 'How much does a law firm website cost in Surat?', answer: COST_ANSWER('law firm website') },
    ],
    local: {
      heading: 'Website design for lawyers and law firms in Surat',
      paragraphs: [
        'Advocates in Surat handle work that comes from the city\'s textile and diamond trade, such as recovery and commercial disputes, alongside family, criminal, property and civil matters. Many clients reach a lawyer through a CA, a relative or a business contact, and then look the advocate up online before they call. A website that confirms your enrolment, qualifications and areas of practice answers that check.',
        'Whether your office is in Nanpura, Athwa, Adajan, Vesu or Varachha, the site shows the address, office hours and how to reach you, with a profile for each advocate in the firm and a disclaimer page in front. Every line stays within the particulars Rule 36 of the Bar Council of India Rules allows.',
        'We do not sell lawyers on lead generation, paid listings or review campaigns, because the rules do not allow it. What we build is a fast, secure, factual website that people can find when they search your name or your firm, and that reads as carefully as you would want your own work to.',
      ],
    },
  },
  {
    id: 'industry-tax-consultants',
    label: 'Tax and GST consultants',
    eyebrow: 'Tax and GST consultant website design in Surat',
    headline: 'Traders search for GST help',
    headlineMark: 'the week a return is due.',
    intro:
      'A new GST registration, a notice from the department, a return that has to be filed this week: most people find a tax consultant when something is urgent. We build websites for tax and GST consultants in Surat that list each service in plain words, show your qualifications and enrolment honestly, and let a client send documents and reach you without a dozen WhatsApp messages.',
    problems: [
      { title: 'One line of services says nothing.', desc: '"All tax work done" does not tell a trader whether you handle GST registration, monthly returns, e-way bills, refunds, TDS or income tax returns. People search for the exact service, and a site without a page for each one never shows up.' },
      { title: 'Documents arrive in pieces.', desc: 'PAN, Aadhaar, bank statements and sales registers come in as forwarded photos across several chats. Clients do not know what to send, and your team spends the busiest week of the month chasing missing papers.' },
      { title: 'Big promises cost trust.', desc: 'Lines like guaranteed refund or maximum refund, a government logo in the header or a CA title the consultant does not hold make careful clients wary, and some of them break the law. A factual site is the one people trust with their returns.' },
    ],
    builds: [
      'A page for each service, from GST registration to income tax returns',
      'Document checklists for each service, ready to download or share',
      'Secure document upload alongside call and WhatsApp',
      'Consultant profiles with real qualifications and GST practitioner enrolment',
      'Simple tax and GST calculators with clear limits on what they show',
      'Local SEO and Google Business Profile setup for your office',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can a tax consultant who is not a CA have a website like a CA firm?', answer: 'Yes, as long as it is honest about who you are. Section 24 of the Chartered Accountants Act, 1949 makes it an offence for anyone who is not a member of ICAI to use the designation Chartered Accountant, so the site describes you as a tax consultant, GST practitioner, accountant or advocate, whatever is true, and lists your real qualifications. If your firm is run by chartered accountants, the ICAI guidelines apply instead, and our page on websites for CA firms covers that.' },
      { question: 'Can we show our GST practitioner enrolment on the site?', answer: 'Yes. If you are enrolled under Rule 83 of the CGST Rules, 2017, your enrolment certificate is issued in Form GST PCT-02, and showing your enrolment number tells a client they can authorise you on the GST portal in Form GST PCT-05. You confirm the details before launch, and the site never claims an enrolment or a qualification you do not hold.' },
      { question: 'Can we use the GST or Income Tax Department logo?', answer: 'No. The State Emblem of India (Prohibition of Improper Use) Act, 2005 bars using the emblem in a way that suggests a link with the government, and department logos on a private firm\'s site make clients think you are an official office. We use your own logo, name the GST portal and the income tax e-filing portal in plain text where needed, and link to them.' },
      { question: 'Can the website promise refunds or savings?', answer: 'We advise against it. A refund depends on the client\'s own facts and on the department, so guaranteed refund or maximum refund claims cannot be backed up, and the CCPA\'s 2022 guidelines on misleading advertisements treat claims you cannot back up as misleading. The site explains what you do, what you need from the client and how long each service usually takes, and leaves numbers to your consultation.' },
      { question: 'How do clients send documents safely?', answer: 'Each service page has a checklist of what to send, and an upload form that goes straight to your office email or storage instead of a chat. The site runs on HTTPS, asks only for the documents that service needs and carries a privacy notice and consent line in line with the DPDP Act, 2023, which covers identity details such as PAN and Aadhaar. WhatsApp and call stay on every page for clients who prefer them.' },
      { question: 'Can the site help during the return filing rush?', answer: 'Yes. Your team can update notices on the site from the admin panel, for example a due date reminder, a list of documents to send early or changed office hours, so clients see the same message on the website, Google and WhatsApp without your team answering the same question all week.' },
      { question: 'How much does a tax consultant website cost in Surat?', answer: COST_ANSWER('tax consultant website') },
      { question: 'Do you do SEO for tax and GST consultants in Surat?', answer: 'Yes. People search for the service and the area, like GST registration in Surat, GST return filing in Varachha or income tax return filing in Adajan. We build a page for each service around those searches and set up your Google Business Profile so your office shows up on Maps.' },
    ],
    local: {
      heading: 'Website design and SEO for tax and GST consultants in Surat',
      paragraphs: [
        'Much of Surat\'s tax work comes from its trade: textile traders in the Ring Road and Sahara Darwaja markets, weaving units in Udhna, Pandesara and Sachin, diamond units in Varachha and Katargam, and the shops, workshops and salaried families around them. Most of them search for help with one service at a time, such as a GST registration, a pending return or a notice, and call the consultant whose site shows they handle it.',
        'We build tax and GST consultant websites with a page for each service, a document checklist for each one, consultant profiles with real qualifications, and a secure way to send papers. Nothing on the site claims a CA title you do not hold, uses a government logo or promises a refund.',
        'Local SEO and your Google Business Profile help traders near your office in Varachha, Katargam, Adajan, Athwa or Udhna find you, and clear service pages give them a reason to call you instead of the next listing.',
      ],
    },
  },
  {
    id: 'industry-financial-advisors',
    label: 'Insurance and financial advisors',
    eyebrow: 'Insurance and financial advisor website design in Surat',
    headline: 'Families check you out',
    headlineMark: 'before they trust you with their savings.',
    intro:
      'Nobody buys a health policy or starts a SIP with a stranger. Before they call, people in Surat look up the advisor a relative suggested, and what they find decides whether they ring you or keep asking around. We build websites for insurance agents, mutual fund distributors and investment advisers in Surat that explain what you do in plain words, show your licence and registration numbers openly, and stay inside the IRDAI, SEBI and AMFI rules for what a financial website may say.',
    problems: [
      { title: 'Your registration is missing.', desc: 'An agent code, an ARN or a SEBI registration number is the first thing a careful client looks for, and most advisor websites hide it or leave it out. Without it, a site looks like every unregistered tip seller on WhatsApp.' },
      { title: 'The site says too much.', desc: 'Guaranteed returns, best plan in the market, a free portfolio review, an insurer or fund house logo used without permission: these lines are common on advisor websites, and several of them break the rules your licence depends on.' },
      { title: 'Products, not problems.', desc: 'A list of policy names and fund categories does not help a family that wants to know how much life cover they need or what happens to a health claim. People search for their question, and a site that only lists products does not answer it.' },
    ],
    builds: [
      'A page for each service: life, health, motor and business insurance, mutual funds or advice',
      'Licence, ARN and registration numbers shown clearly on every page',
      'Plain language guides to cover, claims and SIPs, with the required risk wording',
      'Enquiry and review request forms with consent, plus call and WhatsApp',
      'A claims help page that tells clients what to do and who to call',
      'Local SEO and Google Business Profile setup for your office',
    ],
    caseIds: [],
    faqs: [
      { question: 'What registration details should an advisor website show?', answer: 'Whatever you actually hold, shown clearly. A mutual fund distributor shows the registered name and ARN, and a firm that also offers insurance or other products shows each registration number, as AMFI\'s guidance for common websites asks. An insurance agent or POSP shows their licence details and the insurers they represent. A SEBI registered investment adviser shows the name and registration number in the form SEBI requires. You confirm every number before launch, and the site never claims a registration you do not have.' },
      { question: 'Can a mutual fund distributor call the service financial planning?', answer: 'No, unless you are also registered with SEBI as an investment adviser. AMFI\'s guidance for distributors says they must not offer financial planning or use the words financial planning, financial planner or financial advice in advertisements, websites or social media, and must not attract investors with free advice, free portfolio reviews or gifts. The site describes your work as mutual fund distribution, with incidental guidance on choosing schemes, and we word every page that way.' },
      { question: 'Can we show insurer or fund house logos and plans on the site?', answer: 'Only with written approval. AMFI\'s code of conduct bars distributors from showing the name, logo or mark of a fund house without the AMC\'s prior written approval, and under IRDAI\'s Protection of Policyholders\' Interests Regulations, 2024 an advertisement by an agent or intermediary needs the insurer\'s written approval. We build product pages so you can add approved material when you have it, and keep the rest of the site to your own services.' },
      { question: 'Can the site show returns or promise savings?', answer: 'No. SEBI\'s advertisement code for investment advisers, in force since May 2023, rules out guaranteed returns and misleading claims and asks for a standard risk warning, and IRDAI requires insurance advertisements to be fair, true and not misleading, with their limits and exclusions made clear. The site explains how cover and investing work, uses the risk wording that applies to you, and leaves numbers for a meeting where you know the client\'s situation.' },
      { question: 'How do clients share their details safely?', answer: 'Forms ask only for what you need to call someone back, such as name, number and what they want help with. The site runs on HTTPS, explains how the details are used and asks for consent in line with the DPDP Act, 2023. Policy documents, bank papers and KYC are better collected in your meeting or through the insurer or fund platform, so the site does not ask for them up front.' },
      { question: 'Can the site help existing clients with claims and renewals?', answer: 'Yes. A claims help page lists the steps, the documents usually needed and the insurer helplines, and a renewal reminder form lets clients ask you to check a due date. Your team updates these from the admin panel, so clients find the same answer on the website, Google and WhatsApp.' },
      { question: 'How much does a financial advisor website cost in Surat?', answer: COST_ANSWER('financial advisor website') },
      { question: 'Do you do SEO for insurance and financial advisors in Surat?', answer: 'Yes. People search for the service and the area, like health insurance agent in Adajan, LIC agent in Varachha or mutual fund distributor in Surat. We build a page for each service around those searches, add guides that answer the questions clients ask before they call, and set up your Google Business Profile so your office shows up on Maps.' },
    ],
    local: {
      heading: 'Website design and SEO for insurance and financial advisors in Surat',
      paragraphs: [
        'Surat\'s advisors serve a city of traders and families: textile and diamond business owners who need cover for their units, stock and staff, salaried families in Adajan, Pal and Vesu choosing health policies and SIPs, and older clients in Varachha, Katargam and the walled city who have trusted one agent for years. Most of them come by referral, and most of them look the advisor up before they call.',
        'We build insurance and financial advisor websites with a page for each service, your licence and registration numbers in plain view, guides that answer real questions about cover, claims and investing, and wording checked against the IRDAI, SEBI and AMFI rules that apply to you. Nothing on the site promises returns, uses a logo you have no approval for or calls you something you are not registered as.',
        'Local SEO and your Google Business Profile help people near your office in Adajan, Athwa, Ghod Dod Road, Vesu or Varachha find you when they search, and clear service pages give a referred client the confidence to call you instead of asking around.',
      ],
    },
  },
  {
    id: 'industry-immigration-consultants',
    label: 'Immigration and study abroad consultants',
    eyebrow: 'Immigration and study abroad consultant website design in Surat',
    headline: 'Families check every visa agent twice,',
    headlineMark: 'so your website has to pass that check.',
    intro:
      'A student planning a master\'s in Canada or a family looking at a work visa for Australia will be spending lakhs, and they have heard the stories about agents who took fees and disappeared. Before they walk into your office, they look you up. We build websites for immigration and study abroad consultants in Surat that show who you are, what you do for each country and each visa type, what you charge for and what you cannot promise, so a careful family trusts you enough to book a counselling session.',
    problems: [
      { title: 'Guarantees drive careful families away.', desc: '"100% visa success", "guaranteed admission" and "PR in 6 months" banners are everywhere on consultant websites. No consultant can promise a visa, the embassies say so on their own sites, and the families you most want read those lines as a warning sign.' },
      { title: 'One page for every country says nothing.', desc: 'A list of flags and the words study, work and PR does not tell a B.Tech student what a UK master\'s application needs or tell a parent how a Canadian study permit works. People search for a country and a course, and a site without a page for each never shows up.' },
      { title: 'Nobody can tell who you are.', desc: 'No names, no office photo, no licence or registration numbers, only a mobile number and a stock photo of a passport. When visa fraud is in the news, a consultant who will not say who they are loses the enquiry to one who does.' },
    ],
    builds: [
      'A page for each country and service: study, work, visitor, dependant and PR',
      'Counsellor profiles with real qualifications and any licence or registration held',
      'Document checklists and intake timelines for each country, kept up to date',
      'A plain fees and process page that says what you charge for and what you do not',
      'Counselling and IELTS or PTE batch enquiry forms with consent, plus call and WhatsApp',
      'Local SEO and Google Business Profile setup for your office',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can the website say we guarantee a visa?', answer: 'No, and we will not write it. Visa decisions are made by the embassy or immigration department, not by the consultant. Immigration, Refugees and Citizenship Canada tells applicants from India in plain words that no one can guarantee a visa or PR and that hiring an agent will not speed up an application. A guarantee you cannot keep is also a misleading claim under the CCPA\'s 2022 guidelines on misleading advertisements. The site explains your process, what you help with and what depends on the student or applicant, and leaves the decision where it belongs.' },
      { question: 'What licence or registration should the site show?', answer: 'Whatever you actually hold, shown clearly. If you recruit people for jobs abroad, Section 10 of the Emigration Act, 1983 requires a registration certificate from the Protector General of Emigrants, and the name and registration number already have to appear on your office signboard, so they belong on the website too. If a partner of yours is a licensed Canadian consultant with the College of Immigration and Citizenship Consultants, a Canadian lawyer or a registered migration agent in Australia, the site names them and their number. Study abroad counselling does not need a licence in India, so the site says plainly what you are and never claims a registration you do not hold.' },
      { question: 'Can we charge for Canadian visa work and say so on the site?', answer: 'Only if the person doing it is authorised. IRCC says paid representatives must be lawyers, paralegals, Quebec notaries or consultants registered with the College of Immigration and Citizenship Consultants, and it will not deal with a visa agent who charges a fee without that authorisation. It may return or refuse the application. If your office helps students choose courses and apply to colleges, and a licensed partner handles the visa file, the fees page says that clearly. We word it with you so it matches how you really work.' },
      { question: 'Can we offer job placements abroad on the website?', answer: 'Only if you hold a recruiting agent registration under the Emigration Act, 1983. Recruiting Indian citizens for employment abroad without one is an offence, and the Ministry of External Affairs asks registered agents to issue only advertisements that are genuine and factually correct, with copies filed with the Protector of Emigrants. If you are not registered, the site sticks to study and visitor visa guidance and does not offer jobs, work permits for a fee or job offers.' },
      { question: 'Should we list partner universities and their logos?', answer: 'Only those you have a real, current agreement with, and only with their permission to use the name or logo. Many universities publish a list of their authorised agents in India, and students check it. We build a partner page you can update from the admin panel, so a university is added when the agreement is signed and removed when it ends. We also add a line telling students to pay tuition fees directly to the university, which is what IRCC and most universities advise.' },
      { question: 'How do students and families share their documents?', answer: 'Forms ask only for what you need to call someone back: name, number, the country and course they are looking at and the intake they want. Passports, mark sheets and bank statements are collected later, in your office or through a secure upload once the student has signed up. The site runs on HTTPS and carries a privacy notice and consent line in line with the DPDP Act, 2023.' },
      { question: 'Do you do SEO for immigration and study abroad consultants in Surat?', answer: 'Yes. People search for the country, the course and the city, like study in Canada consultants in Surat, UK student visa consultant in Adajan or IELTS coaching in Vesu. We build a page for each country and service around those searches, add guides that answer the questions families ask before they visit, and set up your Google Business Profile so your office shows up on Maps.' },
      { question: 'How much does an immigration consultant website cost in Surat?', answer: COST_ANSWER('immigration consultant website') },
    ],
    local: {
      heading: 'Website design and SEO for immigration and study abroad consultants in Surat',
      paragraphs: [
        'Surat sends a steady stream of students abroad every intake: engineering and commerce graduates heading to Canada, the UK, Australia, Germany, Ireland and the US, and families from the city\'s textile and diamond trade looking at visitor, dependant and business visas. Most consultancies sit along Ghod Dod Road, Athwa, Adajan, Vesu, Citylight and Varachha, close to the colleges and the IELTS and PTE coaching centres students already visit.',
        'Many families in Gujarat have heard of someone who lost money to a fake agent, so they check a consultant carefully before they pay. We build immigration and study abroad consultant websites with a page for each country and service, counsellor profiles, your registrations shown honestly and a fees page that says what you do and do not charge for. Nothing on the site guarantees a visa, a job or an admission.',
        'Local SEO and your Google Business Profile help students near your office find you when they search a country and the city, and clear country pages give a parent the confidence to book a counselling session with you instead of the next listing.',
      ],
    },
  },
  {
    id: 'industry-hotels',
    label: 'Hotels and banquet halls',
    eyebrow: 'Hotel and banquet hall website design in Surat',
    headline: 'Guests find you on the booking apps.',
    headlineMark: 'Your website is where they book direct.',
    intro:
      'A diamond buyer in town for two days of meetings, a family booking twenty rooms for wedding guests, a company planning a dealer meet: each one looks at your rooms, rates and halls online before they call. We build websites for hotels, banquet halls and party plots in Surat that show your rooms and venues as they really are, give the full price up front and turn a room booking or a wedding date enquiry into a direct conversation with your front desk or sales team, with no app commission on the guest.',
    problems: [
      { title: 'Every booking pays a commission.', desc: 'When the only place to see your rooms and book them is an online travel agency, every guest arrives through it and a share of each night goes to the app. Guests who would happily book with you directly find no way to do it, so they book through the app too.' },
      { title: 'Banquet enquiries arrive with no details.', desc: 'A missed call or a "rate?" on WhatsApp tells your sales team nothing. Without the date, the event, the guest count and the menu, every enquiry starts with ten questions, and the family books the hall that answered first.' },
      { title: 'Photos and prices that do not match the stay.', desc: 'Old room photos, a tariff that leaves out tax or a hall capacity that only works for a seated lunch lead to awkward moments at check-in and bad reviews afterwards. Guests trust a property whose website matches what they find when they arrive.' },
    ],
    builds: [
      'Room pages with real photos, amenities, occupancy and check-in rules',
      'Direct booking linked to your channel manager, or a booking request form for smaller properties',
      'Banquet hall and lawn pages with seated, floating and theatre capacities',
      'Wedding, corporate and party enquiry forms that ask for the date, guest count and menu',
      'Full prices shown with taxes, plus clear cancellation and refund policies',
      'Google Business Profile, hotel schema and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can guests book rooms directly on the website?', answer: 'Yes. If you already use a channel manager and booking engine, we connect it to the website so rooms, rates and availability stay the same on your site, the booking apps and the front desk, and a room is never sold twice. If you do not use one yet, we help you choose one that fits the size of your property. A smaller hotel or guest house can start with a booking request form, call and WhatsApp, and confirm each booking by phone.' },
      { question: 'Should the website show room prices with GST included?', answer: 'Yes. Show the full price before the guest pays. The Central Consumer Protection Authority\'s Guidelines for Prevention and Regulation of Dark Patterns, 2023 name drip pricing, where parts of the price are revealed only later or the guest is charged more than the amount shown at checkout, as a dark pattern. GST on a room depends on its tariff: since 22 September 2025 it is 5 percent on rooms up to Rs 7,500 a night and 18 percent above that. The booking flow works this out for each room and shows the total with tax, any extra bed and any other charge before payment.' },
      { question: 'Can the website offer a better deal than the booking apps?', answer: 'Read your agreement with each booking app first, because some contracts limit the rates you can show publicly. Many hotels offer a direct booking benefit instead of a lower rate, such as breakfast included, early check-in, late checkout or a free airport pickup, and the website makes that benefit easy to see on every room page. We write it exactly as you offer it, with any conditions stated next to it.' },
      { question: 'How do banquet hall enquiries reach us?', answer: 'Through a form built for events. It asks for the date, the time slot, the type of event, the number of guests, the menu (veg, Jain or non-veg) and whether decor or rooms are needed, then sends the enquiry to your sales team by email and WhatsApp. Your team can reply with a quote the same day instead of starting with questions. Call and WhatsApp buttons stay on every page for families who would rather talk.' },
      { question: 'Should we put banquet package prices on the website?', answer: 'It helps families shortlist. Starting per plate rates for veg and Jain menus, the hall rent and what is included (decor, stage, sound, parking, rooms for the families) answer the first questions before anyone calls. If you prefer to quote each event, the page explains what affects the price instead. Any price you do show has to be the real one, with tax and every compulsory charge included, for the same drip pricing reason as room rates.' },
      { question: 'What guest details should the booking form collect?', answer: 'Only what you need to confirm the stay or call back about an event: name, phone number, email, dates and the number of guests. ID proofs are checked at the front desk at check-in, not uploaded through a website form. The site runs on HTTPS and carries a privacy notice and a consent line in line with the Digital Personal Data Protection Act, 2023.' },
      { question: 'Do you do SEO for hotels and banquet halls in Surat?', answer: 'Yes. People search by need and place: hotel near Surat railway station, hotel near Surat Diamond Bourse, banquet hall in Vesu, party plot on Dumas Road. We build a page for each room type, each hall and lawn and each kind of event around those searches, add hotel schema so Google understands your rooms and location, and set up your Google Business Profile with real photos so you show up on Maps.' },
      { question: 'How much does a hotel or banquet hall website cost in Surat?', answer: COST_ANSWER('hotel or banquet hall website') },
    ],
    local: {
      heading: 'Website design and SEO for hotels and banquet halls in Surat',
      paragraphs: [
        'Most of Surat\'s hotel guests come for business: diamond buyers visiting the Surat Diamond Bourse at Khajod and the offices of Varachha and Mahidharpura, textile traders working the markets along Ring Road, and engineers and auditors visiting the plants at Hazira, Sachin and Pandesara. Hotels cluster near the railway station, along Ring Road and Athwa Lines, on Dumas Road towards the airport, and in Piplod and Vesu.',
        'The wedding season, Navratri and the corporate calendar keep the banquet halls, lawns and party plots of Vesu, Pal, Dumas Road, Sarthana and the Kamrej road booked months ahead. Families compare capacity, Jain and pure veg menus, parking and rooms for out of town guests long before they visit a venue.',
        'We build hotel and banquet hall websites with a page for every room and venue, full prices with taxes, direct booking or event enquiries and a clear way to call or WhatsApp. Local SEO and your Google Business Profile help a traveller searching for a hotel near the Diamond Bourse, or a family searching for a banquet hall in Vesu, find you and book with you directly.',
      ],
    },
  },
  {
    id: 'industry-furniture-stores',
    label: 'Furniture and home decor stores',
    eyebrow: 'Furniture store website design in Surat',
    headline: 'Families furnishing a new flat',
    headlineMark: 'shortlist showrooms on their phone first.',
    intro:
      'A couple getting the keys to a flat in Vesu, a family replacing a twenty year old sofa in Athwa, a newly married pair who need a bedroom set by a fixed date: before they drive across the city to a showroom, they look at what you stock, what it is made of, what it costs and whether you deliver to their side of the Tapi. We build websites for furniture showrooms, home decor stores and custom furniture makers in Surat that show real pieces with sizes, materials and prices, say plainly what is in stock and what is made to order, and turn a browse into a showroom visit or a WhatsApp enquiry about a specific piece.',
    problems: [
      { title: '"Price on request" sends buyers elsewhere.', desc: 'A sofa photo with no size, no material and no price makes a family message you, wait, and often never ask at all. They visit the showroom whose site gave them a starting price, the dimensions and the fabric options before they left home.' },
      { title: 'Ready stock and made to order look the same.', desc: 'A family that needs a bed before a housewarming or a wedding has to know whether a piece can be delivered this week or will take a month from your workshop. When the website does not say, the first visit starts with a disappointment.' },
      { title: 'Instagram shows the piece, not the details.', desc: 'Reels show a finished room well, but they do not tell a buyer whether the frame is solid wood or engineered board, whether it fits a 10 by 12 bedroom, or what delivery and fitting cost on the 14th floor. Google does not rank a feed for those searches either.' },
    ],
    builds: [
      'A catalogue by room and piece, with sizes, materials and finishes for each item',
      'Clear ready stock and made to order labels, with the usual wait for each',
      'Starting prices with GST, plus delivery, floor and fitting charges in words',
      'Showroom visit booking and a WhatsApp enquiry that names the exact piece',
      'Delivery areas, return, warranty and care pages your team can update',
      'Showroom pages, Google Maps, product schema and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Should a furniture store show prices on its website?', answer: 'In most cases, yes, at least a starting price for each piece or range. Families compare showrooms on price, size and delivery before they visit, and a starting price answers the first question without a call. Show the price with GST included and say in words what is extra, such as delivery, lifting to a higher floor, fitting or a custom size. The Central Consumer Protection Authority\'s Guidelines for Prevention and Regulation of Dark Patterns, 2023 treat drip pricing, where parts of the price appear only later, as a dark pattern. Your team updates prices from the admin panel, so the site never shows last season\'s rate.' },
      { question: 'How should we describe materials and finishes?', answer: 'Part by part and exactly as the piece is made, for example a solid sheesham frame with a plywood carcass and laminate shutters, or an engineered wood wardrobe with a PU finish. Calling a board or veneer piece solid wood is a misleading claim under the Consumer Protection Act, 2019 and leads to complaints and bad reviews when the buyer finds out. We set up material, finish and size fields for every product, so the description on the site matches what your team writes on the invoice. You confirm every product before launch.' },
      { question: 'Can we sell furniture online from the website?', answer: `Yes, if you want to. Many Surat showrooms start with a catalogue and enquiries, then add online payment for ready stock, smaller pieces and decor once delivery is sorted out. Our Commerce package, from ${COMMERCE.inrLabel} and live in ${COMMERCE.days} days, adds a cart, checkout and payment gateway. Once you take orders online, the Consumer Protection (E-Commerce) Rules, 2020 expect clear return, refund, exchange, warranty, delivery and cancellation terms and a grievance contact on the site, so we build those pages with you. From 1 January 2027, under the amendment rules notified in September 2026, any sale or reduced price also has to be shown next to the prior price, meaning the lowest price in the previous 30 days.` },
      { question: 'What if we sell imported furniture or decor?', answer: 'Each imported piece shows its country of origin and your importer details on its product page. The Consumer Protection (E-Commerce) (Amendment) Rules, 2026 ask online sellers to disclose both for imported goods, and the Legal Metrology (Packaged Commodities) Amendment Rules, 2026 ask e-commerce entities selling imported products to let shoppers search and sort them by country of origin. We add a country of origin field and filter to the catalogue, so this stays correct as your range changes.' },
      { question: 'Can customers book a showroom visit or ask about a specific piece?', answer: 'Yes. Every product has a WhatsApp button that opens a chat with the product name and code already filled in, so your team knows exactly what the customer saw. A short visit request form asks for a name, phone number, preferred day and the rooms they are furnishing. The site runs on HTTPS with a privacy notice and consent line in line with the Digital Personal Data Protection Act, 2023.' },
      { question: 'Can we show custom furniture and our workshop?', answer: 'Yes. Made to order work gets its own pages: what you make to size, the woods, boards and fabrics you work with, how measurement and approval work, and the usual time from order to delivery. Real photos of your workshop and finished pieces in customers\' homes, used only with their permission, show buyers that you actually make what you sell. We never use stock photos of furniture you do not stock.' },
      { question: 'Do you do SEO for furniture stores in Surat?', answer: 'Yes. People search for the piece and the area, like sofa set in Adajan, bed shop in Katargam, dining table in Vesu or wardrobe makers in Surat. We build pages for each room and each main piece around those searches, add product schema so Google understands your catalogue, and set up a Google Business Profile for each showroom so you show up on Maps.' },
      { question: 'How much does a furniture store website cost in Surat?', answer: COST_ANSWER('furniture store website') },
    ],
    local: {
      heading: 'Website design and SEO for furniture stores in Surat',
      paragraphs: [
        'Surat keeps furnishing new homes. High rise towers in Vesu, Althan, Pal and along Dumas Road reach possession every year, and families there often furnish several rooms at once. Older flats and bungalows in Athwa, Ghod Dod Road, Adajan and the walled city replace and repolish good pieces, while Varachha and Katargam buy on a relative\'s advice and then check Google before visiting.',
        'The Tapi divides the city for furniture buyers. Families in Adajan, Rander and Pal rarely cross the bridges to browse, so a showroom on one side has to say clearly that it delivers to the other, at what charge and how soon. Buying peaks before Navratri, Diwali and the wedding season, and a workshop that closes for the Diwali break needs its last order date and reopening date on the website, not only in a WhatsApp status.',
        'We build furniture store websites with a catalogue that shows real pieces, sizes, materials and starting prices, honest ready stock and made to order labels, and a page for each showroom and the areas you deliver to. Local SEO and a Google Business Profile for each showroom help a family searching for a sofa set in Adajan or a bed shop in Katargam find you, and the website gives them a reason to visit you first.',
      ],
    },
  },
  {
    id: 'industry-car-dealers',
    label: 'Car dealers',
    eyebrow: 'Car dealer website design in Surat',
    headline: 'Car buyers shortlist on their phone',
    headlineMark: 'before they walk into a showroom.',
    intro:
      'A family upgrading from a hatchback, a first time buyer comparing two compact SUVs, a textile trader looking for a three year old sedan with one owner: each one checks the stock, the price, the finance and the exchange value online before they visit. We build websites for new car showrooms, multi brand used car dealers and pre-owned car businesses in Surat that list real cars with honest prices and documents, book test drives and turn a browse into a call, a WhatsApp chat or a showroom visit.',
    problems: [
      { title: 'Your stock lives on WhatsApp and the listing apps.', desc: 'Cars go up as photos in a broadcast list or on a classifieds app, where your dealership sits next to every other seller in the city. A buyer who likes your car cannot see the rest of your stock in one place, and the app keeps the lead.' },
      { title: 'Prices without the details bring the wrong calls.', desc: 'A used car listed as "best price" with no year, owner count, kilometres or insurance status, or a new car shown at an ex-showroom figure with no word on the on-road cost, means every call starts with the same five questions, and some buyers stop at the first.' },
      { title: 'Sold cars stay online.', desc: 'A buyer drives across the city for a car that sold last week and leaves annoyed. When stock is not updated in one place, the website, the listing apps and the WhatsApp catalogue all tell a different story.' },
    ],
    builds: [
      'A stock page for every car, with year, owners, kilometres, fuel, transmission, insurance and real photos',
      'Filters by budget, body type, brand, fuel and transmission, with sold cars removed in one click',
      'Test drive booking and a WhatsApp enquiry that names the exact car',
      'Exchange and sell your car forms that ask for the model, year, kilometres and photos',
      'Finance and EMI pages that state the lender, rate and conditions in plain words',
      'Showroom and service pages, Google Maps, vehicle schema and local SEO setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'We are an authorised dealer for a brand. Can we have our own website?', answer: 'Usually, yes, but read your dealer agreement and the manufacturer\'s brand and digital guidelines first. Many manufacturers run the main model pages and the dealer locator themselves and set rules for how dealers use logos, model names, photos and prices. We build within those rules: a website for your dealership, its showrooms, service centre, team, offers and used car stock, using brand assets only as your agreement allows, and linking to the manufacturer for model specifications where that is what they ask.' },
      { question: 'Should new car prices show ex-showroom or on-road?', answer: 'Show both, and say what each one includes. Buyers compare on the on-road price, so the page should list the ex-showroom price, registration and road tax, insurance and any other compulsory charge, and mark optional items such as accessories and extended warranty as optional. The Central Consumer Protection Authority\'s Guidelines for Prevention and Regulation of Dark Patterns, 2023 treat drip pricing, where parts of the price appear only later, as a dark pattern. Car prices also changed for many models when GST rates were revised from 22 September 2025, so the site needs a price list your team can update the day it changes.' },
      { question: 'What should a used car listing show?', answer: 'Everything a buyer would ask on the first call: make, model, variant, year of manufacture and registration, fuel, transmission, kilometres driven, number of owners, insurance type and expiry, the registration city and whether there is any loan on the car. Add real photos of the car itself, including the odometer and any marks, and a short note on service history if you have the records. Overstating condition or hiding a known issue is an unfair trade practice under the Consumer Protection Act, 2019, and it shows up in reviews soon enough.' },
      { question: 'Do used car dealers need to show any registration?', answer: 'Since the December 2022 amendment to the Central Motor Vehicles Rules, 1989 (notification G.S.R. 901(E)), dealers who buy and sell registered vehicles need an authorisation certificate from the registering authority, and must keep an electronic trip register for cars in their possession. If you hold that authorisation, showing it on the website with your GST number and address tells a buyer you are an established dealer and not a one car seller. We put these details in the footer and on the about page, exactly as they appear on your certificates.' },
      { question: 'Can the website show EMI and finance options?', answer: 'Yes, as long as the numbers are honest. An EMI calculator works when it states the interest rate and tenure it uses and makes clear that the final rate, down payment and approval depend on the lender. If you arrange finance through banks or NBFCs, we name them as your finance partners only with their agreement, and we never write "zero down payment" or "guaranteed approval" unless that is exactly what the lender offers, with the conditions stated next to it.' },
      { question: 'How do test drive and exchange enquiries reach us?', answer: 'Through short forms built for each job. A test drive request asks for the car, a preferred day and time and whether the buyer wants a home test drive. An exchange or sell your car form asks for the model, year, kilometres, owners and a few photos, so your evaluator can give a range before the inspection. Each enquiry goes to your sales team by email and WhatsApp, and the site carries a privacy notice and consent line in line with the Digital Personal Data Protection Act, 2023.' },
      { question: 'Do you do SEO for car dealers in Surat?', answer: 'Yes. People search by need and place: used car dealer in Adajan, second hand car in Varachha, automatic car under 8 lakh in Surat, or a model name with "on road price Surat". We build a page for each car in stock, each body type and each budget around those searches, add vehicle schema so Google understands your listings, and set up a Google Business Profile for each showroom and service centre so you show up on Maps.' },
      { question: 'How much does a car dealer website cost in Surat?', answer: COST_ANSWER('car dealer website') },
    ],
    local: {
      heading: 'Website design and SEO for car dealers in Surat',
      paragraphs: [
        'Surat buys cars the way it does business: after a lot of comparing. A family in Vesu or Pal will look at three showrooms online before visiting one, a diamond or textile trader in Varachha or Katargam asks a relative which dealer is honest and then checks the Google reviews, and a first time buyer in Adajan wants to know the on-road price and the EMI before anyone calls them back.',
        'Demand peaks around Navratri, Dhanteras and Diwali, when many Surat families like to take delivery on an auspicious day, and again at the end of the financial year. A dealer website that shows current stock, delivery timelines and festival offers with their real conditions catches those buyers when they are deciding, not after they have booked elsewhere. For used cars, buyers in Surat trust a GJ-05 car with one owner and a clear service record, so the listing should say exactly that when it is true.',
        'We build car dealer websites with a page for every car in stock, full prices with what they include, test drive and exchange forms and a clear way to call or WhatsApp. Local SEO and a Google Business Profile for each showroom help a buyer searching for a used car dealer in Adajan or an on-road price in Surat find you, and the website gives them a reason to visit you first.',
      ],
    },
  },
  {
    id: 'industry-schools',
    label: 'Schools',
    eyebrow: 'School website development in Surat',
    headline: 'Parents shortlist schools online',
    headlineMark: 'before they ask for an admission form.',
    intro:
      'A family moving to Vesu, a parent in Adajan choosing between a GSEB and a CBSE school, grandparents in Varachha asking about the Gujarati medium section: each one looks up the school first. We build school websites in Surat that answer what parents actually ask, show the fees and disclosures your board and the state expect, and turn admission season enquiries into school visits.',
    problems: [
      { title: 'Admission questions all arrive on the phone.', desc: 'Which board, which medium, the age cut off for nursery, the fee, the bus route. When the website answers none of it, the office spends every admission season repeating the same five answers to every caller, and some parents never call at all.' },
      { title: 'The disclosures are missing or out of date.', desc: 'A CBSE school is expected to keep its mandatory public disclosure current on its own website, and parents in Gujarat can now look up a private school\'s approved fee on the state Fee Regulation Committee portal. A site that shows last year\'s fee or a dead disclosure link raises doubts at exactly the wrong moment.' },
      { title: 'Notices live only in WhatsApp groups.', desc: 'Circulars, holiday lists, exam timetables and PTM dates go out on class groups and get buried. A new parent, or one who left a group, has no single place to check, and the school has no record of what was published when.' },
    ],
    builds: [
      'Admissions pages for each section, with age criteria, the process, key dates and an enquiry form',
      'Fee pages that match your FRC approved fee order, linked to the order itself',
      'A CBSE mandatory public disclosure page, or GSEB and other board details, kept up to date',
      'Notices, circulars, holiday lists and exam timetables your office can post in minutes',
      'Transport routes, timings, campus facilities, safety and staff pages',
      'Photo galleries that use only images parents have agreed to, plus local SEO and Google Business Profile setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'What does a CBSE school have to publish on its website?', answer: 'The CBSE Affiliation Bye-Laws, 2018 ask every affiliated school to develop and maintain its own website with vital information about the school, including its affiliation status, infrastructure, teachers and their qualifications, number of students, contact details, the fees charged and copies of transfer certificates issued. CBSE also asks schools to keep a mandatory public disclosure section, in the format it sets, clearly visible on the website, and to post the annual report there each year before 15 September. We build that section as a proper page your office can update, not a scanned PDF nobody can find, and you confirm every entry before it goes live.' },
      { question: 'Can the website show our fees? We are a self-financed school in Gujarat.', answer: 'Yes, and it should match your approved fee exactly. Under the Gujarat Self-financed Schools (Regulation of Fees) Act, 2017, the Fee Regulatory Committee for each zone, including the Surat zone, approves what a private school may charge, and the FRC now lets parents look up approved fee orders by school on frcgujarat.org. We set up a fee page by section and standard that shows the approved amount and what it covers, with a link to your fee order, so a parent who checks the portal sees the same figure. We never show a fee higher than the order allows.' },
      { question: 'How do we handle parents\' and children\'s data on the website?', answer: 'Carefully, because most of it is about children. The Digital Personal Data Protection Act, 2023 and the DPDP Rules notified on 13 November 2025 ask organisations to get verifiable consent from a parent before processing a child\'s personal data, as the Rules come into force in phases. We keep the admission enquiry form short (parent name, phone, the class sought and the section), run the site on HTTPS, add a clear privacy notice and consent line, and name the person parents can contact about their data. Your lawyer or data protection adviser should sign off the final wording.' },
      { question: 'Can we post photos of students and events?', answer: 'Yes, with the parents\' agreement. Annual day, sports day and Navratri photos are some of the most viewed pages on a school website, but a child\'s photo is personal data. We build galleries that work from a consent list your office keeps, avoid naming children next to their photos, and make it easy to take a picture down the day a parent asks.' },
      { question: 'What about RTE admissions?', answer: 'Seats reserved under Section 12(1)(c) of the Right to Education Act, 2009 are allotted through the Gujarat government\'s own online admission process, not through the school\'s form. Your website can explain that clearly and point parents to the official portal, so your office does not receive RTE applications it cannot accept.' },
      { question: 'Do you also build websites for preschools, colleges and coaching institutes?', answer: 'Yes. Preschools, colleges and coaching classes ask different questions, so each gets its own approach. For preschools and play schools, see our preschool website design page. For colleges and institutes, see our college website development page. For coaching classes and tuition classes, see our coaching institute website design page. A school with a pre-primary section can have its own pages for nursery and kindergarten within the same website.' },
      { question: 'Do you do SEO for schools in Surat?', answer: 'Yes. SEO is part of every school web design project we take on, because parents search by board, area and class: CBSE school in Vesu, English medium school in Adajan, GSEB school near Pal, nursery admission in Surat. We build a page for each section and board around those searches, add school schema so Google understands who you are, and set up your Google Business Profile with the right category, timings, photos and admission dates. That is how a school website earns a better Google ranking than a one page site; nobody can honestly promise the top spot. If you also want digital marketing for admission season, we can run it, but a website that answers parents is the part that keeps working all year.' },
      { question: 'Why work with a website developer instead of a school ERP vendor\'s template?', answer: 'Many ERP and school management companies include a basic website, and their parent apps are good at fees, attendance and homework. A template site from them rarely does the job of winning admissions: the same layout as every other school on that ERP, little control over SEO and pages your office cannot easily change. We build the public website as its own custom site from a blank page, and link it to your ERP or parent app for logins and online fee payment, so each system does what it is good at.' },
      { question: 'How much does a school website cost in Surat?', answer: COST_ANSWER('school website') },
    ],
    local: {
      heading: 'School website development and SEO in Surat',
      paragraphs: [
        'Surat parents choose schools from a wider spread than most cities: GSEB schools in Gujarati and English medium, CBSE and ICSE schools, international schools along Vesu, Dumas Road and Althan, and long established trust schools in Athwa, Nanpura and Varachha. A family that has just moved into a tower in Pal or Palanpur, or a diamond or textile family in Katargam looking for an English medium school, usually knows the area and the board they want and searches for exactly that.',
        'Admission enquiries start months before the new session, which begins in June for GSEB schools and in April for CBSE schools, and RTE admissions follow the state\'s own schedule. A school website that shows the age criteria, the steps, the dates and the approved fee for the coming year before parents ask saves your office hundreds of calls and brings the visits forward.',
        'We build school websites with a page for each section and board, admissions and fee pages your office keeps current, board and FRC disclosures where parents can find them, a notice board and transport details, and galleries that respect parents\' consent. Local SEO and a Google Business Profile help a parent searching for a CBSE school in Vesu or an English medium school in Adajan find you, and the website gives them a reason to book a visit.',
      ],
    },
  },
  {
    id: 'industry-diagnostic-labs',
    label: 'Diagnostic labs',
    eyebrow: 'Pathology lab and diagnostic centre website design in Surat',
    headline: 'Patients compare labs online',
    headlineMark: 'before they give a sample.',
    intro:
      'A doctor writes a CBC, a thyroid profile and an HbA1c on a slip, and the patient opens Google to find a lab nearby that is open early, collects at home and sends the report on WhatsApp. We build websites for pathology labs and diagnostic centres in Surat that show the tests you run, what they cost, how to prepare and how to book a home collection, and that keep your NABL accreditation claim exactly within the rules.',
    problems: [
      { title: 'Patients cannot find the test or the price.', desc: 'Most people search for the test their doctor wrote, a lipid profile or a vitamin D test, and want to know the price, whether they need to fast and when the report will come. A lab site that shows only a phone number and a stock photo of test tubes sends them to the chain that answers all of it on one page.' },
      { title: 'Home collection requests get lost.', desc: 'Bookings arrive by phone, WhatsApp and Instagram messages, with no address, no preferred time slot and no list of tests. The collection staff call back three times to sort it out, and by then the patient has booked elsewhere.' },
      { title: 'The accreditation claim is vague or wrong.', desc: 'A loose "NABL accredited lab" on the homepage, the NABL symbol next to tests that are not in your scope, or the symbol used for a collection centre that is not itself accredited: NABL\'s own policy treats each of these as misuse. Patients and referring doctors trust a lab that shows its certificate number and scope plainly.' },
    ],
    builds: [
      'A searchable test directory with price, sample type, fasting and preparation notes, and report time for each test',
      'Health packages and profiles listed with every test they include, so patients can compare them line by line',
      'Home sample collection booking with address, area, preferred slot and the tests needed, sent to your team on WhatsApp',
      'A report download link to your existing lab software, so patients get results without calling the front desk',
      'An accreditation page with your NABL certificate number and scope, and branch or collection centre pages with timings and maps',
      'Pages for referring doctors and corporate health checkups, plus local SEO and Google Business Profile setup for each branch',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can we show the NABL logo on our lab website?', answer: 'Yes, if your lab is accredited, and only within the rules NABL sets in its NABL 133 policy on the use of the NABL symbol. An accredited lab may claim accreditation on its website, but the claim must relate only to the tests and the location covered by its scope, a written claim has to carry the accreditation certificate number, and the website must make clear which tests are covered and which are not. The symbol cannot be used by a collection centre, franchisee or partner lab that is not itself accredited. We build an accreditation page with your certificate number and a link to your scope, mark accredited tests in the test directory, and keep the symbol off everything else. If your accreditation lapses or is suspended, the claim has to come down, and the CMS lets you do that in minutes.' },
      { question: 'Can the website show our test prices?', answer: 'Yes, and it should. Patients compare labs on price more than almost anything else, and a clear price with what is included, the sample type and the report time earns more bookings than "call for rates". We set up the test directory so your team can change prices and packages in the CMS without a developer, and add a note where a doctor\'s prescription is needed. We keep the copy factual: no promises of a cure, a diagnosis or a guaranteed result, and no claims a lab cannot stand behind.' },
      { question: 'How do patients download their reports?', answer: 'Most labs in Surat already use lab software that generates reports and a patient login. We do not rebuild that. We add a clear "Download report" link on every page that goes to your software\'s secure report portal, or set up a lookup by report ID and registered mobile number if your software supports it, so patients stop calling the front desk for a PDF.' },
      { question: 'Our reports are health data. How do you handle patient privacy?', answer: 'Carefully. Test names, results and even a booking for a particular test are personal data about a person\'s health, and the Digital Personal Data Protection Act, 2023 and the DPDP Rules notified in November 2025 ask labs to collect only what they need, with clear consent and a named contact for data requests. We keep the booking form short (name, mobile, address, area, slot and tests), run the site on HTTPS, add a privacy notice and consent line, and never store reports on the website itself. Your lawyer or data protection adviser should sign off the final wording.' },
      { question: 'Do we need to show our clinical establishment registration?', answer: 'Clinical laboratories in Gujarat come under the Gujarat Clinical Establishments (Registration and Regulation) Act, 2021, and the rules ask an establishment to display its certificate of registration in a prominent place. That requirement is about your premises, but showing the registration details on the website as well, alongside the name and qualifications of the pathologist who signs your reports, is a simple way to earn a patient\'s trust. You confirm every detail before it goes live.' },
      { question: 'We have several branches and collection centres. Can one website handle that?', answer: 'Yes. Each branch or collection centre gets its own page with the address, timings, map, phone and the services available there, and its own Google Business Profile, so a patient searching for a pathology lab near them in Adajan or a diagnostic centre in Varachha finds the right one. Where a centre only collects samples and sends them to your main lab for testing, we say so plainly, so the accreditation claim stays accurate.' },
      { question: 'Do you do SEO for pathology labs in Surat?', answer: 'Yes. People search for the test and the area together: thyroid test in Vesu, blood test home collection in Surat, full body checkup price, vitamin D test near me. We build pages for your most searched tests and packages, add DiagnosticLab schema so Google understands who you are, and set up your Google Business Profile with the right category, timings, photos and booking link. That is how a lab website earns a better Google ranking over time; nobody can honestly promise the top spot. If you want digital marketing on top, for example for a monsoon fever panel or a winter health package, we can run it, but the website that answers patients is what keeps bringing bookings.' },
      { question: 'How much does a diagnostic lab website cost in Surat?', answer: COST_ANSWER('lab website') },
    ],
    local: {
      heading: 'Pathology lab and diagnostic centre website design and SEO in Surat',
      paragraphs: [
        'Surat has national lab chains with collection centres in every part of the city, hospital labs, and independent pathology labs and diagnostic centres run by local pathologists, many of them near the clinics and hospitals of Majura Gate, Athwa, Adajan and Varachha. Independent labs win on trust, speed and a pathologist patients can talk to, but online the chains look bigger because their websites list every test with a price and a booking button.',
        'Home sample collection has changed how patients choose. A family in Pal or Vesu books a fasting blood test the night before and expects someone at the door at seven in the morning; an elderly patient in Katargam needs a collection at home every month. A website that takes the booking with the address, slot and tests, and confirms it on WhatsApp, is often the difference between a lab that grows and one that waits for walk-ins.',
        'We build lab websites with a test directory your team keeps current, packages patients can compare, home collection booking, a report download link, branch and collection centre pages, and an accreditation page that follows NABL\'s rules to the letter. Local SEO and a Google Business Profile for each branch help a patient searching for a blood test or a diagnostic centre near them find you, and the website gives them a reason to book.',
      ],
    },
  },
  {
    id: 'industry-psychologists',
    label: 'Psychologists',
    eyebrow: 'Psychologist and counsellor website design in Surat',
    headline: 'People look for a therapist quietly,',
    headlineMark: 'late at night, on their phone.',
    intro:
      'A student in Vesu who has stopped sleeping before exams, a couple in Adajan who keep having the same fight, a parent in Varachha worried about a child who will not speak at school: most people search for a psychologist or counsellor privately, long before they tell anyone. We build websites for psychologists and counsellors in Surat that explain who you help and how, show your qualifications and registration honestly, and make it easy and private to book a first session.',
    problems: [
      { title: 'Visitors cannot tell whether you can help them.', desc: 'A page that says "counselling for all problems" tells a worried reader nothing. They want to know whether you work with teenagers, couples, anxiety, grief or workplace stress, what a first session looks like, how long therapy usually runs and what it costs. Without that, the decision to reach out gets put off again.' },
      { title: 'Credentials are unclear or overstated.', desc: 'Clinical psychologist, counselling psychologist, counsellor and life coach mean different things, and only one of them needs registration with the Rehabilitation Council of India. A site that blurs them, or shows a list of certificates with no registration details, makes careful clients and referring doctors hesitate.' },
      { title: 'Booking feels exposed.', desc: 'Many people do not want to explain their problem to a receptionist on the phone, or to fill in a long form about their history before they have even met you. A site with only a phone number, or an enquiry form that asks for too much, loses exactly the people who were brave enough to look.' },
    ],
    builds: [
      'Pages for the people and concerns you work with, such as anxiety, depression, relationships, children and adolescents, grief and workplace stress',
      'A profile for each psychologist or counsellor with qualifications, approach, languages spoken and, for clinical psychologists, RCI registration details',
      'A clear "what to expect" page covering the first session, session length, fees, cancellations and confidentiality',
      'Private booking for in-person and online sessions, with a short form or WhatsApp and nothing more than you need to schedule',
      'Pages for assessments, school and parent guidance, or corporate wellbeing work if you offer them, and an articles section you can write in your own voice',
      'A visible note on what to do in a crisis, with helpline numbers, plus local SEO and Google Business Profile setup',
    ],
    caseIds: [],
    faqs: [
      { question: 'Do we need to show RCI registration on the website?', answer: 'If you practise as a clinical psychologist, yes, it is worth showing. Section 13 of the Rehabilitation Council of India Act, 1992 says that no person may practise as a rehabilitation professional anywhere in India without a recognised qualification and enrolment on the Central Rehabilitation Register, and clinical psychologists are one of the professions the RCI registers. The Mental Healthcare Act, 2017 also ties the title of clinical psychologist to an RCI recognised qualification. We add your name, qualification and CRR number to your profile, so a client or referring doctor can check it. If you are a counselling psychologist or counsellor without RCI registration, we describe your qualifications and training accurately and never use the title clinical psychologist for you.' },
      { question: 'Are counsellors regulated in the same way?', answer: 'Not yet in the same way. The RCI registers clinical psychologists and a few specific counselling roles linked to rehabilitation, and general counselling has no open national register today. The National Commission for Allied and Healthcare Professions Act, 2021 lists psychologists among the professions it will regulate, but its registers are not yet running. Because the rules are still settling, we keep every title and qualification on your site exactly as it appears on your certificates, which is also what an informed client looks for.' },
      { question: 'Can the website make claims about results?', answer: 'We keep it factual and kind. No promises to cure anxiety in six sessions, no before and after stories, no client testimonials that could identify someone, and nothing that pressures a person who is struggling. Instead we explain the approaches you use, such as CBT or family therapy, what the process looks like and who it tends to suit. That tone builds more trust with the people you want to reach, and you approve every word before launch.' },
      { question: 'How do you handle confidentiality and client data on the website?', answer: 'With great care, because even an enquiry to a psychologist reveals something about a person\'s mental health. The Mental Healthcare Act, 2017 gives people with mental illness a right to confidentiality, and the Digital Personal Data Protection Act, 2023 and the DPDP Rules notified in November 2025 ask you to collect only what you need, with clear consent. We keep the booking form to a name, a phone or email, the preferred mode and time, and an optional line about what they want help with. The site runs on HTTPS, enquiries go only to you, and session notes never touch the website. Your lawyer or adviser should sign off the privacy notice.' },
      { question: 'Can clients book online therapy sessions through the website?', answer: 'Yes. Many Surat psychologists and counsellors now see clients from across Gujarat and abroad by video. We add a separate online sessions page with how it works, the platform you use, the time zones you can see clients in, fees and payment by link, and a booking route that lets a client choose online or in person. Clients searching for online counselling in Gujarati or Hindi are a real audience, and the page can say clearly which languages you work in.' },
      { question: 'Should the website include crisis information?', answer: 'Yes. A small number of visitors will arrive in real distress, often at night when you cannot answer. We add a calm, clearly placed note saying the practice is not an emergency service, with the national Tele MANAS helpline (14416) and emergency numbers, so nobody leaves your site without somewhere to turn.' },
      { question: 'Do you do SEO for psychologists in Surat?', answer: 'Yes. People search in plain words: psychologist in Surat, counsellor near me, child psychologist in Adajan, marriage counselling in Surat, online therapy in Gujarati. We build a page for each concern and service you offer around those searches, add schema so Google understands your practice, and set up your Google Business Profile with the right category, hours and booking link. That is how a therapy practice earns a better Google ranking over time; nobody can honestly promise the top spot. Digital marketing for a practice like yours should be gentle and accurate, and the website that answers people\'s questions is what keeps bringing first sessions.' },
      { question: 'How much does a psychologist website cost in Surat?', answer: COST_ANSWER('psychologist or counselling practice website') },
    ],
    local: {
      heading: 'Psychologist and counsellor website design and SEO in Surat',
      paragraphs: [
        'Surat has many more people looking for help than it used to. Students preparing for board exams and competitive entrance tests, young professionals in new jobs, couples, and parents of children with learning or behaviour concerns now search openly for a psychologist or counsellor, while many families still prefer a practice that is discreet. Practices around Ghod Dod Road, Athwa, Adajan, Vesu and Citylight, and counsellors who work entirely online, compete for the same few searches.',
        'In a city where Gujarati, Hindi and English are all spoken at home, the language a therapist works in matters as much as the method. A website that says plainly which languages you offer, who you work with, what a first session involves and what it costs answers the questions a hesitant person would never ask on the phone.',
        'As a website developer and designer for psychologists and counsellors, we build sites with pages for the concerns you work with, honest profiles with RCI details where they apply, a clear what to expect page, private booking for in-person and online sessions, and crisis information that is easy to find. Local SEO and a Google Business Profile help someone searching for a psychologist or counsellor in Surat find you, and a calm, careful website gives them the confidence to book.',
      ],
    },
  },
  {
    id: 'industry-dietitians',
    label: 'Dietitians',
    eyebrow: 'Dietitian and nutritionist website design in Surat',
    headline: 'People find a diet plan online,',
    headlineMark: 'then look for the person behind it.',
    intro:
      'A new mother in Vesu who wants to lose pregnancy weight without giving up a Jain diet, an office worker in Adajan just told his sugar is borderline, a college student in Piplod with PCOS, a parent in Pal whose child eats nothing but snacks: they all search for a dietitian or nutritionist on their phone and compare a few names before they book. We build websites for dietitians and nutritionists in Surat that explain what you specialise in, show your qualifications honestly and make it easy to book a consultation, in person or online.',
    problems: [
      { title: 'Every page looks like a weight loss advert.', desc: 'A home page with a before and after photo and "lose weight fast" tells a careful visitor nothing about you. They want to know whether you work with diabetes, thyroid, PCOS, pregnancy, children, sports or kidney diets, what a consultation includes, how often you follow up and whether your plans fit the food they actually cook at home.' },
      { title: 'Qualifications are hard to check.', desc: 'Dietitian, clinical nutritionist, health coach and wellness influencer all look the same on Instagram. A site that hides your degree, hospital experience or Registered Dietitian status behind a logo and a slogan makes doctors less likely to refer patients and makes clients wonder who they are paying.' },
      { title: 'Online clients cannot start without a phone call.', desc: 'Many Surat dietitians now see clients from across Gujarat, Mumbai and abroad by video. When the only route is "call for details", a person in another time zone gives up. There is no slot to pick, no fee to see in advance and no way to pay, so the enquiry never becomes a first consultation.' },
    ],
    builds: [
      'Pages for each area you work in, such as weight management, diabetes and prediabetes, PCOS and thyroid, pregnancy and new mothers, children, sports nutrition and clinical diets for kidney, heart or liver conditions',
      'A profile for each dietitian or nutritionist with degrees, Registered Dietitian status where it applies, hospital or clinic experience and the languages you consult in',
      'A clear page on how your programmes work: the first consultation, follow ups, how plans fit vegetarian, Jain and Gujarati home cooking, and what is included in each plan',
      'Online consultation booking with time slots, payment by link and WhatsApp follow up, for clients in Surat, across India and abroad',
      'A recipes and articles section you can update yourself, plus a separate shop page with your FSSAI details if you sell supplements, mixes or meal boxes',
      'Local SEO, schema and Google Business Profile setup for searches like dietitian near me, nutritionist in Vesu or PCOS diet consultation in Surat',
    ],
    caseIds: [],
    faqs: [
      { question: 'Do dietitians and nutritionists need a registration to show on the website?', answer: 'There is no single compulsory licence for dietitians today in the way there is for doctors, but that is changing. The National Commission for Allied and Healthcare Professions Act, 2021 lists dieticians, including clinical and food service dieticians, and nutritionists, including public health nutritionists, among the allied and healthcare professions it regulates, and as its councils and registers come into force, enrolment will become the formal record of your practice. Until then the best known credential is Registered Dietitian (RD), awarded by the Indian Dietetic Association after a nutrition degree, a postgraduate qualification, IDA life membership and a supervised internship at a recognised hospital. We show your degrees, RD status and any registration number exactly as they appear on your certificates, and never call a nutrition coach a registered dietitian.' },
      { question: 'Can the website promise weight loss results?', answer: 'We keep it honest. The Advertising Standards Council of India code says advertising must not mislead and that claims must be backed by evidence, so a promise like "lose 10 kg in 30 days" is a risk as well as a turn off for the clients you want. Instead we explain your approach, what a programme involves and who it tends to suit. Client stories appear only if they are real, given with written consent and never edited to sound bigger. You approve every word before launch.' },
      { question: 'We also post diet tips on Instagram. How does that fit with the website?', answer: 'Well, because the website is where your qualifications live. ASCI guidance for influencers says that people giving health and nutrition advice should hold a relevant qualification, such as a nutritionist or dietician, which is exactly what sets you apart from wellness accounts with no training. We link your Instagram and YouTube from the site, turn your best posts into articles Google can find, and make sure every post can lead a follower to a page that shows who you are and how to book.' },
      { question: 'We sell supplements, protein mixes or meal boxes. What should the website show?', answer: 'Selling food, including health supplements, mixes and delivered meals, needs FSSAI registration or a licence, and your licence number should appear on the shop pages and on the labels. We build a separate shop or meal plan page with ingredients, prices and your FSSAI details, keep it apart from your consultation pages so your advice never looks like a sales pitch, and avoid any claim that a product treats or cures a disease. Check the claims on each label with whoever handles your FSSAI compliance.' },
      { question: 'Can clients book and pay for online consultations through the website?', answer: 'Yes. We add an online consultation page that explains how it works, the call platform you use, the time zones you can see clients in, how follow ups and plan changes happen, and your fees through the packages you choose. Clients pick a slot, pay by link and get a confirmation on WhatsApp or email, so someone in Ahmedabad, Mumbai or Dubai can start the same evening they find you.' },
      { question: 'How do you handle client health information on the website?', answer: 'Carefully, because a diet enquiry often mentions a condition, a medicine or a weight. The Digital Personal Data Protection Act, 2023 asks you to collect only what you need, with clear consent. We keep the booking form short, ask for blood reports and history only after the client has booked and through a channel you choose, run the site on HTTPS and send enquiries only to you. Your adviser should sign off the privacy notice.' },
      { question: 'Do you do SEO for dietitians and nutritionists in Surat?', answer: 'Yes. People search in plain words: dietitian in Surat, nutritionist near me, diabetes diet plan Surat, PCOS dietitian in Adajan, online dietitian in Gujarati. We build a page for each area you work in around those searches, add schema so Google understands your practice, and set up your Google Business Profile with the right category, hours and booking link. That is how a nutrition practice earns a better Google ranking over time; nobody can honestly promise the top spot.' },
      { question: 'How much does a dietitian website cost in Surat?', answer: COST_ANSWER('dietitian or nutritionist website') },
    ],
    local: {
      heading: 'Dietitian and nutritionist website design and SEO in Surat',
      paragraphs: [
        'Surat eats well, and more people here now want help eating better. Diabetes, thyroid and PCOS are common worries, new mothers want to get back in shape, and families with Jain, Swaminarayan or plain Gujarati vegetarian kitchens want a plan that works with the food they already cook. Dietitians and nutritionists in Vesu, Adajan, Piplod, Athwa, Citylight and Pal, clinical dietitians at hospitals, and nutritionists who consult entirely online all compete for the same searches.',
        'Most of the sites they compete with are thin: a slogan, a phone number and a transformation photo. A website that names the conditions you work with, shows your training, explains what a programme includes and lets someone book and pay online stands out quickly, both to clients and to the doctors and gyms who might refer them to you.',
        'As a website developer and web design company for dietitians and nutritionists, we build sites with pages for each area you work in, honest profiles, a clear programme page, online consultation booking and, if you need it, a separate shop with your FSSAI details. Our SEO, Google Business Profile setup and careful digital marketing help someone searching for a dietitian or nutritionist in Surat find you, and the website gives them a reason to book.',
      ],
    },
  },
  {
    id: 'industry-pharmacies',
    label: 'Pharmacies',
    eyebrow: 'Pharmacy and medical store website design in Surat',
    headline: 'People search for the medicine first,',
    headlineMark: 'then for a chemist they can trust nearby.',
    intro:
      'A son in Adajan looking for a store that keeps his father\'s heart medicines in stock, a mother in Vesu who needs a fever syrup at eleven at night, a family in Katargam with a monthly diabetes order, a patient leaving a hospital on Ring Road with a long prescription: they all open Google Maps or search for a pharmacy or medical store near them. We build websites for pharmacies and medical stores in Surat that show your timings, delivery area and licence details clearly and let people send a prescription on WhatsApp, while keeping every page within the rules that govern how medicines can be sold and advertised.',
    problems: [
      { title: 'Nobody can tell if you are open or what you stock.', desc: 'Most medical stores in Surat have a Google listing with old timings and no website at all. A person looking for a 24 hour chemist, home delivery or a hard to find brand has no way to check before calling, so they go to the chain or the app that answers their question on screen.' },
      { title: 'Online ordering is copied from a big e-pharmacy, with all its risks.', desc: 'A cart that lets anyone buy prescription medicines without a valid prescription, discount banners on Schedule H drugs or a "cures diabetes" claim on a product page is exactly what drug inspectors and the courts have acted against. A neighbourhood pharmacy does not need that risk to win orders.' },
      { title: 'Regular customers drift away to apps.', desc: 'Families with monthly orders for blood pressure, thyroid or diabetes medicines are the core of a good store. When reordering means a phone call during busy hours and there is no reminder, no repeat order route and no clear delivery promise, those families quietly move to an app that remembers them.' },
    ],
    builds: [
      'A clear store page for each branch with timings, a 24 hour or late night note where it is true, the delivery area by locality, parking and a map, so Google and customers see the same details',
      'Prescription upload by WhatsApp or a secure form, checked by your registered pharmacist before anything is packed, with no option to buy prescription medicines without a valid prescription',
      'Pages for what you actually offer: home delivery, monthly refill orders for chronic care, generic alternatives your pharmacist can discuss, surgical and medical devices, baby care, Ayurvedic products and health checks by tie up labs',
      'Your drug licence numbers, the name of the registered pharmacist and your GST details shown plainly in the footer and on the about page',
      'A product catalogue for over the counter items, cosmetics, nutrition and wellness products, written without disease cure claims, with any FSSAI licence shown on food and supplement pages',
      'Local SEO, schema and Google Business Profile setup for searches like medical store near me, 24 hour pharmacy in Surat, chemist in Adajan or medicine home delivery in Vesu',
    ],
    caseIds: [],
    faqs: [
      { question: 'Can a pharmacy sell medicines online through its website?', answer: 'Only within the law, and the law here is still catching up. India has no final rules for e-pharmacies yet; the Draft E-Pharmacy Rules of 2018 were never notified. In December 2018 the Delhi High Court stayed the online sale of medicines by unlicensed online pharmacies, and in late 2019 the Drugs Controller General of India asked all states to enforce that order. What still applies is the Drugs and Cosmetics Act, 1940 and its Rules: every sale must be made by a licensed seller from licensed premises, and Schedule H, H1 and X medicines need a valid prescription from a registered medical practitioner, checked by a registered pharmacist. So we build your website as an ordering route for your own licensed store: customers send a prescription, your pharmacist checks it and calls back, and the medicine is billed and dispatched from your premises. We never build an open cart for prescription medicines. Check the exact delivery model with your drug licence consultant or the Gujarat Food and Drugs Control Administration before launch.' },
      { question: 'What are we not allowed to say about medicines on our website?', answer: 'More than most store owners expect. The Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 bars advertising any drug in a way that suggests it treats or prevents the conditions listed in its Schedule, which includes diabetes, obesity, heart diseases, cancer, cataract, glaucoma and tuberculosis, and its definition of an advertisement covers notices, labels and other documents, which in practice includes web pages. Prescription medicines under Schedules H, H1 and X cannot be freely advertised to the public. So your site talks about your service, your pharmacist and your delivery, not about what a medicine will cure, and offers on medicines are kept to what your licence consultant approves.' },
      { question: 'Which licence details should a medical store show on its website?', answer: 'Show what proves you are a real, licensed pharmacy. That means your retail drug licence numbers issued by the Gujarat Food and Drugs Control Administration, the name and registration of the pharmacist in charge, your GST number, the full store address and, if you sell supplements, health drinks or packaged foods, your FSSAI licence on those pages. We place these in the footer and on the about page exactly as they appear on your certificates, so customers, doctors and hospitals referring patients can check them in seconds.' },
      { question: 'We are a small medical store, not a chain. Is a website worth it?', answer: 'Yes, if it is built for what customers check. A single medical store wins on things the big apps cannot match: a pharmacist who knows the family, delivery within the hour in your area, the brands local doctors prescribe and someone who answers WhatsApp. A small, fast website with your timings, delivery area, prescription upload and licence details, plus a well kept Google Business Profile, is often enough to show up for "medical store near me" in your locality and to keep regular customers from drifting away.' },
      { question: 'Can the website handle monthly orders for regular customers?', answer: 'Yes. We add a simple refill page where a regular customer can send their repeat prescription and preferred delivery date, and your team can confirm on WhatsApp. Because chronic medicines are usually prescription medicines, each refill still goes through your pharmacist against a valid prescription, and the site never stores more personal or health information than you need, in line with the Digital Personal Data Protection Act, 2023.' },
      { question: 'Do you do SEO for pharmacies and medical stores in Surat?', answer: 'Yes. People search in plain words: medical store near me, chemist in Adajan, 24 hour pharmacy Surat, medicine home delivery in Vesu, surgical store near New Civil Hospital. We build a page for each branch and service around those searches, add pharmacy schema, and set up your Google Business Profile with the right category, hours, delivery area and photos. That is how a pharmacy earns a better Google ranking over time; nobody can honestly promise the top spot. We keep any paid digital marketing clear of prescription medicines.' },
      { question: 'How much does a pharmacy website cost in Surat?', answer: COST_ANSWER('pharmacy or medical store website') },
    ],
    local: {
      heading: 'Pharmacy and medical store website design and SEO in Surat',
      paragraphs: [
        'Surat has medical stores on almost every main road, from the chemists clustered around New Civil Hospital, SMIMER and the private hospitals on Ring Road and Majura Gate to the family pharmacies of Adajan, Pal, Vesu, Katargam, Varachha and Udhna. Many are open late, many deliver, and most still depend on walk in customers and word of mouth while national apps take the online orders.',
        'The pharmacies that hold their ground online are the ones whose details are easy to trust: correct timings, a delivery area, a pharmacist you can talk to, licence numbers in plain sight and a quick way to send a prescription. Very few Surat medical stores have that today, which makes it a real opening for an independent store or a small local chain.',
        'As a website developer and web design company for pharmacies and medical stores, we build sites with store pages, prescription upload checked by your pharmacist, refill orders and a careful product catalogue. Our SEO, Google Business Profile setup and digital marketing within the drug advertising rules help someone searching for a pharmacy or medical store in Surat find you, and the website gives them a reason to order from you.',
      ],
    },
  },
  {
    id: 'industry-vet-clinics',
    label: 'Vet clinics',
    eyebrow: 'Vet clinic and pet clinic website design in Surat',
    headline: 'When a pet is unwell, owners search',
    headlineMark: 'for a vet they can reach tonight.',
    intro:
      'A family in Vesu whose puppy needs its first vaccines, a cat owner in Adajan worried about a pet that has stopped eating, a couple in Citylight looking for someone to sterilise their dog, a pet parent in Pal searching for a clinic that is open late: they all pick up their phone and search for a vet or pet clinic near them. We build websites for vet clinics and pet clinics in Surat that show who the vets are, what you treat, when you are open and what to do in an emergency, written within the Veterinary Council of India\'s rules on how vets may present themselves.',
    problems: [
      { title: 'Owners cannot tell if you are open or what to do in an emergency.', desc: 'Most pet clinics in Surat rely on an old Google listing and a phone number. When a dog has swallowed something at ten at night, the owner needs to see at once whether you are open, whether you take emergencies and how to reach you, and the clinic that makes that clear gets the call.' },
      { title: 'The services that bring regular visits are invisible.', desc: 'Vaccination schedules, deworming, sterilisation, dental cleaning, grooming and boarding are what turn a one time visit into years of care. If none of it is listed, owners book grooming at one place, boarding at another and come to you only when something goes wrong.' },
      { title: 'Generic websites make claims a vet should not make.', desc: 'Template sites for pet businesses are full of "best vet in the city" banners, discount coupons and thank you letters from clients. The Veterinary Council of India\'s code of ethics restricts that kind of self promotion, and it does nothing to tell an anxious owner who will actually examine their pet.' },
    ],
    builds: [
      'Vet profiles with qualifications, registration with the Veterinary Council and the animals each vet sees, from dogs and cats to birds, rabbits and small pets',
      'A clear timings and emergency section on every page: clinic hours, whether you see emergencies after hours, what an owner should do on the way and a one tap call button',
      'Service pages for consultation, vaccination and deworming schedules, sterilisation and surgery, dental care, diagnostics, grooming, boarding and home visits, written as plain information for owners',
      'Appointment requests by WhatsApp or a short form that ask for the pet\'s name, species, age and the problem, so your front desk can plan the day',
      'Pet care guides your team can post, such as a puppy vaccination calendar or summer care for dogs in Surat, written without cure claims',
      'Local SEO, veterinary schema and Google Business Profile setup for searches like vet near me, pet clinic in Vesu, dog doctor in Adajan or 24 hour vet in Surat',
    ],
    caseIds: [],
    faqs: [
      { question: 'What can a vet clinic say on its website under the Veterinary Council of India rules?', answer: 'The Indian Veterinary Council Act, 1984 lets the Council set standards of professional conduct and a code of ethics, and the Council did so in its 1992 regulations on professional conduct, etiquette and the code of ethics for veterinary practitioners. Those regulations restrict a veterinarian from soliciting clients through advertisements and from publishing cases or letters of thanks from clients for publicity, while allowing formal announcements such as opening a practice, a change of address or a return to practice. So we build your website as factual information: who your vets are and their qualifications, what you treat, your facilities, timings, location and how to book. We leave out "best vet" claims, discount offers and promotional client testimonials. Check the final content with your state veterinary council if you are unsure about any page.' },
      { question: 'Who should we name as the vet on the website?', answer: 'Only registered veterinary practitioners should be presented as the people who examine and treat animals. Section 30 of the Indian Veterinary Council Act, 1984 says that no person other than a registered veterinary practitioner shall practise veterinary medicine, with a narrow exception for minor veterinary services such as vaccination and dressing of wounds given by permitted staff under a registered vet\'s supervision. We show each vet\'s name, qualifications and registration on their profile, and describe assistants, groomers and boarding staff by their real roles.' },
      { question: 'Can owners book appointments and emergency visits online?', answer: 'Owners can request routine appointments online, and we set the form or WhatsApp route to match your consulting hours. Emergencies are different: the website should tell the owner to call, show your number in large type on every page, and say plainly whether you see emergencies after hours or, if you do not, where they can go. We never let an online form stand in for a phone call when an animal is in danger.' },
      { question: 'We also offer grooming, boarding and a pet shop. Can that all go on one site?', answer: 'Yes. Most Surat pet clinics earn steady income from grooming, boarding and selling pet food and accessories alongside consultations. We give each service its own page with what is included, timings and how to book, so owners searching for dog grooming in Piplod or cat boarding in Adajan find you. Products are described plainly, and any medicines you dispense are kept off open sale and handled at the clinic.' },
      { question: 'Do you do SEO for vet clinics and pet clinics in Surat?', answer: 'Yes. Owners search in simple words: vet near me, pet clinic in Vesu, dog doctor in Adajan, cat vet in Surat, puppy vaccination near Citylight, 24 hour vet Surat. We build service and area pages around those searches, add veterinary care schema, and set up your Google Business Profile with the right category, hours, emergency details and real photos of the clinic. That is how a clinic earns a better Google ranking over time; nobody can honestly promise the first position. Any digital marketing we run stays factual, in line with the code of ethics.' },
      { question: 'How much does a vet clinic website cost in Surat?', answer: COST_ANSWER('vet clinic or pet clinic website') },
    ],
    local: {
      heading: 'Vet clinic and pet clinic website design and SEO in Surat',
      paragraphs: [
        'Pet ownership has grown quickly in Surat\'s newer residential areas. Families in Vesu, Pal, Adajan, Citylight, Piplod and Althan now keep dogs, cats and birds in apartments, and they want a vet close by, a clinic that is open after office hours and someone who will explain vaccines, diet and care in plain words.',
        'Most of these owners find a vet the same way: a search on Google or Google Maps, a look at the timings and photos, and a call. A clinic with a clear website, correct hours, named vets and an obvious emergency number stands out, because very few Surat pet clinics have one today.',
        'As a website developer and web design company for vet clinics and pet clinics, we build sites with vet profiles, service and emergency pages, appointment requests and pet care guides. Our SEO, Google Business Profile setup and digital marketing within the veterinary code of ethics help someone searching for a vet clinic or pet clinic in Surat find you, and the website gives them the confidence to bring their pet in.',
      ],
    },
  },
  {
    id: 'industry-preschools',
    label: 'Preschools',
    eyebrow: 'Preschool and play school website design in Surat',
    headline: 'Parents choose a preschool',
    headlineMark: 'they can picture their child in.',
    intro:
      'A young couple in Vesu looking for a playgroup for their two and a half year old, a working mother in Adajan who needs a play school with daycare until six, grandparents in Varachha asking whether the nursery teaches in Gujarati or English: they all search first and visit only the two or three preschools that answered their questions online. We build websites for preschools and play schools in Surat that show your classrooms, your teachers, the age for each class, your timings and how admission works, and that make booking a visit easy.',
    problems: [
      { title: 'Parents cannot tell which class their child fits.', desc: 'Playgroup, nursery, junior KG and senior KG mean different ages at different preschools, and Gujarat now sets minimum ages for preschool and for Class 1. When the website does not say which class a child born in a given month will join, every parent has to call, and many simply move on to the next search result.' },
      { title: 'A franchise banner hides the centre that parents will actually visit.', desc: 'Many Surat play schools run under a national brand, and their only online presence is a line on the franchisor\'s page. Parents want to see this centre: its rooms, its outdoor area, the teachers in it, its address and its timings. Independent preschools often have even less, just an Instagram page and a phone number.' },
      { title: 'Safety and care questions go unanswered.', desc: 'Before a parent leaves a three year old anywhere, they want to know who picks the child up, how many children sit with one teacher, whether there is CCTV, what happens when a child is unwell and what the child will eat. A site full of cartoon graphics and "best preschool" banners answers none of that.' },
    ],
    builds: [
      'Class pages for playgroup, nursery, junior KG and senior KG with the age for each class, the daily routine, the class size and what a child does through the day',
      'An admission section with the steps, the documents needed, key dates and a short enquiry form or WhatsApp button to book a school visit',
      'Teacher and centre pages with real photos of your classrooms, play area and staff, their training and the languages they speak with children',
      'Daycare, after school, summer camp and activity pages, such as phonics, art, music or abacus, each with its own timings and age group',
      'A parents corner for the holiday list, notices, monthly themes and event photos, shared only with consent, so the website is not just a brochure',
      'Local SEO, school schema and Google Business Profile setup for searches like preschool in Vesu, play school near me, nursery admission in Adajan or daycare in Pal',
    ],
    caseIds: [],
    faqs: [
      { question: 'Does a preschool in Gujarat need to be registered, and should the website say so?', answer: 'Yes on both counts. Gujarat\'s Pre-Primary Education Policy of May 2023 brought private preschools under the District Primary Education Officer or District Education Officer, and revised rules announced in 2025 made online registration with the state education department mandatory for private preschools, with a registration certificate issued on the basis of the preschool\'s self declaration. Rules like these have been revised more than once, so confirm the current position with your DPEO or the Directorate of Primary Education. Once you hold the certificate, we show the registration details on your about and admission pages, because a parent who checks is reassured to find them.' },
      { question: 'What age should our website give for each class?', answer: 'The ages you actually follow, written plainly against each class. Under the 2023 policy a child must be at least three years old by 1 June of the academic year to join preschool in Gujarat, and the state now requires six completed years for admission to Class 1. That means a family needs to know which year their child will start senior KG and when they will move to a primary school. We add a simple table, or a date of birth checker, that tells a parent which class their child can join this June, so the office is not explaining it on the phone twenty times a day. Playgroup and daycare for younger children can be shown separately, as care rather than preschool classes.' },
      { question: 'Can we post photos of the children on the website and Instagram?', answer: 'Only with the parents\' clear agreement, and we design the site so that is easy to respect. Children\'s photos are personal data, and the Digital Personal Data Protection Act, 2023 expects verifiable consent from a parent before a child\'s data is processed. We build galleries from photos your team has permission for, avoid naming children beside their pictures, keep a quick way to take an image down and use classroom and activity shots without faces where you prefer. The admission enquiry form asks only for what you need: a parent\'s name, phone number and the child\'s age.' },
      { question: 'We are a franchise of a national preschool brand. Can we have our own website?', answer: 'Often yes, but read your franchise agreement first, because many franchisors control how their name, logo and curriculum can be shown online. Where the agreement allows a centre website, we build one around your branch: its address, timings, teachers, rooms, fees and local events, using the brand only as permitted. Where it does not, we can still set up and optimise your centre\'s Google Business Profile and build pages for the services you run yourself, such as daycare or activity classes, under your own name.' },
      { question: 'Should our fees be on the website?', answer: 'Most parents in Surat want at least a starting figure before they visit, and showing it saves both sides time. We can show a fee for each class, what it includes, such as meals, materials, the uniform or the bag, and any separate charges for daycare, transport or activities. If your preschool is part of a school whose fees are set by the Fee Regulatory Committee, the figure on the website must match the approved fee order. If you prefer to share fees only at the visit, we write the page so parents know exactly what they will get when they come.' },
      { question: 'Do you do SEO and digital marketing for preschools and play schools in Surat?', answer: 'Yes. Parents search by area and by need: preschool in Vesu, play school near Citylight, nursery admission in Adajan, daycare in Pal, playgroup near me, Montessori preschool in Surat. We build pages around those searches, add structured data so Google knows what you offer, and set up your Google Business Profile with the right category, timings, real photos and admission dates. That is how a preschool earns a better Google ranking over time; nobody can honestly promise the first position. Admission season digital marketing works best when it sends parents to a website that already answers their questions.' },
      { question: 'How much does a preschool website cost in Surat?', answer: COST_ANSWER('preschool or play school website') },
    ],
    local: {
      heading: 'Preschool and play school website design and SEO in Surat',
      paragraphs: [
        'Surat has preschools on almost every main road of its newer areas. Vesu, Pal, Adajan, Citylight, Piplod, Althan and Dumas Road have national franchise brands, Montessori and play based preschools and independent nurseries run by teachers from their own premises, while Varachha, Mota Varachha, Katargam and Udhna have long established play schools that many families have trusted for a generation. Parents here often compare four or five within a short drive before choosing.',
        'The search usually starts months before June, when Gujarat preschools begin their year, and it starts on a phone. Parents look at photos, timings, the class for their child\'s age, daycare hours and how far the centre is from home or work, then book a visit with the ones that feel right. A preschool whose website and Google profile answer those questions clearly gets the visit before the parent has called anyone else.',
        'As a website developer and web design company for preschools and play schools, we build sites with class and age pages, admission steps, real photos of your rooms and teachers, daycare and activity pages and a simple way to book a visit. Our SEO, Google Business Profile setup and digital marketing help a parent searching for a preschool or play school in Surat find you, and the website gives them the confidence to walk in with their child.',
      ],
    },
  },
  {
    id: 'industry-colleges',
    label: 'Colleges and institutes',
    eyebrow: 'College and institute website development in Surat',
    headline: 'Students compare colleges on their phones',
    headlineMark: 'long before admission opens.',
    intro:
      'A Class 12 student in Adajan weighing a BCom college against a BBA programme, a parent in Varachha checking whether an engineering college is AICTE approved, a working professional in Vesu looking for an evening course at a computer institute: each of them reads your website before they fill a form. We build websites for colleges and institutes in Surat that set out your courses, fees, approvals and admission steps clearly, keep the disclosures regulators expect, and turn a careful look into an enquiry.',
    problems: [
      { title: 'Courses are listed, but nothing about them is explained.', desc: 'A student wants to know the eligibility, the intake, the duration, the fee, the subjects in each semester and what past students went on to do. Many college websites in Surat give a course name and a phone number, so every question becomes a call or a visit, and students who cannot get an answer at night simply move to the next result.' },
      { title: 'The disclosures regulators ask for are missing or out of date.', desc: 'UGC expects higher education institutions to keep a functional website with their fee structure, accreditation, recognition, annual reports and academic calendar open to anyone, and AICTE asks approved institutes to keep their mandatory disclosure in a prime spot on the home page. An old PDF from three years ago, or a link that goes nowhere, worries a parent and can draw a complaint.' },
      { title: 'Admission rules changed, and the website did not.', desc: 'Undergraduate admission to Gujarat\'s state and private universities now runs through the GCAS portal, and professional courses through the state admission committees. A college website that still shows an old offline form, or does not explain which portal and which round a student should use, confuses families during the busiest weeks of the year.' },
    ],
    builds: [
      'A page for every course or programme with eligibility, intake, duration, the syllabus or semester outline, fees and what students go on to do',
      'Disclosure pages kept current: the UGC public self disclosure items, the AICTE mandatory disclosure as a home page link, NAAC, NBA or NIRF details and university affiliation',
      'An admission section that explains GCAS, ACPC or your own process step by step, with key dates, documents and links to the official portals',
      'Faculty, department and leadership profiles with real qualifications, plus pages for the IQAC, anti ragging cell, grievance committee and other cells',
      'Notices, circulars, results and an academic calendar your office can post in minutes, with search so students find them later',
      'For training and computer institutes: course pages with batch timings, fees, certification and a demo class or counselling booking, plus local SEO and Google Business Profile setup for searches like BCom college in Surat or computer institute in Adajan',
    ],
    caseIds: [],
    faqs: [
      { question: 'What does UGC expect a college or university to show on its website?', answer: 'UGC\'s Guidelines on Public Self Disclosure by Higher Education Institutions, approved at its meeting in May 2024 and sent to institutions in June 2024, ask every HEI to keep a functional website where information is open without any login or registration and can be searched. The items listed include an overview of the institution, its governing act and statutes, the institutional development plan, affiliated colleges, accreditation and rankings such as NAAC, NBA and NIRF, recognition under Sections 2(f) and 12B, annual reports, the academic calendar, the fee structure, hostel details and the admission prospectus. We build a disclosure section around that list, and your office confirms every figure before it goes live.' },
      { question: 'We are an AICTE approved institute. What has to be on the home page?', answer: 'AICTE has told approved institutions to keep the mandatory disclosure they submit, as set out in its Approval Process Handbook, at a prime location on the institutional website as a quick link, with correct data. It issued that reminder because wrong or missing disclosures were leading to RTI applications and grievances. We add a clear mandatory disclosure link to the main menu and home page, publish it as a readable page rather than only a scanned PDF, and make it easy for your office to update after each approval cycle.' },
      { question: 'Our fees are set by the Fee Regulatory Committee. How should we show them?', answer: 'Exactly as approved. In Gujarat, the Fee Regulatory Committee (Technical) fixes the fees of self financed colleges for degree and diploma engineering, pharmacy, MBA and MCA, and approves revisions for a set period. The fee on your website should match the current order for each course, with what it covers and any separate hostel, transport or exam charges shown separately. We link the fee page to the order itself, so a parent who checks finds the same figure.' },
      { question: 'How should the website handle admissions through GCAS and ACPC?', answer: 'By explaining the official route clearly and sending students there. Gujarat launched the Gujarat Common Admission Services portal in 2024 for undergraduate admission to state and private universities, and in 2025 the state told colleges that admission must run through GCAS, with no offline admissions. Professional courses such as engineering and pharmacy go through the state admission committees. Your website can explain which portal applies to which course, the documents to keep ready, your institute code and key dates, and take general enquiries, without collecting applications it cannot accept.' },
      { question: 'Can we show placements, toppers and results on the website?', answer: 'Yes, if they are true, recent and backed by records. Students and parents do look for them, but a placement figure with no year, a highest package with no context or a topper photo used without consent erodes trust. For coaching and training institutes, the 2024 guidelines from the Central Consumer Protection Authority also control how results and success rates can be advertised. We show results with the year, the batch, the number of students counted and the student\'s written consent, and we never write a figure you cannot support.' },
      { question: 'Do you also build websites for schools and coaching classes?', answer: 'Yes. Schools, colleges and coaching classes each answer different questions, so each gets its own approach. For schools, see our school website development page, and for coaching classes and tuition classes, see our coaching institute website design page. A college with a junior college or a coaching wing can have its own section within the same website.' },
      { question: 'How much does a college website cost in Surat?', answer: COST_ANSWER('college or institute website') },
    ],
    local: {
      heading: 'College and institute website development and SEO in Surat',
      paragraphs: [
        'Surat is a large education centre for South Gujarat. Veer Narmad South Gujarat University on Udhna Magdalla Road has colleges affiliated to it across the city and the districts around it, SVNIT at Ichchhanath is an institute of national importance, and private universities such as Auro University on Hazira Road, P P Savani University near Kosamba and Uka Tarsadia University at Maliba draw students from the whole region. Around them sit commerce, science and arts colleges in Athwalines, Adajan, Varachha and Katargam, nursing, pharmacy and management institutes, and hundreds of computer, design and skill training institutes.',
        'Students here usually decide between three or four options, and they decide on a phone. They look at the course page, the fee, whether the college is approved and accredited, how far it is from home, what the campus looks like and what last year\'s batch did next, and parents often read the same pages that evening. A college whose website answers those questions, in English and with a little Gujarati where it helps families, gets the enquiry and the campus visit before admission rounds begin.',
        'As a website developer and web design company for colleges and institutes, we build sites with course pages, disclosure pages, admission guidance, faculty profiles and simple enquiry forms that reach your admission office on WhatsApp. Our SEO, Google Business Profile setup and digital marketing help a student searching for a college or institute in Surat find you, and the website gives them and their parents the confidence to apply.',
      ],
    },
  },
];

export const INDUSTRY_IDS = INDUSTRIES.map((industry) => industry.id) as PageId[];

export function getIndustry(id: PageId): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.id === id);
}
