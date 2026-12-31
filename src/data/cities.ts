import { CityPageId, CitySlug } from './citySlugs';
import { getPackage } from './packages';

export interface CitySector {
  /** The kind of business, e.g. "Real estate developers and brokers". */
  name: string;
  /** What these businesses need from a website in this city. Unique to the city. */
  text: string;
}

export interface City {
  slug: CitySlug;
  id: CityPageId;
  /** How the city is written in text, e.g. "Mumbai". */
  name: string;
  state: string;
  /** Hero intro: one or two sentences, specific to the city. */
  intro: string;
  /** The city's business scene and what that means for a website. Unique to each city. */
  local: string[];
  /** The industries this city is known for, each with its own paragraph. */
  sectors: CitySector[];
  /** Questions specific to this city. Shared questions are added after these. */
  faqs: { question: string; answer: string }[];
  /** Other city pages to link to at the foot of the page. */
  related: CitySlug[];
}

const LAUNCH = getPackage('launch');
const GROWTH = getPackage('growth');

/** Questions every city page answers, written with the city's name. */
export function sharedCityFaqs(city: Pick<City, 'name'>): { question: string; answer: string }[] {
  const name = city.name;
  return [
    {
      question: `You are based in Surat. Can you work with a business in ${name}?`,
      answer: `Yes. We work with businesses outside Surat fully remotely: the first conversation on a video call, design reviews over screen share, quick questions on WhatsApp and payment by link. We have built and launched websites for clients in Sydney and Florida without ever meeting them in person, so ${name} is no distance at all.`,
    },
    {
      question: `How much does website design cost in ${name}?`,
      answer: `Our websites start from ${LAUNCH.inrLabel} for up to 5 pages, live in ${LAUNCH.days} days. Most businesses that want regular enquiries from Google choose Growth, from ${GROWTH.inrLabel}. Every package includes hosting, a CMS and a year of support, with no monthly fees. The price is the same for ${name} as it is for Surat.`,
    },
    {
      question: `Can you help my ${name} business rank on Google?`,
      answer: `Yes. Every website is built with the on-page SEO it needs: a page for each service, your city and areas named the way customers search, fast pages and the right schema. We also offer SEO and Google Business Profile management, so the website and your Maps listing work together. Nobody can honestly promise a specific position, but this is how you give yourself the best chance.`,
    },
    {
      question: 'Who will I actually be working with?',
      answer: 'The founder, Burhan, personally, from the first call to launch. There is no account manager passing messages along, which is why decisions are quick and nothing gets lost.',
    },
  ];
}

export const CITIES: City[] = [
  {
    slug: 'mumbai',
    id: 'city-mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    intro:
      'Mumbai has more businesses competing for the same customer than almost anywhere in India. We design and build custom websites for Mumbai businesses that want to be the one that customer picks.',
    local: [
      'In Mumbai, a customer looking for a dentist in Bandra, a CA in Andheri or an interior designer in Lower Parel has dozens of options within a few kilometres. Most of them never get a look. People search, open two or three websites, and decide in under a minute. The business with the clear, fast website that answers their question and makes contact easy is the one that gets the call.',
      'Mumbai agencies are often either expensive retainers built for big brands or template shops that put out the same site for everyone. We sit in between: a founder-led studio that designs each website from a blank page around your customers, at a fixed price, with everything handled remotely so you never have to take time out of your day for meetings across town.',
    ],
    sectors: [
      { name: 'Real estate developers and brokers', text: 'Project pages with floor plans, RERA numbers, carpet areas and location maps, plus site visit booking that reaches your sales team on WhatsApp. Buyers from Thane to Navi Mumbai compare projects online long before they visit.' },
      { name: 'CAs and tax consultants', text: 'A page for each service, from GST and audit to NRI taxation, with your credentials up front and an easy way for a business owner to share their requirement. Most firms in Mumbai still rely on a one-page site that says nothing about what they actually do.' },
      { name: 'Doctors, clinics and dentists', text: 'Treatment pages patients can understand, doctor profiles with qualifications and registration details, timings, a map and booking in one tap. Patients in Mumbai rarely travel far for a clinic, so local search matters most.' },
      { name: 'Diamond and jewellery businesses', text: 'From diamond traders around Bharat Diamond Bourse to jewellers in Zaveri Bazaar, buyers want to see certification, range and trust before they enquire. We build catalogue websites that show your collections properly and send enquiries straight to your team.' },
      { name: 'Interior designers and architects', text: 'Portfolio websites built around your projects, with real photos, scope and budget ranges that help the right clients reach out and keep the wrong ones from wasting your time.' },
      { name: 'Restaurants and cafes', text: 'Menus that load instantly on a phone, table booking or direct ordering, location and timings. A clean website helps you keep orders that would otherwise go to aggregators and their commission.' },
      { name: 'Lawyers and law firms', text: 'Practice area pages, advocate profiles and a simple consultation enquiry, written carefully within Bar Council norms so the website informs clients without advertising.' },
      { name: 'Import, export and trading firms', text: 'Product and capability pages in clear English for buyers in India and abroad, with certifications, packaging details and enquiry forms. For a trading business, the website is often the first and only check a new buyer makes.' },
      { name: 'Coaching institutes', text: 'Course pages, batch timings, results and a demo class enquiry that parents and students can complete on a phone in a few seconds.' },
    ],
    faqs: [
      { question: 'Mumbai has hundreds of web design agencies. Why work with a studio in Surat?', answer: 'Because you get a custom website designed around your customers by the person who actually builds it, at a fixed price lower than most Mumbai agencies charge, with no meetings across town. You can see our work and real client results before you decide.' },
    ],
    related: ['pune', 'ahmedabad', 'delhi'],
  },
  {
    slug: 'delhi',
    id: 'city-delhi',
    name: 'Delhi',
    state: 'Delhi NCR',
    intro:
      'Delhi NCR is home to wholesale markets, coaching hubs, hospitals, exporters and professional firms that all compete hard for attention online. We build websites that help Delhi businesses stand out and get the enquiry.',
    local: [
      'A lot of Delhi business still runs on reputation built in the market: Chandni Chowk, Karol Bagh, Nehru Place, Okhla. That reputation does not travel by itself anymore. A buyer in another state, a family new to Dwarka or a client comparing firms in Connaught Place looks you up on Google first, and judges you by what they find.',
      'We design websites for Delhi businesses that turn that first search into a call: clear about what you do, fast on any phone, with the proof that makes people trust you and WhatsApp and call buttons on every page. Everything is handled remotely, so working with us takes less of your time than a single meeting would.',
    ],
    sectors: [
      { name: 'Coaching institutes', text: 'From UPSC coaching in Mukherjee Nagar and Rajendra Nagar to test prep across the city, students compare institutes online. We build course pages, faculty profiles, honest results and a demo class enquiry that works on a phone.' },
      { name: 'Hospitals, clinics and doctors', text: 'Specialty and doctor pages, OPD timings, insurance and TPA details, and appointment booking. Patients across NCR, and many from other states, research hospitals online before they travel.' },
      { name: 'Wholesale traders and distributors', text: 'Catalogue websites for traders in Chandni Chowk, Sadar Bazaar and beyond, with product ranges, minimum order details and WhatsApp enquiries, so retailers across North India can find and order from you.' },
      { name: 'Garment and textile exporters', text: 'Capability websites for exporters in Okhla, Noida and Gurugram, with product categories, factory capacity, compliance and certifications, written for international buyers who shortlist suppliers online.' },
      { name: 'IT hardware and electronics dealers', text: 'For Nehru Place dealers and system integrators, product and brand pages, service and AMC details and quick quote requests that business buyers can send in a minute.' },
      { name: 'CAs, lawyers and consultants', text: 'Service and practice pages, partner profiles and a simple way to start a conversation. A professional firm in Delhi is judged on its website before anyone picks up the phone.' },
      { name: 'Real estate and interior designers', text: 'Project and portfolio websites with real photos, locations across NCR and enquiries that reach you directly, not through a portal that sends the same lead to five competitors.' },
    ],
    faqs: [
      { question: 'Do you work with businesses in Noida, Gurugram and Faridabad too?', answer: 'Yes. We work with businesses across Delhi NCR the same way, fully remotely, and we write your website and Google profile around the parts of NCR your customers actually come from.' },
    ],
    related: ['mumbai', 'bengaluru', 'kolkata'],
  },
  {
    slug: 'bengaluru',
    id: 'city-bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    intro:
      'Bengaluru customers are some of the most demanding online in India: they notice a slow site, a template look or a vague message instantly. We design and build websites that pass that test.',
    local: [
      'In Bengaluru, your website is judged against the best products in the world, because that is what your customers use all day. A clinic in Indiranagar, an interior studio in HSR Layout or a manufacturer in Peenya is compared with polished, fast, clear websites, and anything that feels dated or confusing gets closed.',
      'We build hand-coded websites for Bengaluru businesses that load fast, read clearly and look as good as the work you do. Everything runs remotely on video calls and WhatsApp, which most Bengaluru businesses prefer anyway.',
    ],
    sectors: [
      { name: 'Startups and SaaS companies', text: 'Marketing websites and landing pages that explain your product in plain words, show proof and get sign-ups or demo bookings. Built so your team can update pages and launch new ones without a developer.' },
      { name: 'IT services and consulting firms', text: 'Service and case study pages that win trust from clients in India and abroad, with a clear way to book a call. Most services firms in Bengaluru sound the same online; a sharper website is how you stop sounding like everyone else.' },
      { name: 'Clinics, dentists and diagnostics', text: 'Treatment pages, doctor profiles, timings and booking for clinics in Koramangala, Whitefield, Jayanagar and across the city, set up for local search so nearby patients find you first.' },
      { name: 'Interior designers and architects', text: 'With so many new apartments in Whitefield, Sarjapur Road and North Bengaluru, homeowners compare designers online. We build portfolio sites with real projects, scope and budget ranges that bring the right enquiries.' },
      { name: 'Restaurants, cafes and breweries', text: 'Fast menu pages, table booking and event enquiries, with your own website taking direct orders instead of handing every one to an aggregator.' },
      { name: 'Electronics and aerospace manufacturers', text: 'Capability websites for manufacturers in Peenya, Bommasandra and the industrial belts around the city, with processes, certifications, client sectors and RFQ forms that reach your sales team.' },
    ],
    faqs: [
      { question: 'Can you build on a stack our team can maintain later?', answer: 'Yes. Our websites are hand-coded and come with a CMS, so non-technical staff can update content. If you have your own developers, we hand over clean code and talk through the setup with them.' },
    ],
    related: ['hyderabad', 'chennai', 'pune'],
  },
  {
    slug: 'hyderabad',
    id: 'city-hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    intro:
      'From pharma manufacturers and IT firms to hospitals and jewellers, Hyderabad businesses sell to customers who check them online first. We build websites that make that first check count.',
    local: [
      'Hyderabad has grown into two cities in one: the old city with its long-established traders and jewellers, and the new Hyderabad of HITEC City, Gachibowli and the pharma belts. Both have the same problem online. Customers, buyers and patients compare options on Google, and the business with the clearest website wins.',
      'We design and build custom websites for Hyderabad businesses, from technical B2B sites for manufacturers to booking-led sites for clinics, all handled remotely with a fixed price and a clear timeline.',
    ],
    sectors: [
      { name: 'Pharma and bulk drug manufacturers', text: 'Product and capability websites for manufacturers in Genome Valley, Jeedimetla, Patancheru and the wider pharma belt, with product lists, regulatory approvals, facility details and enquiry forms built for buyers in India and abroad.' },
      { name: 'IT services and startups', text: 'Service, product and case study pages that explain what you do in plain words and turn visits into booked calls, for firms in HITEC City, Madhapur and Gachibowli.' },
      { name: 'Hospitals and specialty clinics', text: 'Specialty pages, doctor profiles, insurance details and appointment booking. Hyderabad draws patients from across Telangana, Andhra Pradesh and beyond, and they research before they travel.' },
      { name: 'Jewellers and pearl businesses', text: 'Catalogue websites that show your collections, certification and heritage properly, with enquiries and store visits booked directly, for jewellers from Charminar to Banjara Hills.' },
      { name: 'Real estate developers', text: 'Project websites with plans, approvals, location advantages and site visit booking, for buyers comparing projects in Kokapet, Tellapur, Kompally and the growing west and north of the city.' },
      { name: 'Training and coaching institutes', text: 'Course pages, batch schedules, placement records and demo enquiries for the IT training institutes and coaching centres students compare online, from Ameerpet to Dilsukhnagar.' },
    ],
    faqs: [
      { question: 'Can you build a website for a pharma company that exports?', answer: 'Yes. We build B2B websites in clear English with product and API lists, approvals and certifications, plant capabilities and RFQ forms, written for procurement teams who shortlist suppliers online.' },
    ],
    related: ['bengaluru', 'chennai', 'pune'],
  },
  {
    slug: 'chennai',
    id: 'city-chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    intro:
      'Chennai runs on manufacturing, healthcare, IT and trade, and buyers in every one of those sectors shortlist suppliers online. We build websites that get Chennai businesses on that shortlist.',
    local: [
      'Chennai businesses often have decades of reputation behind them, but very little of it shows up online. A component maker in Ambattur, a hospital on Greams Road or a silk retailer in T. Nagar can be the best at what they do and still lose a new customer to a competitor with a better website.',
      'We design websites for Chennai businesses that put that reputation in front of new customers: clear, fast, honest about what you offer and easy to contact. The whole project runs remotely, with fixed pricing and a single person responsible from start to finish.',
    ],
    sectors: [
      { name: 'Auto component and engineering manufacturers', text: 'Capability websites for suppliers in Oragadam, Sriperumbudur, Ambattur and Guindy, with processes, machinery, quality certifications, OEM sectors and RFQ forms, built for procurement teams in India and abroad.' },
      { name: 'Hospitals and clinics', text: 'Chennai is one of India’s biggest healthcare destinations, with patients arriving from other states and countries. We build specialty pages, doctor profiles, international patient information and appointment booking that work for both.' },
      { name: 'IT services companies', text: 'Service and case study websites for firms along OMR and in Guindy and Taramani, written to win trust from clients and turn visits into booked calls.' },
      { name: 'Silk, textile and jewellery retailers', text: 'Collection and catalogue websites for retailers in T. Nagar and Mylapore, with real photos, store details and WhatsApp enquiries, so customers who cannot visit can still buy from you.' },
      { name: 'Education and coaching', text: 'Course pages, results, faculty and admission enquiries for schools, colleges and coaching centres that parents and students compare online.' },
      { name: 'Real estate developers', text: 'Project websites with approvals, plans, amenities and site visit booking for buyers comparing projects along OMR, GST Road and in the western suburbs.' },
    ],
    faqs: [
      { question: 'Can our website be in Tamil as well as English?', answer: 'Yes. We can build a bilingual website with Tamil and English versions of each page, set up properly so both languages can show up in Google search.' },
    ],
    related: ['bengaluru', 'hyderabad', 'kolkata'],
  },
  {
    slug: 'kolkata',
    id: 'city-kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    intro:
      'Kolkata’s traders, manufacturers, jewellers and professional firms have served East India for generations. We build websites that help them reach the next generation of customers, wherever they are.',
    local: [
      'Many of Kolkata’s best businesses grew in Burrabazar, Bowbazar and the city’s old trading streets on trust and long relationships. Those relationships still matter, but new buyers now check you online before they call, and the business with the clearer website often gets the order.',
      'We design and build websites for Kolkata businesses that carry that trust online: your history, your range, your credentials and a simple way to get in touch. All of it handled remotely, at a fixed price, with no long agency process.',
    ],
    sectors: [
      { name: 'Jewellers', text: 'Catalogue websites for jewellers in Bowbazar and across the city, with collections, hallmarking and certification details, store information and enquiries that reach you directly.' },
      { name: 'Tea traders and exporters', text: 'Kolkata has long been the centre of India’s tea trade. We build websites that show your gardens or sourcing, grades, packaging and certifications, written for buyers in India and abroad.' },
      { name: 'Garment, hosiery and textile businesses', text: 'Catalogue and capability websites for manufacturers and wholesalers in Burrabazar, Metiabruz and the city’s garment clusters, with product ranges, order details and WhatsApp enquiries.' },
      { name: 'Jute and packaging manufacturers', text: 'Product, capacity and export websites for jute mills and packaging makers, with specifications and certifications that procurement teams look for.' },
      { name: 'CAs and professional firms', text: 'Kolkata has one of India’s largest communities of chartered accountants and company secretaries. We build service pages, partner profiles and simple enquiry flows that help a firm stand out from the rest.' },
      { name: 'Hospitals, clinics and doctors', text: 'Specialty and doctor pages, timings and appointment booking for patients from Kolkata, the rest of West Bengal and the North East.' },
    ],
    faqs: [
      { question: 'Can you build a website in Bengali and English?', answer: 'Yes. We can build a bilingual website with Bengali and English versions of each page, set up properly so both can show up in Google search.' },
    ],
    related: ['delhi', 'chennai', 'mumbai'],
  },
  {
    slug: 'pune',
    id: 'city-pune',
    name: 'Pune',
    state: 'Maharashtra',
    intro:
      'Pune combines one of India’s biggest manufacturing belts with a fast-growing IT and education scene. We design and build websites for Pune businesses on both sides of the city.',
    local: [
      'On one side of Pune are the manufacturers of Chakan, Bhosari and Pimpri-Chinchwad, selling to OEMs and buyers who will never visit before they shortlist. On the other are the clinics, institutes and service businesses of Kothrud, Baner and Kharadi, competing for customers who search on their phone. Both need a website that does its job quickly.',
      'We build websites for Pune businesses around exactly that job: capability and RFQ for B2B, booking and enquiries for local businesses. The project runs remotely, with a fixed price and the founder handling it personally.',
    ],
    sectors: [
      { name: 'Auto component and engineering manufacturers', text: 'Capability websites for suppliers in Chakan, Bhosari, Talegaon and Ranjangaon MIDC, with machining and process capabilities, quality certifications, industries served and RFQ forms that reach your sales team.' },
      { name: 'IT services and startups', text: 'Service, product and case study pages for companies in Hinjewadi, Kharadi and Magarpatta, written clearly enough that a prospect understands what you do in one scroll.' },
      { name: 'Education and coaching institutes', text: 'Pune draws students from across India. We build course pages, faculty profiles, results and admission enquiries that parents and students can act on from a phone.' },
      { name: 'Real estate developers', text: 'Project websites with RERA details, plans, amenities and site visit booking for buyers comparing projects in Wakad, Baner, Hadapsar and the city’s growing edges.' },
      { name: 'Clinics and hospitals', text: 'Treatment and doctor pages, timings and appointment booking, set up for local search so patients in your part of Pune find you first.' },
      { name: 'Interior designers and architects', text: 'Portfolio websites with real projects, scope and budget ranges, so the homeowners and businesses you want to work with get in touch.' },
    ],
    faqs: [
      { question: 'Can you build a B2B website for a manufacturing company?', answer: 'Yes. We have built websites for manufacturers and processors, with product and capacity pages, certifications and enquiry forms built around what buyers check before they send an RFQ.' },
    ],
    related: ['mumbai', 'ahmedabad', 'bengaluru'],
  },
  {
    slug: 'ahmedabad',
    id: 'city-ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    intro:
      'Ahmedabad’s pharma companies, textile mills, chemical units, builders and professional firms are some of Gujarat’s biggest businesses. We design and build websites that help them win the next customer online.',
    local: [
      'Ahmedabad businesses are known for doing a lot with very little fuss, and their websites often show it: built years ago, rarely updated, and saying much less than the business deserves. Meanwhile buyers, patients and homebuyers now decide who to call based on what they find on Google.',
      'We are a Gujarati studio from Surat, so we understand how Ahmedabad businesses work and what their customers expect. We build custom websites for them fully remotely, at a fixed price, with the founder handling every project personally.',
    ],
    sectors: [
      { name: 'Pharma and healthcare manufacturers', text: 'Product, facility and approval pages for manufacturers in Changodar, Sanand, Vatva and the GIDC estates around the city, with enquiry forms built for distributors and export buyers.' },
      { name: 'Textile mills and garment businesses', text: 'Ahmedabad has been a textile city for over a century. We build catalogue and capability websites for mills, processors and garment makers, with ranges, capacity and WhatsApp enquiries for buyers across India and abroad.' },
      { name: 'Chemical and dye manufacturers', text: 'Technical websites for units in Vatva, Naroda and Odhav, with product specifications, applications, certifications and RFQ forms that procurement teams can use.' },
      { name: 'Real estate developers', text: 'Project websites with RERA details, plans, amenities and site visit booking for buyers comparing projects along SG Highway, in Shela, Gota and the city’s new west.' },
      { name: 'CAs and professional firms', text: 'Service pages, partner profiles and a simple enquiry flow for CA firms and consultants, the same kind of website that helped one of our CA clients in Surat win 34 new clients in 3 months.' },
      { name: 'Clinics, hospitals and dentists', text: 'Treatment and doctor pages, timings and booking in one tap, the same approach that helped a Surat dental clinic we built for go from 25 to 58 patients a day.' },
    ],
    faqs: [
      { question: 'Surat is close by. Will you come to Ahmedabad for meetings?', answer: 'We run Ahmedabad projects fully remotely, on video calls and WhatsApp, which keeps the timeline short and the price fixed. Most clients find it quicker than arranging meetings.' },
    ],
    related: ['gandhinagar', 'vadodara', 'morbi'],
  },
  {
    slug: 'morbi',
    id: 'city-morbi',
    name: 'Morbi',
    state: 'Gujarat',
    intro:
      'Morbi makes most of India’s ceramic tiles and sells them to dealers, builders and importers across the world. We build websites that help Morbi manufacturers win those buyers before a competitor does.',
    local: [
      'Morbi’s ceramic cluster exports to well over 100 countries, yet many of its manufacturers still have websites that show a logo, a few product photos and a phone number. A dealer in Kenya, a builder in Dubai or a distributor in Kerala searching for a tile supplier has hundreds of Morbi options and very little to tell them apart. The manufacturer whose website makes the choice easy gets the enquiry.',
      'We build websites for Morbi manufacturers around how buyers actually decide: your full catalogue by size, finish and series, technical specifications, export experience, packaging and certifications, and enquiry forms and WhatsApp that reach your export team quickly. We are a Gujarati studio, so you can explain your business to us in Gujarati and we will write it for buyers in clear English.',
    ],
    sectors: [
      { name: 'Ceramic and vitrified tile manufacturers', text: 'Catalogue websites with every series filterable by size, finish and application, downloadable catalogues, technical data and export details. Your sales team can add new designs themselves through the CMS.' },
      { name: 'Sanitaryware manufacturers', text: 'Product pages with dimensions, installation details and finishes, dealer enquiry forms and export information, so distributors can shortlist you without waiting for a brochure on WhatsApp.' },
      { name: 'Wall clock and gift item makers', text: 'Morbi is also known across India for wall clocks. We build product catalogues with ranges, bulk order details and dealer enquiries for clock and gift manufacturers.' },
      { name: 'Kraft paper and packaging mills', text: 'Capability websites with GSM and BF ranges, capacity, quality checks and enquiry forms for the paper mills that supply packaging makers across India.' },
      { name: 'Tile traders and exporters', text: 'Websites that show the range you can supply, the countries you have shipped to and your container and packaging options, written for overseas buyers comparing exporters.' },
    ],
    faqs: [
      { question: 'Can the website show our full tile catalogue?', answer: 'Yes. We build catalogues where buyers can filter by size, finish, series and application, view each design and send an enquiry for it. Your team can add and remove designs through the CMS, without a developer.' },
      { question: 'Can you write our website in English for export buyers?', answer: 'Yes. You can explain your products and strengths to us in Gujarati, Hindi or English, and we write the website in clear, professional English that overseas buyers can trust.' },
    ],
    related: ['rajkot', 'jamnagar', 'ahmedabad'],
  },
  {
    slug: 'vadodara',
    id: 'city-vadodara',
    name: 'Vadodara',
    state: 'Gujarat',
    intro:
      'Vadodara builds the chemicals, switchgear, transformers, rail cars and medicines that other industries depend on, and most of its companies sell to engineers and procurement teams who shortlist suppliers online. We design and build websites that help Vadodara businesses get on those shortlists.',
    local: [
      'Few Indian cities of its size have an industrial base like Vadodara. The petrochemical and fertiliser complexes around Koyali and Fertilizernagar, the chemical units of Nandesari and Ranoli, multinational engineering plants at Maneja and Makarpura, and the GIDC estates at Waghodia, Por and Savli all sit within an hour of the city. Around each large plant are hundreds of smaller companies that machine, fabricate, supply, test and maintain for it, and for them a buyer\'s first check is almost always a website and a vendor list, not a visit.',
      'Many of these companies are excellent at what they make and say very little about it online: a home page, a product list copied from an old brochure and a contact form that nobody answers. A procurement engineer in Pune, an EPC contractor in the Gulf or a plant in Dahej comparing three Vadodara suppliers will pick the one whose website shows capability, certifications and proof clearly. We build those websites fully remotely from Surat, so you can explain your work to us in Gujarati and we write it for technical buyers in clear English.',
    ],
    sectors: [
      { name: 'Chemical and petrochemical manufacturers', text: 'Vadodara\'s chemical belt runs from Nandesari and the petrochemical complex to Ranoli and Padra Road, with large names such as GSFC and Gujarat Alkalies nearby. Buyers here want a product page for every chemical with its CAS number, grades, specifications and packing, downloadable technical and safety data sheets, the approvals and certifications you hold and an RFQ form that asks for the grade and quantity, so your sales team can quote on the first reply.' },
      { name: 'Electrical and power equipment makers', text: 'Maneja and Makarpura are home to some of the best known electrical engineering plants in India, and a long chain of local companies makes transformers, panels, switchgear, cable accessories and components for them and for utilities. Your website needs a page for each product range with ratings and standards, type test and approval details, the utilities and OEMs you have supplied where you are allowed to name them, and drawings or datasheets an engineer can download.' },
      { name: 'Rail and engineering suppliers around Savli', text: 'The Savli GIDC estate hosts engineering and electronics multinationals, and Alstom\'s Savli facility builds commuter and metro train cars and has exported more than 3,800 bogies, according to the Ministry of Railways. The machine shops, fabricators and electrical firms that supply this cluster need capability websites that show machines, tolerances, materials, quality systems and inspection, written for a supplier development engineer who has never heard of you.' },
      { name: 'Pharma and API manufacturers', text: 'From established pharma companies with offices in Akota and Alkapuri to API and formulation units in the GIDC estates around the city, Vadodara pharma sells to distributors, contract manufacturing clients and export buyers. We build product and facility pages with dosage forms, capacities, the approvals your plant actually holds and a clear enquiry route for each kind of buyer, keeping every claim factual and within what your regulatory team signs off.' },
      { name: 'Fabricators, machine shops and industrial service firms', text: 'Many Vadodara companies do not make a product at all. They fabricate pressure vessels and structures, run CNC and VMC shops, calibrate instruments or handle plant maintenance, shutdown and painting jobs. A website with a page for each service, the equipment you have, the plants you work in and your safety record gives a contractor something to forward to their client when they need to justify choosing you.' },
      { name: 'Clinics, hospitals and dentists', text: 'Patients in Alkapuri, Akota, Gotri, Manjalpur and Vasna-Bhayli look up a doctor on Google before they book. We build treatment and doctor pages, timings, a map and booking by call or WhatsApp, the same approach that helped a Surat dental clinic we built for go from 25 to 58 patients a day.' },
      { name: 'CAs and professional firms', text: 'An industrial city keeps its CA firms, tax consultants and compliance advisers busy with GST, audit, factory licensing and export work. A service page for each area of practice, partner profiles and a simple enquiry form help a growing company in Waghodia or Savli find the right firm, the kind of website that helped one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'Can you build a website for a company that supplies large plants and EPC contractors?', answer: 'Yes. For a supplier, the website is part of vendor registration and technical evaluation. We build pages for each product or service with specifications and standards, a capability and quality section, downloadable datasheets and certificates, a reference list you are allowed to publish and an RFQ form that collects what your estimator needs. You confirm every technical detail before launch.' },
      { question: 'We are in Savli, Waghodia or Nandesari, not in the city. Does that change anything?', answer: 'No. We work with Vadodara businesses fully remotely, wherever the plant is, on video calls, screen share reviews and WhatsApp. We name your actual estate and address on the website and on your Google Business Profile, because that is what buyers and job seekers search for.' },
    ],
    related: ['ahmedabad', 'bhavnagar', 'vapi'],
  },
  {
    slug: 'rajkot',
    id: 'city-rajkot',
    name: 'Rajkot',
    state: 'Gujarat',
    intro:
      'Rajkot makes diesel engines, pumps, castings, machine tools, bearings and auto parts for buyers across India and abroad, and its Soni Bazar has been a centre of gold and silver jewellery for generations. We design and build websites that help Rajkot manufacturers and jewellers win buyers who have never visited Saurashtra.',
    local: [
      'Rajkot is the engineering capital of Saurashtra. The Ministry of MSME\'s district profile lists diesel engines, foundry, machine tools, automotive parts, submersible pumps, ball bearings, plastics and gems and jewellery among the district\'s clusters, spread across estates like Aji, Bhaktinagar, Kuvadva and Lodhika GIDC, the Metoda belt and the industrial roads out towards Shapar and Veraval. Most of these companies are family run, started by an engineer or a craftsman, and they sell to dealers, OEMs and importers who judge them from a distance.',
      'That is where many Rajkot companies lose out. A purchase manager at a tractor maker, a pump dealer in Maharashtra or an importer in Africa searching for a casting or a CNC lathe from Rajkot finds a hundred suppliers, many with a single page website or only an IndiaMART listing. The supplier with a clear catalogue, real capability details and a quick way to send an RFQ gets the call. We build those websites fully remotely from Surat: you explain your products to us in Gujarati, and we write them for technical buyers in clear English.',
    ],
    sectors: [
      { name: 'Diesel engine and pump manufacturers', text: 'Rajkot\'s oil engine and pump makers sell to farmers through dealers across India and to export distributors. Buyers want each model with horsepower, head and discharge, the pipe size and the phase it runs on, performance charts, spare parts and a dealer locator. We build model pages your team can update, a dealer enquiry route separate from end customers, and pages in Gujarati or Hindi for farmers if your dealers ask for them.' },
      { name: 'Foundries, castings and forgings', text: 'Castings and forgings are one of Rajkot\'s largest industries and one of its biggest exports. An OEM buyer comparing foundries wants the metals and grades you pour, the weight range you can handle, moulding lines, machining, testing and inspection, and the certifications you hold. A capability website with photos of real parts and an RFQ form that asks for the drawing, material and annual quantity puts you on the shortlist.' },
      { name: 'Machine tool and CNC manufacturers', text: 'Rajkot builds lathes, CNC turning centres, VMCs, drills, presses and other machines for workshops across India. A buyer spending lakhs on a machine needs full specifications, accessories, videos of the machine running, installation and service support and a clear demo or quotation request. We build machine catalogues with spec tables, downloadable brochures and a lead form that reaches your sales engineer quickly.' },
      { name: 'Auto component and bearing makers', text: 'Many Rajkot units make bearings, gears, pistons, liners and other components for vehicle makers and the replacement market. OEM supplier development teams look for quality systems, process capability and a list of parts you can make; aftermarket distributors want part numbers, applications and packing. We give each audience its own route through the website.' },
      { name: 'Gold and silver jewellery', text: 'Soni Bazar and the workshops around it make gold and silver jewellery that is sold across India, and many Rajkot firms now sell to retailers and wholesalers far beyond Gujarat. We build catalogue websites with designs by category, purity and weight details your team keeps current, a wholesale enquiry route and, where it suits you, retail pages that link to WhatsApp, so a jeweller in another state can shortlist your designs without a visit.' },
      { name: 'Plastics, kitchenware and agricultural equipment', text: 'Plastic moulders, kitchenware makers and agricultural equipment manufacturers in and around Rajkot sell mostly through distributors. A website with every product, its sizes and packing, a distributor enquiry form and clear photos does the work a salesman used to do with a printed catalogue.' },
      { name: 'Clinics, hospitals and professional firms', text: 'Patients on Kalavad Road, University Road and Raiya Road search for a doctor or dentist before they book, and Rajkot\'s many industrial companies keep CA firms and tax consultants busy. We build clinic and practice websites with service pages, profiles, timings and booking by call or WhatsApp, the kind of website that helped a Surat dental clinic go from 25 to 58 patients a day and one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'We already have an IndiaMART listing. Do we still need a website?', answer: 'Yes, for a different job. IndiaMART brings enquiries, but your listing sits next to dozens of Rajkot competitors and the platform decides who sees it. Your own website is where a serious buyer goes after the first call, to check your capability, certifications and product range before placing an order. We build it so both work together: the listing brings the first contact, the website wins the trust.' },
      { question: 'Our factory is in Metoda or Shapar, not in Rajkot city. Does that matter?', answer: 'No. We work with Rajkot businesses fully remotely, wherever the factory is, over video calls, screen share reviews and WhatsApp. We use your real estate and address on the website and on your Google Business Profile, because buyers, transporters and job seekers search for exactly that.' },
    ],
    related: ['morbi', 'ahmedabad', 'vadodara'],
  },
  {
    slug: 'jamnagar',
    id: 'city-jamnagar',
    name: 'Jamnagar',
    state: 'Gujarat',
    intro:
      'Jamnagar turns brass into the small precision parts that end up inside switches, taps, valves, gas fittings and machines across India and abroad. We design and build websites that help Jamnagar brass part makers, and the other businesses around them, win buyers who will never walk through Shankar Tekri or Dared.',
    local: [
      'Brass parts are Jamnagar\'s identity. The Ministry of MSME\'s industrial profile of the district names brass parts as its major exportable item and counts about 3,500 units in the cluster, with the Factory Owners Association, Jamnagar as its cluster body. A study under the BEE SME programme broke those units down into roughly 900 foundries, 150 extrusion units, 2,100 machining units and 350 electroplating units, making parts from a gram to ten kilograms for building hardware, bathroom fittings, electrical accessories, automobile and industrial valves and tractors. Most of this work happens in GIDC Shankar Tekri at Udyognagar and the three phases of Dared GIDC.',
      'The buyers are mostly far away: an electrical brand in Delhi, a sanitaryware company in Morbi, a valve maker in Europe or an importer in the Gulf comparing quotes for the same turned part. Many Jamnagar units still sell through a cousin, an agent or a directory listing, and their own website, if they have one, shows a logo and a few photos of shiny components. The supplier that shows its machines, tolerances, alloys, plating options and quality checks, and makes it easy to send a drawing for a quote, gets taken seriously. We build those websites fully remotely from Surat, over video calls, screen share reviews and WhatsApp, and you can explain your process to us in Gujarati.',
    ],
    sectors: [
      { name: 'Brass precision turned components', text: 'The machining units are the heart of the cluster, running CNC turning centres, traub and sliding head machines to make inserts, bushes, nozzles, connectors and custom parts to drawing. A buyer\'s engineer wants the alloys you work in, such as free cutting brass and lead free grades, the diameter and length range, tolerances, thread types, secondary operations and inspection equipment. We build a capability website with real photos of parts and machines, an RFQ form that takes the drawing, alloy, quantity and finish, and pages your team can update when you add a machine.' },
      { name: 'Electrical and electronic brass parts', text: 'Terminals, earthing parts, neutral links, pins and contacts for switchgear, plugs and meters are a large share of Jamnagar\'s output, sold to electrical brands that run strict vendor approvals. Their purchase teams look for part ranges, the standards you make to, plating and testing, and evidence that you can supply steadily. We build product range pages by part family, a vendor registration friendly about page with your quality system and capacity, and a sample request route.' },
      { name: 'Sanitary, building hardware and gas fittings', text: 'Brass inserts for CPVC and PPR fittings, tap and valve parts, door and furniture hardware and LPG and gas fittings go to manufacturers across India and to importers abroad. Buyers compare catalogue pages, sizes, threads and finishes, so we build a catalogue with each item, its dimensions and finishes, downloadable drawings or PDFs and a bulk enquiry form that reaches your sales person on WhatsApp.' },
      { name: 'Brass foundries, extrusion and rod mills', text: 'Jamnagar\'s foundries and extrusion units melt scrap into rods, sections and castings for the machining shops and for buyers in other cities. A website that shows the sections and rod sizes you make, the alloys, your melting and testing set up and how you handle scrap purchase lets a buyer outside Gujarat shortlist you, and gives scrap suppliers a clear route to reach you as well.' },
      { name: 'Electroplating and job work units', text: 'Hundreds of units in the cluster plate, polish, anodise or machine parts for other companies. Job work buyers want the finishes you offer, such as nickel, chrome, tin or silver, the batch sizes you handle, turnaround times and pollution control approvals. A simple, honest website with photos of finished parts and a quick enquiry form turns word of mouth into steady work from new principals.' },
      { name: 'Exporters of brass parts', text: 'Many Jamnagar firms already ship to Europe, the UK, the US and the Middle East, and more want to. Overseas buyers check English language pages, export experience, packing, documentation, payment terms and whether someone answers email in their time zone. We write the site in clear English, add pages for export markets and certifications you actually hold, and set up enquiry routes that go to your export desk, not to the factory landline.' },
      { name: 'Industrial suppliers and contractors', text: 'The Reliance refinery complex and the other large plants in the district buy services and supplies from fabricators, mechanical and electrical contractors, scaffolding, manpower and safety suppliers in and around Jamnagar. Their vendor teams want company profiles, past project types, safety records, equipment lists and contact details that look as professional as the plants they serve. We build that kind of company profile website, with project and capability pages you can extend over time.' },
      { name: 'Ayurveda, clinics and local services', text: 'Jamnagar is home to the Institute of Teaching and Research in Ayurveda, which hosts the interim office of the WHO Global Traditional Medicine Centre, and Ayurveda practitioners, Panchakarma centres and clinics here see patients from across India and abroad. We build practice websites with treatment pages written within the advertising rules, practitioner profiles, timings and booking by call or WhatsApp, along with sites for schools, CA firms and shops serving the city.' },
    ],
    faqs: [
      { question: 'We make parts to customer drawings, not a standard catalogue. What would our website show?', answer: 'Your capability, which is what an engineer is really buying. We show the machines you run, the alloys and size range you work in, tolerances, secondary operations, plating options, inspection equipment and photos of typical parts with any customer names removed. Then we add an RFQ form that accepts a drawing in PDF or STEP, the alloy, the quantity and the finish, so a serious enquiry reaches you with everything needed to quote.' },
      { question: 'Our unit is in Dared GIDC. Will buyers find us on Google?', answer: 'Yes, if the website and Google Business Profile say clearly what you make and where. We use your real plot address in Dared or Shankar Tekri, build pages around the part names buyers search for, such as brass inserts, electrical brass parts or brass turned components from Jamnagar, and add schema so Google understands your business. We work with Jamnagar companies fully remotely, so we never need to visit the unit to do this.' },
    ],
    related: ['rajkot', 'morbi', 'ahmedabad'],
  },
  {
    slug: 'gandhinagar',
    id: 'city-gandhinagar',
    name: 'Gandhinagar',
    state: 'Gujarat',
    intro:
      'Gandhinagar runs the state of Gujarat, hosts India\'s first international financial services centre at GIFT City and has a growing base of IT companies, institutes and suppliers around them. We design and build websites that help Gandhinagar businesses win clients, vendor approvals and enquiries from people who judge them online first.',
    local: [
      'Gandhinagar was built as Gujarat\'s new capital in the 1960s, and much of its business life still grows around government: the Sachivalaya and Capital Complex, state corporations and boards, and the contractors, consultants and suppliers who work for them. Two newer engines sit alongside. Infocity has long housed IT and software companies, and GIFT City, between Gandhinagar and Ahmedabad, is home to the International Financial Services Centres Authority, set up on 27 April 2020 under the International Financial Services Centres Authority Act, 2019, and to the banks, funds, insurers, lessors and fintech firms it regulates. IFSCA reports about 1,350 registrations and authorisations in GIFT IFSC as of September 2026.',
      'The buyers these businesses sell to are rarely local walk-ins. A fund in Singapore, a software client in the US, a department\'s purchase committee or an EPC contractor in another state will look at your website before they reply to your email. Many Gandhinagar firms still rely on a profile PDF and a few contacts, and their site, if they have one, says little about what they have actually done. We build the websites that close that gap, fully remotely from Surat, over video calls, screen share reviews and WhatsApp, and you can explain your work to us in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'GIFT City financial services firms', text: 'IFSCA lists banking, fund management, capital markets, insurance, aircraft and ship leasing, bullion, fintech and global in house centres among the businesses carried on in GIFT IFSC. A new fund manager, broker, insurance intermediary or leasing company there needs a website that overseas clients and partners can trust: who the team is, what the entity is registered for, its regulatory details and a clean way to make contact. We build those sites in clear English, keep every statement about products and licences to what your compliance team approves, and set up the pages so you can add disclosures as they are needed.' },
      { name: 'TechFin, legal and advisory firms serving GIFT IFSC', text: 'Around the regulated entities sits a growing group of technology providers, accountants, company secretaries, law firms, trustees and fund administrators. IFSCA counts 133 TechFin and ancillary service providers as of September 2026. These firms compete for the same small set of clients, often founders setting up in GIFT City for the first time, so the website needs service pages that explain each setup and compliance step in plain words, partner profiles and a fast enquiry route.' },
      { name: 'IT and software companies', text: 'Infocity and the offices along the Gandhinagar to Ahmedabad corridor host software development, testing, BPO and product companies, many of them selling to clients abroad. Those clients compare vendors on their websites before a first call. We build sites with a page for each service and technology, case studies written within your client agreements, a team and hiring section for the engineers you want to attract from the city\'s institutes, and contact routes for each time zone you serve.' },
      { name: 'Government suppliers and contractors', text: 'As the seat of the state government, Gandhinagar has a large community of firms that supply goods, software, printing, furniture, security, manpower, civil works and consulting to departments, boards and state corporations, often through GeM and e-tender portals. A purchase or technical committee wants to see a proper company profile: registrations, certifications, the categories you supply, capacity, the type of work you have completed and a reachable office. We build that profile as a website your team can keep current.' },
      { name: 'Electronics manufacturers in GIDC Gandhinagar', text: 'GIDC lists an electronics estate at Gandhinagar of about 247 hectares, one of its specialised estates. Units there make components, assemblies, panels and devices for OEMs and institutional buyers who expect product pages with specifications and standards, downloadable datasheets, quality and testing details and an RFQ form that takes part numbers and quantities.' },
      { name: 'Gems and jewellery units at Bhat', text: 'GIDC set up a dedicated gems and jewellery estate at Bhat in Gandhinagar district, where manufacturers work for retailers and exporters. A catalogue website with collections, metal and stone options, certification and hallmarking details where they apply, and a trade enquiry route lets a buyer in Mumbai or abroad shortlist you without asking for photos on WhatsApp first.' },
      { name: 'Engineering units in Chhatral and Kalol', text: 'The Chhatral engineering estate in Kalol taluka and the units around it machine, fabricate and assemble parts and equipment for industries across Gujarat. We build capability websites that show the machines you run, materials, tolerances, inspection and the industries you supply, written for a sourcing engineer who has never visited your plant.' },
      { name: 'Institutes, coaching classes and real estate', text: 'Gandhinagar is home to institutes such as IIT Gandhinagar and to coaching classes that prepare students for government recruitment and entrance exams, while new housing has grown in Kudasan, Raysan, Sargasan and towards GIFT City. We build course pages, faculty profiles, batch timings and enquiry forms for institutes, and project websites with Gujarat RERA registration details, plans and site visit booking for builders.' },
    ],
    faqs: [
      { question: 'We are setting up an entity in GIFT City. What should our website include?', answer: 'The basics an overseas client or partner checks: the legal name of the entity, what it is registered or authorised for and by whom, the leadership team, the registered office address in GIFT City, how to contact you and the disclosures your regulator expects. We build the site in English, keep product and return statements out unless your compliance team approves the wording, and make it easy to add disclosures and policies later. We work with GIFT City firms fully remotely, so the timeline does not depend on meetings.' },
      { question: 'We sell to government departments. Does a website really help?', answer: 'Yes, because the people who evaluate a vendor almost always look the company up. A website with your registrations, certifications, product or service categories, capacity, the kind of work you have delivered where you may describe it, and a named contact supports your bid and your GeM or tender profile. We write it in plain, factual language and leave out claims you cannot back with documents.' },
    ],
    related: ['ahmedabad', 'vadodara', 'anand'],
  },
  {
    slug: 'bhavnagar',
    id: 'city-bhavnagar',
    name: 'Bhavnagar',
    state: 'Gujarat',
    intro:
      'Bhavnagar is home to the Alang-Sosiya ship recycling yard, a long line of steel, chemical, plastic and diamond units and some of Gujarat\'s busiest food processors, and most of them sell to buyers who never visit the city. We design and build websites that help Bhavnagar businesses earn the trust of ship owners, importers, mills and traders before the first call.',
    local: [
      'Bhavnagar\'s best known business sits on the coast at Alang and Sosiya. According to a written reply in Parliament published by PIB in July 2026, the yard was set up in 1982-83, handles 98% of India\'s ship recycling, has 128 operational plots with a capacity of 4.5 million LDT a year, and 115 of those plots have achieved compliance with the Hong Kong Convention, which entered into force in June 2025. Around that yard grew a chain of businesses: re-rolling mills that turn ship plate into bars and sections, steel and scrap traders, and shops selling reusable machinery, generators, furniture and fittings from recycled ships. The city itself adds diamond cutting and polishing, chemical and plastic units in GIDC Chitra and engineering and foundry work, while Mahuva to the south is known for dehydrated onion and garlic.',
      'Very few of the people who buy from Bhavnagar walk into a Bhavnagar office. A cash buyer in Dubai, a ship owner in Greece, a chemical buyer in another state or a food importer in Europe will judge a company by its website and documents first. Many Bhavnagar firms still send a profile PDF and photos on WhatsApp, and their website, if they have one, says little about compliance, capacity or quality. We build the websites that close that gap. We work with Bhavnagar businesses fully remotely from Surat, over video calls, screen share reviews and WhatsApp, and you can explain your work to us in Gujarati, Hindi or English. The Ghogha to Hazira Ro-Pax ferry has made the two cities neighbours by sea, but the project itself never needs a trip.',
    ],
    sectors: [
      { name: 'Ship recycling yards at Alang-Sosiya', text: 'Since the Hong Kong Convention came into force, ship owners and cash buyers choose a yard on paper before they choose it on price. A recycling yard website should set out the plot, the Statement of Compliance and who issued it, the approved Ship Recycling Facility Management Plan, the yard\'s cranes and cutting capacity, worker safety training, how hazardous materials and waste are handled, and the ships it has recycled where your agreements allow you to name them. We build those pages in clear English for an international audience, keep every compliance statement to the documents you hold, and make it easy to add new certificates as they are issued, including any future listing by the European Union.' },
      { name: 'Re-rolling mills and steel traders', text: 'Steel recovered at Alang feeds re-rolling mills and steel traders across the district, and their buyers are fabricators, builders and dealers who compare sizes, grades and prices quickly. We build product websites with the sections, bars, plates and grades you supply, test certificates and standards where you have them, stock and dispatch details and an enquiry form that asks for size, quantity and delivery location, so your sales team gets a proper requirement instead of a one word WhatsApp message.' },
      { name: 'Used marine equipment and ship goods sellers', text: 'Generators, compressors, pumps, motors, navigation equipment, lifeboats, furniture and fittings removed from ships are sold from Alang and Bhavnagar to buyers across India and abroad. These businesses live on fresh stock. We build catalogue websites your team can update from a phone, with photos, make and model, condition, quantity and a quick enquiry route for each item, so a buyer in Chennai or Mombasa can ask about the exact generator they saw rather than calling to ask what you have.' },
      { name: 'Diamond cutting and polishing units', text: 'Bhavnagar has a large diamond cutting and polishing industry, much of it working for traders and manufacturers in Surat and Mumbai. A unit that wants to win more job work or move into its own sales needs a website that shows the goods it handles, the processes and technology it uses, its capacity, its quality and security practices and how a trader can send a parcel for an estimate. We write those pages in plain, factual language and keep client names out unless you have permission to show them.' },
      { name: 'Chemical, plastic and salt based industries', text: 'GIDC Chitra and the industrial belt around the city host chemical, plastic and casting units, and Bhavnagar is the home of CSIR-Central Salt and Marine Chemicals Research Institute. Chemical buyers want product pages with CAS numbers, grades, specifications and packaging, and downloadable technical and safety data sheets; plastic moulders and recyclers need to show their machines, materials, product ranges and the industries they supply. We build sites around those details with RFQ forms that capture quantity, grade and destination.' },
      { name: 'Onion and garlic dehydration units in Mahuva', text: 'Mahuva in Bhavnagar district is one of India\'s best known centres for dehydrated onion and garlic, with processors selling flakes, kibbled pieces, granules and powder to spice companies, food manufacturers and importers abroad. Food buyers look for product specifications by cut and mesh size, packaging, food safety certifications such as FSSAI licensing and any export certifications you hold, sample requests and a clear export contact. We build export ready product websites in English that show exactly that.' },
      { name: 'Engineering, foundry and agricultural equipment makers', text: 'Bhavnagar\'s engineering units make castings, machined parts, agricultural equipment, electrical equipment and structures for buyers across Saurashtra and beyond. We build capability websites that show your machines, materials, sizes and tolerances, inspection, the products you make and the industries you supply, written for a purchase engineer or dealer who has never visited your works.' },
    ],
    faqs: [
      { question: 'We run a ship recycling plot at Alang. What should our website show international ship owners and cash buyers?', answer: 'The facts they check before they send a ship: your plot number and company details, the Hong Kong Convention Statement of Compliance and the organisation that issued it, your approved Ship Recycling Facility Management Plan, how you prepare a Ship Recycling Plan for each vessel, safety training and equipment, how hazardous materials and waste go to authorised facilities, your capacity and the ships you have handled where you may name them. India regulates the yards under the Recycling of Ships Act, 2019 and the rules made under it, so we keep every statement to what your documents support, write the site in clear English and leave room for new certificates and audits.' },
      { question: 'Bhavnagar is close to Surat by ferry. Will you visit us for meetings?', answer: 'We run Bhavnagar projects fully remotely, on video calls, screen share reviews and WhatsApp, which keeps the timeline short and the price fixed. You can send us photos, catalogues and documents on WhatsApp or email, explain your business in Gujarati, and review every page on your phone before it goes live.' },
    ],
    related: ['rajkot', 'jamnagar', 'vadodara'],
  },
  {
    slug: 'anand',
    id: 'city-anand',
    name: 'Anand',
    state: 'Gujarat',
    intro:
      'Anand is where Amul began and where India\'s dairy cooperatives still have their head offices, and around the milk and food processors sits a strong belt of engineering, process equipment and electrical manufacturers in Vitthal Udyognagar. We design and build websites that help Anand businesses win distributors, plant buyers, students and customers who judge them online first.',
    local: [
      'Anand is known as the milk capital of India. The Kaira District Co-operative Milk Producers\' Union, the dairy behind the Amul brand, was founded here in December 1946, the Gujarat Cooperative Milk Marketing Federation has its head office in the city, and the National Dairy Development Board, set up in 1965, runs its main office from Anand. Amul\'s chocolate plant at Mogar, Vidya Dairy and a long chain of feed, packaging, equipment and transport businesses grew around the cooperatives, while the farms of the Charotar region are known for tobacco and bananas. Just outside the city, Vitthal Udyognagar, an industrial notified area established in 1963, is home to process equipment, gear, transformer, motor and wire makers that sell across India and abroad, and Vallabh Vidyanagar next door is a university town of engineering colleges, institutes and Sardar Patel University.',
      'Very few of the buyers these businesses depend on ever visit Anand. A pharma plant in Hyderabad evaluating a glass lined reactor, a dairy in another state looking for equipment, a distributor in Maharashtra considering a food brand or a student in another country comparing colleges will look at a website before they reply to an email. Many Anand firms still share a profile PDF on WhatsApp, and their site, if they have one, says little about capacity, quality or approvals. We build the websites that close that gap. We work with Anand businesses fully remotely from Surat, over video calls, screen share reviews and WhatsApp, and you can explain your work to us in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'Dairy cooperatives, milk processors and dairy suppliers', text: 'Anand\'s dairy economy runs far beyond the big brands. Village societies, private dairies, cattle feed plants, bulk milk cooler and dairy equipment suppliers, lab and testing firms and consultants all sell to dairies across India and abroad. Their buyers are plant managers and procurement teams who want the products or equipment you supply, capacities, standards and certifications, the kind of dairies you have worked with where you may name them and a clear enquiry route. We build those websites in plain, factual language your technical team signs off.' },
      { name: 'Food processing and food product brands', text: 'Milk product, chocolate and other packaged food makers in and around Anand sell to distributors, retailers and export buyers. A food website needs a page for each product with pack sizes, shelf life and ingredients, your FSSAI licence number shown as the labelling and display rules expect, any export or quality certifications you actually hold, and separate routes for distributor enquiries and retail orders, so a trade buyer is not lost among consumer questions.' },
      { name: 'Process equipment and glass lined equipment makers', text: 'Vitthal Udyognagar is home to some of India\'s best known makers of glass lined reactors, storage tanks, agitators, heat exchangers and process systems, and to a chain of fabricators and machine shops that supply them. Buyers at pharma, chemical and food plants want each product range with capacities, materials of construction, design codes, testing and inspection, drawings or datasheets to download and an RFQ form that asks for the process, volume and pressure, so your application engineers can quote on the first reply.' },
      { name: 'Electrical equipment, motors and solar pump makers', text: 'Anand has a strong electrical engineering base, with transformer, motor, solar pump, switchgear and wire and cable makers selling to utilities, EPC contractors, dealers and farmers. Utilities and EPC buyers want ratings, standards, type test reports and approvals; dealers and farmers want simple model pages, warranty and service details and the nearest dealer. We give each audience its own route through the website, with pages your team can update when a new model or approval comes in.' },
      { name: 'Gear, engineering and fabrication companies', text: 'From large gear and material handling makers to small machine shops and fabricators, Anand\'s engineering firms supply cement, steel, power, sugar and process plants. A capability website with the machines you run, the sizes and materials you handle, quality systems, inspection, photos of real jobs and an enquiry form that takes a drawing gives a sourcing engineer in another state a reason to put you on the vendor list.' },
      { name: 'Packaging, plastics and wire manufacturers', text: 'Flexible packaging, laminates, plastic products and wire makers in the Anand belt sell mostly to brands and manufacturers who buy on specification. We build product range pages with materials, sizes, printing and finishing options, minimum order details and certifications, plus a sample request route, so a buyer can shortlist you without waiting for a salesman to visit.' },
      { name: 'Colleges, institutes and coaching classes', text: 'Vallabh Vidyanagar and Anand draw students from across Gujarat, India and abroad to engineering, management, pharmacy, agriculture and science courses, and the city has institutes such as Anand Agricultural University and IRMA, now part of Tribhuvan Sahkari University. Colleges, private institutes and coaching classes need course pages with eligibility, fees and intake details, faculty profiles, hostel and campus information, the approvals and affiliations they actually hold and an admission enquiry form that reaches the right counsellor.' },
      { name: 'Agri businesses and dealers', text: 'The Charotar region\'s farms keep seed, fertiliser, irrigation, farm machinery and agri input dealers busy, and many of them now sell beyond their taluka. A simple website with the brands and products you carry, crop based guidance, service and spare parts information and WhatsApp ordering, in Gujarati where your customers prefer it, turns local reputation into enquiries from farmers and dealers who search online.' },
      { name: 'Clinics, hospitals and professional firms', text: 'Patients across Anand, Vallabh Vidyanagar, Karamsad and the nearby towns search for a doctor or dentist before they book, and the district\'s cooperatives and manufacturers keep CA firms and tax consultants busy. We build clinic and practice websites with service pages, profiles, timings and booking by call or WhatsApp, the kind of website that helped a Surat dental clinic go from 25 to 58 patients a day and one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'We supply equipment or services to dairies. What should our website show?', answer: 'What a dairy plant manager or procurement team checks before they invite you to quote: the equipment or services you supply, capacities and specifications, the hygiene and material standards you build to, testing and commissioning, after sales service, the dairies and regions you have worked in where you are allowed to say so, and downloadable brochures or datasheets. We add an enquiry form that asks for the plant capacity and the requirement, and keep every claim to what your documents support.' },
      { question: 'Our unit is in Vitthal Udyognagar, not in Anand city. Does that change anything?', answer: 'No. We work with Anand businesses fully remotely, wherever the unit is, on video calls, screen share reviews and WhatsApp. We use your real address in Vitthal Udyognagar, Mogar or wherever you are on the website and on your Google Business Profile, because buyers, transporters and job seekers search for exactly that.' },
    ],
    related: ['khambhat', 'vadodara', 'ahmedabad', 'gandhinagar'],
  },
  {
    slug: 'vapi',
    id: 'city-vapi',
    name: 'Vapi',
    state: 'Gujarat',
    intro:
      'Vapi is one of Gujarat\'s great chemical towns: a GIDC estate started in 1967 that now holds well over a thousand units making dyes, pigments, specialty chemicals, pharma intermediates, paper and packaging, right on the border of Daman and Silvassa. We design and build websites that help Vapi manufacturers, traders and service firms win buyers in India and abroad who judge them online first.',
    local: [
      'Vapi sits on National Highway 48 in Valsad district, close to the Daman Ganga river, about 185 km north of Mumbai and 120 km south of Surat, and it is the gateway to the industrial belts of Daman and Silvassa. The Gujarat Industrial Development Corporation started the Vapi Industrial Estate in 1967, and chemicals have driven the town ever since: dyes and dye intermediates, pigments, agrochemical and pharma intermediates, resins and specialty chemicals, alongside kraft paper mills, plastics and packaging units and the engineering shops that keep them running. One of Asia\'s largest common effluent treatment plants serves the estate, and the town became a municipal corporation in 2024. Workers and managers come here from every part of India, so Gujarati, Hindi and Marathi are all spoken on the shop floor.',
      'Most of the people a Vapi unit sells to will never see the plant. A sourcing manager at a textile processor in Surat or Tiruppur, a formulator in Hyderabad, an importer in Europe or the Gulf, or a procurement team at a multinational will check your website before they ask for a sample or a quote. Many Vapi companies still rely on an old site, a directory listing or a PDF on WhatsApp that says little about products, grades, capacity or quality systems. We build the websites that close that gap. We work with Vapi businesses fully remotely from Surat, over video calls, screen share reviews and WhatsApp, and you can explain your process to us in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'Dyes, pigments and dye intermediates', text: 'Vapi built its name on colour. Reactive, disperse, acid and direct dye makers, pigment producers and the intermediate plants that supply them sell to textile processors, printing ink, paint and plastics makers across India and abroad. Their buyers want a page for each product range with shade cards, colour index names, fastness data, applications and packing, plus technical data sheets and safety data sheets on request. We build those catalogues so your sales team can send one link instead of five attachments.' },
      { name: 'Specialty and fine chemicals', text: 'Resins, emulsions, surfactants, solvents, catalysts and fine chemicals are made in Vapi for coatings, adhesives, construction, personal care and many other industries. A chemical buyer looks for CAS numbers, grades, purity, specifications, capacity, the certifications you actually hold and how you pack and ship. We give each product its own searchable page and add an enquiry form that asks for the product, grade, quantity and destination, so your team can quote on the first reply.' },
      { name: 'Pharma intermediates and API makers', text: 'The estate has a strong group of units making pharma intermediates, bulk drugs and agrochemical intermediates for formulators in India and abroad. Their buyers audit carefully, so a website needs product lists with CAS numbers, the regulatory filings and approvals you hold where you can disclose them, quality and EHS systems, R&D and custom synthesis capability and a confidential enquiry route. We write it in plain, factual language your regulatory and QA teams sign off.' },
      { name: 'Paper mills and packaging', text: 'Vapi and its neighbouring estates have many kraft paper mills and paper and packaging units supplying corrugated box makers and FMCG and industrial brands. Box makers and brand buyers compare GSM ranges, bursting factor, deckle, reel sizes, monthly capacity and delivery areas. A website that sets these out clearly, with a quick enquiry form for the grade and quantity, helps a mill sell beyond the traders who call it today.' },
      { name: 'Plastics, engineering and fabrication', text: 'Around the chemical plants sit plastics and polymer processors, drum and container makers, pump, valve and reactor fabricators, machine shops and maintenance contractors, many of them serving Daman, Silvassa, Sarigam and Umbergaon as well. A capability website with your machines, materials, sizes, quality checks, photos of real jobs and an enquiry form that takes a drawing gets you onto vendor lists at plants you would otherwise only reach through a middleman.' },
      { name: 'Environment, safety and testing services', text: 'A chemical estate needs effluent treatment and environment consultants, testing laboratories, safety and fire equipment suppliers, waste handling and EHS trainers. Their clients are plant heads and compliance managers who need to know exactly which services you offer, which approvals and accreditations you hold, how fast you respond and where you work. We build service pages for each of them and keep every claim to what your documents support.' },
      { name: 'Chemical traders, transporters and logistics', text: 'Solvent and chemical distributors, hazardous goods transporters, warehousing firms and freight forwarders move Vapi\'s output to customers and ports. Their websites need the products or routes they handle, the licences and safety arrangements they hold, the fleet or storage they run and a fast way to ask for a rate, written for a buyer who is comparing three vendors on a phone between meetings.' },
      { name: 'Real estate, schools and hospitals', text: 'Vapi\'s growth as a city has brought new housing in areas such as Chala, Balitha, Dungra and along Koparli Road, along with schools, hospitals and clinics for the families of thousands of plant workers and managers. Builders need project pages with the RERA registration number, plans and amenities; schools and hospitals need clear admissions, departments, doctors and booking routes. We build each so that families moving to Vapi for a job can decide from wherever they are.' },
      { name: 'Clinics, CA firms and professional services', text: 'Vapi\'s manufacturers keep CA firms, tax consultants, lawyers and consultants busy, and its families search for doctors and dentists before they book. We build practice and clinic websites with service pages, profiles, timings and booking by call or WhatsApp, the kind of website that helped a Surat dental clinic go from 25 to 58 patients a day and one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'We make chemicals for export. What should our website show buyers?', answer: 'What an overseas importer or a multinational procurement team checks before they ask for a sample: each product with its CAS number, grades and specifications, applications, packing and monthly capacity, the quality, environment and safety certifications you actually hold, any export registrations you can disclose, and technical and safety data sheets on request. We add an enquiry form that asks for the product, grade, quantity and destination country, keep the language plain and factual, and make sure nothing on the site claims more than your documents support.' },
      { question: 'Our unit is in Sarigam, Umbergaon or Silvassa, not in Vapi. Can you still help?', answer: 'Yes. We work with businesses across the Vapi belt fully remotely, wherever the unit is, on video calls, screen share reviews and WhatsApp. We use your real plant and office addresses on the website and on your Google Business Profile, because buyers, transporters and job seekers search for exactly that, and we can add separate location pages if you run units in more than one estate.' },
    ],
    related: ['ankleshwar', 'vadodara', 'bhavnagar'],
  },
  {
    slug: 'ankleshwar',
    id: 'city-ankleshwar',
    name: 'Ankleshwar',
    state: 'Gujarat',
    intro:
      'Ankleshwar is one of India\'s best known chemical and pharma estates: a GIDC estate of about 1,600 hectares on the south bank of the Narmada, with well over a thousand units making dyes, pigments, agrochemicals, specialty chemicals, bulk drugs and intermediates, and the Panoli and Jhagadia estates close by. We design and build websites that help Ankleshwar manufacturers, suppliers and service firms win buyers, auditors and partners who check them online first.',
    local: [
      'Ankleshwar sits in Bharuch district on National Highway 48 and the Delhi to Mumbai railway line, just across the Narmada from Bharuch town, with Surat to the south and Vadodara to the north. The Gujarat Industrial Development Corporation set up the Ankleshwar estate in the 1970s, and capital subsidies and tax holidays brought small chemical units first, followed by large pharma companies whose plants gave the estate its reputation. Today the GIDC estate, Panoli a few kilometres away and the newer Jhagadia estate form one belt of dyes and dye intermediates, pigments, pesticides and their intermediates, specialty and performance chemicals, paints, bulk drugs and pharma intermediates, with ONGC\'s Ankleshwar oil and gas operations close by. The Ankleshwar Industries Association and the Panoli Industries Association speak for the units, and the estate runs its own common effluent treatment and a discharge pipeline to the sea.',
      'A large share of what Ankleshwar makes goes to two kinds of buyer: pharma and agrochemical companies who formulate the final product, and textile processors, many of them in Surat, who buy dyes and auxiliaries by the tonne. Add exporters, multinational procurement teams and plant auditors, and almost every buyer will look at your website before they ask for a sample, a quote or a vendor audit. Many Ankleshwar units still rely on an old site, a directory listing and product lists sent on WhatsApp. We build websites that set out products, grades, capacity and quality systems clearly, and we work with Ankleshwar businesses fully remotely from Surat, over video calls, screen share reviews and WhatsApp, in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'Dyes, pigments and textile auxiliaries', text: 'Reactive, disperse, acid, vat and direct dyes, organic pigments, optical brighteners and textile auxiliaries are made across the Ankleshwar and Panoli estates for textile mills, printing ink, paint and plastics makers. Buyers want a page for each range with shade cards, colour index names, fastness ratings, recommended applications and packing, and technical and safety data sheets on request. We build those catalogues so your sales team in Surat, Ahmedabad or abroad can send one link that answers the first round of questions.' },
      { name: 'Bulk drugs, APIs and pharma intermediates', text: 'Ankleshwar has a strong group of units making active pharmaceutical ingredients, intermediates and custom synthesis products for formulators in India and abroad. Their buyers audit suppliers carefully, so the website needs a product list with CAS numbers, the approvals and filings you are free to disclose, quality, EHS and data integrity systems, R&D and scale up capability, and a confidential enquiry route. We keep the language plain and factual and let your regulatory and QA teams sign off every page.' },
      { name: 'Agrochemicals and pesticide intermediates', text: 'Insecticide, herbicide and fungicide technicals, their intermediates and formulations are a big part of the belt. Customers range from formulators and brand owners in India to importers who need registrations and data support. We build product pages with the active ingredient, grade, packing and applications, a page for contract manufacturing and toll processing if you offer it, and an enquiry form that asks for the product, quantity and destination country.' },
      { name: 'Specialty, performance and fine chemicals', text: 'Resins, polymers, surfactants, catalysts, flavour and fragrance chemicals, rubber and plastic additives and fine chemicals are made in Ankleshwar for coatings, construction, personal care and many other industries. A chemical buyer looks for CAS numbers, specifications, purity, applications, capacity and the certifications you actually hold. We give each product its own searchable page, so a buyer who types a chemical name and "manufacturer in Gujarat" can land on you.' },
      { name: 'Paints, coatings and allied products', text: 'Paint, ink and coating makers in and around the estate sell to industrial users, dealers and contractors. Their websites need product ranges by use, shade cards and colour tools, technical data and application guides, dealer enquiry forms and a page for industrial or protective coatings projects, written for a purchase manager or a dealer reading on a phone.' },
      { name: 'Process equipment, fabrication and engineering', text: 'Hundreds of reactors, vessels, heat exchangers, pumps, piping and structures are built, installed and maintained for the estate\'s plants by local fabricators, machine shops and project contractors. A capability website with your equipment range, materials of construction, sizes, quality checks, photos of real jobs and an RFQ form that takes a drawing gets you onto vendor lists at plants in Dahej, Vapi and beyond, not only the one next door.' },
      { name: 'Environment, safety, testing and lab services', text: 'A chemical estate needs effluent treatment and environment consultants, analytical and testing labs, safety and fire equipment suppliers, hazardous waste handlers and EHS trainers. Their clients are plant heads and compliance managers who need to see exactly which services you offer, which approvals and accreditations you hold and how fast you respond. We build a page for each service and keep every claim to what your documents support.' },
      { name: 'Chemical traders, transport and warehousing', text: 'Solvent and chemical distributors, hazardous goods transporters, tank and container operators, warehousing firms and freight forwarders move the belt\'s output to customers and to the ports at Hazira, Dahej, Mundra and Nhava Sheva. Their websites need the products or routes they handle, the licences and safety arrangements they hold and a quick way to ask for a rate.' },
      { name: 'Schools, hospitals, housing and professional firms', text: 'Thousands of chemists, engineers and plant staff have made Ankleshwar and Bharuch their home, so the towns have growing housing, schools, hospitals and clinics, and the estate keeps CA firms, tax consultants and lawyers busy. We build project pages for builders with the Gujarat RERA registration number, admissions and department pages for schools and hospitals, and practice websites of the kind that helped a Surat dental clinic go from 25 to 58 patients a day and one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'We are an API or intermediate maker. Will a website help with pharma buyers and audits?', answer: 'It helps a buyer decide to talk to you, and it saves your team time before an audit. Pharma buyers and their QA teams check a supplier\'s website for the product list with CAS numbers, the scale of the plant, quality and EHS systems, the approvals and inspections you can disclose, and whether the company looks stable and well run. We build those pages from your documents, add a confidential enquiry form and downloadable brochures, and never publish a claim your regulatory team has not approved.' },
      { question: 'Our plant is in Panoli, Jhagadia or Dahej, not Ankleshwar GIDC. Can you still help?', answer: 'Yes. We work with businesses across the Bharuch belt fully remotely, wherever the plant is, on video calls, screen share reviews and WhatsApp. We put your real plant and office addresses on the website and on your Google Business Profile, because buyers, transporters and job seekers search for exactly that, and we add a page for each site if you run more than one plant.' },
    ],
    related: ['bharuch', 'vapi', 'vadodara', 'ahmedabad'],
  },
  {
    slug: 'bharuch',
    id: 'city-bharuch',
    name: 'Bharuch',
    state: 'Gujarat',
    intro:
      'Bharuch is an old port city on the Narmada that now runs one of India\'s busiest chemical districts, with the petrochemical complexes and jetties of Dahej on the coast to its west. We design and build websites for Bharuch manufacturers, plant contractors, traders and local businesses that need to be found, checked and trusted online.',
    local: [
      'Bharuch was trading with the world as Barygaza two thousand years ago, and it still lives by what moves through it. To the west lies Dahej, the heart of a petroleum, chemicals and petrochemicals investment region of 453 square kilometres in Vagra and Bharuch talukas, with its own special economic zone, a liquid chemical terminal, an LNG terminal and a cargo rail line back to the city. Saykha and Vilayat are the newer estates in the same belt, Jhagadia lies to the east, and GNFC\'s fertiliser and chemical complex stands at Narmadanagar on the edge of town. In March 2026 the Gujarat government put the district at about 1,394 industrial units and roughly 19 per cent of India\'s chemical exports.',
      'That creates two very different kinds of business in one city. The first sells to plants: fabricators, valve and pump suppliers, scaffolding and insulation contractors, labour and catering contractors, transporters, labs and safety firms, whose customers are purchase and projects teams with a vendor form to fill in. The second serves the people who work there: builders on Zadeshwar and Tavra Road, clinics, schools, jewellers, restaurants and shops, plus families settled in the UK, Africa and America who look things up from abroad before they come home. A website for the first has to pass a technical check. A website for the second has to win a decision on a phone. We plan each one for its own reader, fully remotely, on video calls and WhatsApp, in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'Petrochemical, polymer and chemical manufacturers', text: 'Units at Dahej, Saykha and Vilayat range from polymer and chlor alkali plants to specialty chemical makers setting up a second or third site. Buyers, lenders and future employees all read the same website, so it has to do more than list products. We build product pages with grades, CAS numbers and packing, a page for each plant with what it makes and the port and rail links it uses, a responsible care and safety section, and a careers page that people in Vadodara and Surat will find.' },
      { name: 'Plant contractors and shutdown specialists', text: 'Much of Bharuch\'s work happens inside other companies\' gates: piping, structural fabrication, insulation, scaffolding, painting, electrical and instrumentation jobs, and annual shutdowns with a fixed number of days. A contractor is chosen on manpower, equipment and safety record. We build pages for each trade with crew strength, machinery, the types of plant you have worked in, safety training and licences, and a downloadable company profile a projects engineer can attach to an approval note.' },
      { name: 'Industrial suppliers and stockists', text: 'Valves, pipes and fittings, gaskets, pumps, bearings, cables, PPE and lab chemicals are bought every day by stores departments that need them now. For a stockist, the website is a stock list that can be searched. We set up product categories with sizes, materials, standards and the brands you deal in, mark what is usually ex stock in Bharuch, and add a quick form where a buyer can paste a whole requirement list or upload an indent.' },
      { name: 'Port, transport and warehousing firms', text: 'Tankers, containers, project cargo and bulk loads move between Dahej\'s jetties, the estates and National Highway 48 around the clock. Transporters, customs brokers, tank farm and warehouse operators compete on capacity, permits and response time. Their websites need the routes and cargo types handled, fleet and storage details, the approvals held for hazardous goods, and a rate request form that asks for the product, weight, pick up and delivery points.' },
      { name: 'Pharma and bulk drug companies', text: 'Gujarat\'s bulk drug park is being developed by GIDC at Jambusar in Bharuch district, one of three approved under the central scheme, and it is meant for makers of active ingredients, intermediates and key starting materials. Companies planning a plant there, and the consultants, cleanroom builders and equipment suppliers who want their work, will be researched long before the first machine arrives. We build early websites that explain the project honestly, separate what is planned from what is approved, and grow as the plant does.' },
      { name: 'Builders and real estate agents', text: 'Zadeshwar, Bholav and Tavra Road have become the addresses for new flats, row houses and bungalows, bought by plant staff who want a home near the city and by families abroad who want one to return to. An overseas buyer cannot drop in on Sunday. We build project pages with the Gujarat RERA registration number, carpet areas, floor plans, a dated construction photo log and a video call booking that shows the time in both countries.' },
      { name: 'Clinics, hospitals and diagnostic centres', text: 'People come into Bharuch from Amod, Jambusar, Vagra and Hansot for a specialist, and they want to know who is available today before setting out. We build doctor and treatment pages with qualifications, consulting days, cashless insurance details and directions, plus booking on WhatsApp in Gujarati. It is the kind of website that helped a Surat dental clinic we built for go from 25 to 58 patients a day.' },
      { name: 'Sujani weavers, peanut brands and food businesses', text: 'Bharuch is known for two things people carry home. Sujani, the double cloth quilt woven here with cotton filled into small pockets on the loom, received its own geographical indication in 2024. The city has also long been a centre for processing peanuts, and its roasted and salted ones are a name in themselves. Both deserve better than a marketplace listing: a site that tells the story, shows the makers, offers gift packs and bulk orders, and lets a customer in Leicester or Mumbai order without phoning.' },
      { name: 'CAs, consultants and local services', text: 'Contract labour registers, GST, factory licences, pollution board consents and import export paperwork keep Bharuch\'s professional firms busy. A page for each service, written for the plant manager or contractor who needs it, brings better enquiries than a visiting card online. It is the kind of website that helped one of our CA clients in Surat win 34 new clients in 3 months.' },
    ],
    faqs: [
      { question: 'How do I choose the best website design company in Bharuch?', answer: 'Ask each one for the same four things: live websites they have built, a fixed price in writing, who will write the content, and whose name the domain and hosting will be in. Then open one of their sites on your phone and see how quickly you understand what that business does. For an industrial company, also check that they can handle product specifications and documents without making up claims. We show our work openly, agree the price before starting, write the content with you and hand over ownership. You deal with the founder throughout.' },
      { question: 'We work as a contractor inside Dahej and Jhagadia plants. What should our website include?', answer: 'Everything a purchase team asks for in vendor registration, in one place: your registered name and address, GST number, years in business, services by trade, equipment list, manpower strength, safety policy and training, licences, and a list of the plants you may name. Many plants do not allow photos inside or the use of their logo, so we use pictures from your own yard and describe the job without breaking your contract. You approve every line before it goes live.' },
    ],
    related: ['ankleshwar', 'vadodara', 'vapi'],
  },
  {
    slug: 'khambhat',
    id: 'city-khambhat',
    name: 'Khambhat',
    state: 'Gujarat',
    intro:
      'Khambhat, the old port of Cambay at the head of the Gulf of Khambhat, still cuts, drills and polishes agate and carnelian into beads the way its craftsmen have for centuries, and sells them to jewellery makers, wholesalers and shops around the world. We design and build websites for Khambhat agate makers, stone traders, kite makers, sweet shops and local businesses that need buyers far away to find and trust them.',
    local: [
      'For hundreds of years ships carried Cambay\'s cloth, indigo and stone ornaments across the Indian Ocean, until the harbour silted up and the sea trade moved south to Surat. What stayed was the skill. Khambhat has no agate of its own: the rough stone is brought from the hills around Rajpipla, then baked to bring out its reds and oranges, chipped, ground, drilled and polished in small workshops across the old town. The craft is registered as a geographical indication, Agates of Cambay, and Khambhat is often called the only place in India where the bead making of the Harappan period survives as a living trade. Many families here also cut diamonds and coloured stones, make kites for Uttarayan, run sweet shops known for halwasan and sutarfeni, or work in fishing and salt.',
      'Almost every serious buyer of Khambhat\'s work is somewhere else. A jewellery designer in Jaipur sourcing carnelian rondelles, a wholesaler in Mumbai, a crystal shop in Germany, a bead seller in the United States or a gift company in Dubai will search, compare and message several suppliers before ordering, and many of them have only ever seen Khambhat stone under another seller\'s name. A clear website with real photos, sizes, grades and a way to order samples lets a workshop sell under its own name. We build them fully remotely, on video calls, screen share reviews and WhatsApp, in Gujarati, Hindi or English.',
    ],
    sectors: [
      { name: 'Agate and carnelian bead makers', text: 'The heart of Khambhat\'s trade is the bead: round, faceted, tube, rondelle, chip and carved shapes in carnelian, onyx, moss agate, jasper and the many local varieties that traders know by Gujarati names. Overseas buyers order by shape, size in millimetres, grade, strand length and quantity, and they want to know whether the colour is natural or treated. We build a product catalogue organised the way they search, with a size chart, honest notes on heating and dyeing, minimum order quantities, sample orders and an enquiry form that takes a full list in one go.' },
      { name: 'Agate jewellery, gift and decor makers', text: 'Beyond loose beads, Khambhat workshops make necklaces, bracelets, rings, pendants, figurines, bowls, coasters, boxes, chess sets and other decor in agate. These sell to boutiques, interior stores, gift companies and online sellers who need clean photos on a plain background, dimensions, weight and packing details, and they often ask for private label work. A website with collections, a wholesale price request and a page explaining custom orders brings in those buyers directly, without a middleman.' },
      { name: 'Exporters and gemstone traders', text: 'Some Khambhat firms buy from many workshops and export in volume, and others trade in diamonds, rubies and other coloured stones as well as agate. Their buyers are importers who check the company before sending an advance payment. We build an exporter website with the company\'s registered details, the product range, packing and shipping methods, payment terms in general words, trade fair participation you can show, and only the memberships and certifications you actually hold.' },
      { name: 'Healing crystal and spiritual product sellers', text: 'A large share of agate now sells as healing crystals, chakra sets, malas, pyramids, spheres and trees. That market is crowded, and much of it makes claims that cannot be proved. We help Khambhat sellers present these products by what they are, stone, size, finish and use as decor or in practice, without promising health or financial outcomes, which keeps the brand trustworthy and keeps you within advertising rules.' },
      { name: 'Kite makers and kite wholesalers', text: 'Kite making is another long established business in Khambhat, and the season builds for weeks before Uttarayan in January. Retailers and wholesalers in Ahmedabad, Vadodara, Surat and further away place their orders well in advance. A simple website with kite types and sizes, thread and accessories, wholesale bundles, the order deadline for the season and WhatsApp ordering helps a maker book more of the season before it starts.' },
      { name: 'Sweet shops and food makers', text: 'Halwasan and sutarfeni are what visitors take home from Khambhat, and families settled in Mumbai, the UK and America miss them. A sweet shop or food maker can sell gift boxes beyond the town with a website that shows each item with its ingredients, shelf life and how it is packed, takes festive orders in advance and displays the FSSAI licence number. We plan delivery zones and transit times with you so nothing arrives stale.' },
      { name: 'Clinics, schools and local services', text: 'People from Tarapur, Petlad and the villages of Khambhat taluka come into the town for doctors, schools, coaching classes and shops. They search on their phones in Gujarati and English, and they want timings, directions and a phone number that is answered. We build small, fast websites for clinics, schools, builders and service businesses, the kind of site that helped a Surat dental clinic we built for go from 25 to 58 patients a day.' },
    ],
    faqs: [
      { question: 'How do I choose the best website design company in Khambhat?', answer: 'Ask each one for the same things: live websites they have built, a fixed price in writing, who will write the content, and whose name the domain and hosting will be in. For an agate business, also ask how they will show products to overseas buyers: sizes, grades, natural or treated colour, minimum orders and sample requests, and whether the site can take enquiries in English from buyers abroad while your team works in Gujarati. We show our work openly, agree the price before starting, write the content with you and hand over full ownership. You deal with the founder throughout.' },
      { question: 'We sell agate beads to buyers abroad. Should the website show prices?', answer: 'Usually not fixed prices for every item, because bead prices move with the stone, the grade, the size and the order quantity. A better approach is a clear catalogue with shapes, sizes and grades, a minimum order for each, and a quick quote form, plus a small set of sample packs with a published price so a new buyer can start without risk. If you want to sell retail strands or gift items directly, we can add an online store with international shipping, and the site then needs clear return, refund and contact details.' },
    ],
    related: ['anand', 'bhavnagar', 'vadodara'],
  },
];

export function getCity(id: string): City | undefined {
  return CITIES.find((city) => city.id === id);
}
