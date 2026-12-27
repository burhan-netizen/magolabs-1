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
  {
    key: 'mumbai--ca-firms',
    id: 'ci-mumbai--ca-firms',
    city: 'mumbai',
    label: 'CA firms',
    term: 'CA Firm',
    audience: ['CA firms', 'chartered accountants', 'tax consultants'],
    intro:
      'A founder in Andheri needs a CA for GST and ROC filings, an NRI in Dubai needs someone in Mumbai for a capital gains return on a flat sale, a trader in Masjid Bunder wants a firm that handles his audit. Each of them checks the firm online before calling. We design and build websites for CA firms, chartered accountants and tax consultants in Mumbai that explain your practice clearly and keep to the ICAI website guidelines.',
    local: [
      'The Western India Regional Council of ICAI is based in Mumbai, and the city\'s practices range from sole practitioners in Ghatkopar, Borivali, Thane and Vashi to multi-partner practices around Fort, Nariman Point and BKC that audit listed companies, banks and large groups. When a prospective client has a dozen names from friends and a search, the firm whose website explains what it actually does, who the partners are and how to reach them is the one that gets the call.',
      'What a Mumbai client needs varies more than in most cities. Startups want company incorporation, FEMA filings for foreign investment and monthly bookkeeping; NRIs want help with property sale, TDS refunds and Form 15CA and 15CB; traders and small manufacturers want GST, audits and Maharashtra profession tax, which the state GST department administers. A website with a clear page for each of these, written in the words clients search, does more than a single list of fifteen services ever will.',
      'A CA firm website also has to stay inside rules most businesses never think about. The ICAI website guidelines, last revised by the Council in February 2020, and the Institute\'s 2020 advisory on them, bar client names and logos, testimonials with client names, mentions of fees, phrases such as "best firm" or "leading firm", "why choose us" sections, awards, rankings, media coverage and event photo galleries. We build within those limits from the start: factual pages about the firm, its partners and its services, passport style partner photos, and a simple enquiry route, with your firm signing off every word.',
    ],
    builds: [
      'A page for each area of practice: GST, income tax, audit, company law, FEMA, NRI taxation and more',
      'Partner and team profiles with qualifications, membership details and passport style photos',
      'NRI pages that explain property sale, TDS refunds, Form 15CA and 15CB and repatriation in plain words',
      'A knowledge section for articles, due date calendars and budget updates your team can post',
      'Branch pages for firms with offices in more than one part of Mumbai or outside the city',
      'An enquiry form, click to call and WhatsApp that reach the right partner',
      'Copy and structure written to the ICAI website guidelines, with no fees, client names or testimonials',
      'On-page SEO for each service and area, plus Google Business Profile setup',
    ],
    faqs: [
      { question: 'What can a CA firm website in Mumbai show under the ICAI guidelines?', answer: 'Factual information about the firm: its name, partners and their qualifications, the professional services it offers, its offices and contact details, and educational content such as articles and videos. The ICAI advisory on its website guidelines lists what is not allowed, including client names and logos, testimonials with client names, mentions of professional fees or free services, expressions such as "best firm", "leading firm" or "top firm", "why choose us" sections, awards, gradings such as "Tier 2 firm", media coverage, and photographs other than passport style. We write every page with those limits in mind, and your firm stays responsible for the final content.' },
      { question: 'Can a chartered accountant in Mumbai do SEO and appear on Google?', answer: 'Yes. Nothing in the ICAI advisory stops a firm from having a well built, fast website that Google can understand. What changes is the wording: the pages describe your services factually, without claims of being the best or comparisons with other firms. A page for each service, with the areas you serve named the way clients search, such as GST consultant in Andheri or NRI tax filing in Mumbai, and a properly set up Google Business Profile, is how a CA firm gets found without breaking any rule.' },
      { question: 'Many of our clients are NRIs. How should the website speak to them?', answer: 'NRIs usually find a Mumbai CA from abroad, often for one job: selling a flat, claiming a TDS refund, filing a return or sending money out. We build NRI pages that explain each of these in plain words, list the documents needed, show working hours in IST, and let them reach you by email or WhatsApp across time zones. Everything stays factual, as the guidelines require.' },
      { question: 'We are a small practice of one or two partners. Is a website worth it?', answer: 'Yes, often more than for a large firm, because a small practice relies on people being able to check it after a referral. A clean website with your profile, your services and a way to reach you is enough to start, and you can add a knowledge section later. One CA firm we built a website for won 34 new clients in 3 months.' },
      { question: 'How do I choose the best CA firm website design company in Mumbai?', answer: 'Search for the best or top CA website design agency in Mumbai and you will find plenty, many selling the same template to every firm. Ask each one whether they know the ICAI website guidelines well enough to keep your site within them, whether the site is designed from scratch, and whether they handle SEO and your Google Business Profile so the website brings enquiries. We design and develop every site from a blank page, write to the ICAI guidelines, include on-page SEO, and show our CA firm work before you decide.' },
    ],
  },
  {
    key: 'mumbai--doctors',
    id: 'ci-mumbai--doctors',
    city: 'mumbai',
    label: 'Doctors and clinics',
    term: 'Doctor',
    audience: ['doctors', 'clinics', 'dentists'],
    intro:
      'A family in Chembur looking for a paediatrician who sees children on Sunday mornings, an office worker in Lower Parel who wants a dentist close to work, a patient in Borivali comparing knee specialists before a second opinion: in Mumbai almost everyone checks a doctor online before they call. We design and build websites for doctors, clinics and dentists in Mumbai that set out who you are, what you treat, where and when you consult, and that keep to the NMC rules on advertising.',
    local: [
      'Mumbai practice rarely fits in one address. A consultant might see patients at their own clinic in Dadar in the morning, at a hospital in Bandra or Andheri in the afternoon and at a polyclinic in Thane on two evenings a week, and patients choose by specialty, suburb and which local train line they live on. Listing apps put you next to every other doctor in the area. Your own website is the one place that shows every location you consult at, the days and hours for each, and how to book at the one nearest the patient.',
      'The rules on what a doctor can say online tightened in 2026. The National Medical Commission\'s Guidelines on Ethical Advertising and Public Communication, issued on 6 October 2026 and read with the 2002 conduct regulations, ask doctors to show their name, qualifications, registration status and State Medical Register or National Medical Register number, and bar phrases such as "best doctor" or "No.1 specialist", patient testimonials for promotion, before and after photographs, discounts and offers, and AI generated promotional campaigns. Factual information such as qualifications, services, facilities, timings and a plain statement of charges is still allowed. For most Mumbai doctors the registration on the page is with the Maharashtra Medical Council, and we put that number on every profile.',
      'Dentists follow their own code. The Revised Dentists (Code of Ethics) Regulations, 2014 allow a dentist or group of dentists to advertise as long as they maintain decorum, now under the National Dental Commission, and the same factual, no hype approach serves a dental clinic in Ghatkopar or Malad just as well. Nursing homes and day care centres registered under the Maharashtra Nursing Homes Registration Act also have a Standard Charter of Patients\' Rights under the 2021 amendment rules, and a clinic website is a natural place to publish it next to your facilities, in English, Marathi and Hindi.',
    ],
    builds: [
      'A page for each place you consult, with days, timings, the nearest station, a map and a booking route for that location',
      'Doctor profiles with qualifications, specialty, Maharashtra Medical Council or NMR registration number and languages spoken',
      'Condition and treatment pages written as plain health information, with no cure claims, testimonials or before and after photos',
      'Appointment requests by WhatsApp, call or a short form that follow each location\'s schedule',
      'Dental clinic pages for treatments, equipment and sterilisation, with fees shown factually if you choose to show them',
      'A doctor directory and facility pages for polyclinics and nursing homes, with the patient rights charter',
      'Pages in Marathi, Hindi or Gujarati where your patients prefer them',
      'On-page SEO for each specialty and suburb, plus a Google Business Profile for every clinic you run',
    ],
    faqs: [
      { question: 'What must a doctor\'s website in Mumbai show under the 2026 NMC guidelines?', answer: 'Under the NMC Guidelines on Ethical Advertising and Public Communication of 6 October 2026, a doctor publishing online should show their name, qualifications, registration status and SMR or NMR registration number, and a clinic should list its doctors with the same details. The website can carry factual information: services, facilities, equipment, timings, locations and a plain statement of charges. It should not carry "best" or "No.1" claims, promotional patient testimonials, before and after photographs, discounts or offers, fear based messages, or AI generated promotional material. We build every page within those limits, and you stay responsible for the final content, so we take you through it before launch.' },
      { question: 'I consult at three places in Mumbai. Can one website handle that?', answer: 'Yes, and it should. We build a page for each location with its address, days and hours, the nearest station, a map and its own booking route, so a patient in Mulund is not sent to your Colaba clinic. Each location can have its own Google Business Profile linked to its page, which is also how Google learns to show you for searches in each suburb. When your schedule changes, you or your staff update it in the CMS.' },
      { question: 'Can we show patient reviews and stories on the website?', answer: 'Not as promotion. The 2026 NMC guidelines bar doctors from requesting or sharing patient testimonials for professional promotion, and say that patient consent alone does not make a promotional testimonial or before and after picture acceptable. Genuine Google reviews that patients choose to leave on your Business Profile are a different thing, but they must never be bought, written for patients or rewarded. On the website we let your qualifications, your locations and clear health information do the work instead.' },
      { question: 'Can a dental clinic in Mumbai have the same kind of website?', answer: 'Yes. Dentists follow the Revised Dentists (Code of Ethics) Regulations, 2014, which allow a dentist to advertise while maintaining decorum, and the regulator is now the National Dental Commission. We build dental sites with treatment pages, the dentists\' qualifications and registration, equipment and sterilisation details and easy booking, all written factually. The Surat dental clinic we built a website for went from 25 to 58 patients a day.' },
      { question: 'How do I choose the best doctor website design company in Mumbai?', answer: 'Search for the best or top website design agency for doctors in Mumbai and you will find plenty, many still selling sites full of testimonials and "best doctor" banners that the 2026 NMC guidelines now rule out. Ask each one whether they know those guidelines, whether the site is designed from scratch, whether it can handle several consulting locations, and whether they handle SEO and your Google Business Profile. We design and develop every site from a blank page, write within the NMC rules, include on-page SEO, and show our clinic work before you decide.' },
    ],
  },
  {
    key: 'mumbai--diamond-jewellery',
    id: 'ci-mumbai--diamond-jewellery',
    city: 'mumbai',
    label: 'Diamond companies and jewellers',
    term: 'Jewellery',
    audience: ['diamond companies', 'jewellers'],
    intro:
      'A buyer in Antwerp checking a polished diamond supplier at Bharat Diamond Bourse, a retailer in Dubai looking for a jewellery manufacturer in SEEPZ, a bride\'s family in Ghatkopar comparing bridal sets before a trip to Zaveri Bazaar: in Mumbai\'s diamond and jewellery trade, people look you up before they ask for a price. We design and build websites for diamond companies and jewellers in Mumbai that present your goods with the clarity the trade expects and turn a careful look into a serious enquiry.',
    local: [
      'The Gem and Jewellery Export Promotion Council, which has its registered office at Bharat Diamond Bourse in Bandra Kurla Complex, describes Mumbai as India\'s largest exporter of gems and jewellery, and names Zaveri Bazaar, Bharat Diamond Bourse and SEEPZ as its key hubs. Each has a different buyer. A polished diamond trader at BDB sells to importers and manufacturers abroad, a SEEPZ jewellery unit sells to retail chains and brands overseas, and a showroom in Zaveri Bazaar, Dadar, Borivali or Ghatkopar sells to families buying gold, diamond and bridal jewellery. A website has to be built for the buyer you actually serve, not a generic "luxury" template.',
      'For trade buyers, a diamond company website is due diligence. They want to see how long you have been in the business, what you specialise in by shape, size and quality range, which grading labs certify your stones, whether you deal in natural or lab grown diamonds or both, and how to reach the right person across time zones. Many Mumbai diamond houses also have cutting and polishing units in Surat, and a website that explains the whole chain, from rough to polished to set, answers the questions a new buyer would otherwise ask over several emails.',
      'Retail customers check different things. Gold hallmarking has been mandatory in notified districts since 2021, and every hallmarked piece now carries a six digit HUID that buyers can verify in the Bureau of Indian Standards\' BIS Care app, so a jeweller\'s website should show its BIS registration and explain hallmarking plainly. We also make sure prices or price ranges, making charges, buyback and exchange terms and certification details are stated honestly, natural and lab grown stones are always labelled clearly, and enquiries for high value pieces go privately to your team on WhatsApp or by appointment.',
    ],
    builds: [
      'Trade pages for diamond companies by shape, size, colour and clarity range, with the grading labs you work with and a private enquiry route',
      'Clear labelling of natural and lab grown diamonds on every product and collection page',
      'Collection pages for jewellers, from daily wear gold to bridal and diamond jewellery, with photography and video that load fast on phones',
      'BIS hallmarking and HUID information, your BIS registration and certification details where buyers look for them',
      'Appointment booking for showroom visits and private viewings, sent to your team on WhatsApp',
      'Pages for export buyers with your capabilities, manufacturing setup in Mumbai or Surat, and contact hours in IST',
      'Gold rate, making charges and buyback or exchange policy pages your team can update in the CMS',
      'On-page SEO for each collection and area, plus Google Business Profile setup for every showroom',
    ],
    faqs: [
      { question: 'Should a jewellery website in Mumbai show BIS hallmarking and HUID details?', answer: 'Yes. Hallmarking of gold jewellery has been mandatory in notified districts since 2021, and each hallmarked piece carries a six digit HUID that a customer can check in the BIS Care app from the Bureau of Indian Standards. Showing your BIS registration and a short, plain explanation of hallmarking and HUID on the website reassures buyers before they visit. We add these details exactly as they appear on your certificates, and your team confirms them before launch.' },
      { question: 'We sell to diamond buyers abroad. What should our website show them?', answer: 'Trade buyers use your website to decide whether you are worth a call. We build pages that set out your history and specialisation, the shapes, sizes and quality ranges you deal in, the grading labs that certify your stones, whether you supply natural or lab grown diamonds, your manufacturing setup and how to reach your team across time zones. We do not put stock or prices online unless you want them there, and enquiries go privately to the right person.' },
      { question: 'Can a jeweller in Mumbai sell online through the website?', answer: 'Yes, if it suits your business. Many jewellers prefer a catalogue with price ranges and an appointment or WhatsApp enquiry for high value pieces, while others sell daily wear gold, silver or diamond jewellery online with secure payment and insured delivery. We plan the right mix with you, show making charges and policies clearly, and keep your stock and gold rate easy to update in the CMS.' },
      { question: 'How do we show both natural and lab grown diamonds without confusing buyers?', answer: 'Label them clearly and separately. Every collection and product page we build states whether the stone is natural or lab grown, alongside its certification, and the two are kept in separate collections with their own explanation, so a buyer never has to ask. Clear labelling protects your reputation with both trade and retail customers.' },
      { question: 'How do I choose the best jewellery website design company in Mumbai?', answer: 'Search for the best or top jewellery web design agency in Mumbai and you will find plenty, many selling the same luxury theme to every jeweller. Ask each one whether they understand the difference between a trade diamond website and a retail showroom website, whether the site is designed from scratch, whether product photography will load fast on phones, and whether they handle SEO and your Google Business Profile so the website brings enquiries. We work with Mumbai businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO, and show our diamond and jewellery work before you decide.' },
    ],
  },
  {
    key: 'mumbai--interior-designers',
    id: 'ci-mumbai--interior-designers',
    city: 'mumbai',
    label: 'Interior designers and architects',
    term: 'Interior Designer',
    audience: ['interior designers', 'architects'],
    intro:
      'A couple who just took possession of a 2BHK in a Thane tower, a family moving back into a redeveloped building in Vile Parle, an NRI in Singapore doing up a flat in Powai without flying in, a founder fitting out a new office in Lower Parel: in Mumbai, people hiring an interior designer or an architect look at the work online first. We design and build websites for interior designers and architects in Mumbai that show your projects properly, explain how you work and bring the right clients to a first meeting.',
    local: [
      'Mumbai homes are small and expensive, and that changes what a client wants to see. A family with a 1BHK in Borivali or a 2BHK in Chembur is not looking for a sprawling villa portfolio; they want proof that you can make 600 square feet feel larger, fit storage into every wall and finish the job on time. Office, retail and restaurant clients in BKC, Andheri, Lower Parel and Worli want to see commercial fit outs, timelines and how you work around building rules. A website that groups your projects by type and size, with real photos and the brief behind each one, lets each client find the work that matches theirs.',
      'Work inside a Mumbai flat also runs through the housing society. Under the model bye-laws for cooperative housing societies in Maharashtra, a member needs the managing committee\'s prior written permission for additions or alterations to a flat, and structural changes need the permission of the local authority and the supervision of a structural engineer from its panel. The state published draft model bye-laws in 2026, so the wording may change. Clients who have been through a stalled renovation ask about this before they hire anyone, so we give your process page a clear section on society permissions, working hours and who handles what.',
      'Architects have one more thing to plan for. Only a person registered with the Council of Architecture may use the title architect, and the Architects (Professional Conduct) Regulations, 1989 restrict how a registered architect may advertise or seek work. For architects we keep the website factual: the firm, the principals and their COA registration, completed projects, services and contact details, with no claims, discounts or inducements. Interior designers face fewer formal rules, but the same plain, honest approach is what wins a careful Mumbai client.',
    ],
    builds: [
      'Project pages grouped by homes, offices, retail and hospitality, each with real photos, the brief, the size, the location by area and what you did',
      'Before and after pages for renovations and redevelopment handover flats, showing layout changes in small homes',
      'A process page covering design, approvals, society permissions, execution and handover, with typical timelines',
      'Service pages for turnkey interiors, design only consultations, modular kitchens and wardrobes, office fit outs and architecture',
      'Principal and team profiles, with COA registration details for architects',
      'Remote consultation booking for NRI and out of town clients, by video call or WhatsApp',
      'Fast loading image galleries that keep their quality on a phone without slowing the site down',
      'On-page SEO for each service and area, plus Google Business Profile setup for your studio',
    ],
    faqs: [
      { question: 'Should our website talk about housing society permissions in Mumbai?', answer: 'Yes, briefly and clearly. Under the model bye-laws that Mumbai cooperative housing societies follow, a member needs the managing committee\'s prior written permission before making additions or alterations to a flat, and any structural change needs the local authority\'s permission and the supervision of a structural engineer from its panel. Maharashtra published draft model bye-laws in 2026, so check the current version and your client\'s own society rules. A short section on your process page that explains who applies for permissions, the society\'s working hours and how you handle neighbours tells a client you have done this many times.' },
      { question: 'Can an architect in Mumbai have a portfolio website?', answer: 'Yes, but it has to stay within the rules. Only someone registered with the Council of Architecture can call themselves an architect, and the Architects (Professional Conduct) Regulations, 1989 restrict a registered architect from advertising professional services or soliciting work, with limited exceptions. We build architect websites as factual records of the practice: the principals and their registration, completed projects, services offered and contact details, with no "best architect" claims, offers or client testimonials. Check the current regulations with the Council of Architecture, and you sign off every word before launch.' },
      { question: 'How should we show projects when most Mumbai flats are small?', answer: 'Show the small projects proudly and in detail. A client with a 1BHK or 2BHK wants to see how you handled a similar space: the layout before and after, the storage you built in, the materials and what it cost to run, not only wide shots of a large bungalow. We group projects by type and size, add the area, a short brief and floor plans where you have them, and keep the photos large and fast on a phone.' },
      { question: 'Can clients abroad hire us through the website?', answer: 'Yes, and many Mumbai designers already work with NRIs who own flats here. We add a page that explains how you work with clients who cannot visit: video consultations, shared mood boards, material approvals by video and photo, site updates on WhatsApp and payment milestones. A booking form that asks for the client\'s time zone and preferred call time makes the first step easy.' },
      { question: 'How do I choose the best interior designer website design company in Mumbai?', answer: 'Search for the best or top web design agency for interior designers in Mumbai and you will find plenty, many selling the same portfolio theme to every studio. Ask each one whether the site is designed from scratch around your work, whether your photos will stay sharp and still load fast on a phone, whether they understand the limits on how architects can present themselves, and whether they handle SEO and your Google Business Profile so the website brings enquiries. As a website developer for design studios, we work with Mumbai businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO, and show our work before you decide.' },
    ],
  },
  {
    key: 'mumbai--restaurants',
    id: 'ci-mumbai--restaurants',
    city: 'mumbai',
    label: 'Restaurants, cafes and cloud kitchens',
    term: 'Restaurant',
    audience: ['restaurants', 'cafes', 'cloud kitchens'],
    intro:
      'Friends deciding between a brunch place in Bandra and a new cafe in Khar, an office team in BKC looking for a private dining room for Friday, a family in Thane ordering dinner from a cloud kitchen they found last week: in Mumbai, people check the menu, the photos and the location before they choose where to eat or order. We design and build websites for restaurants, cafes and cloud kitchens in Mumbai that show your food properly, keep the menu current and bring bookings and orders straight to you.',
    local: [
      'Mumbai has one of the most crowded food scenes in the country, and every neighbourhood plays by its own rules. Lower Parel and Worli draw evening crowds to the mill compounds, Bandra, Khar and Juhu are full of cafes and brunch places, Colaba, Fort and Kala Ghoda mix old Irani cafes with new restaurants for office goers and tourists, and Andheri, Powai, Thane and Navi Mumbai have their own busy dining streets and large residential catchments for delivery. A diner looking for a place near them rarely scrolls far, so a restaurant whose website and Google profile clearly say where it is, what it serves and when it is open has a real advantage.',
      'Delivery is a large part of the business here, and for cloud kitchens it is the whole business. Aggregator apps bring new customers, but each order through them carries a commission and the customer relationship stays with the app. A website with your own menu, ordering and WhatsApp route lets regular customers order from you directly, lets a cloud kitchen with several brands give each brand its own page and lets corporate and party orders reach your team without going through anyone else.',
      'Food businesses in Mumbai also work under FSSAI rules that a website should respect. Since January 2022 FSSAI has required the 14 digit licence or registration number on bills and invoices, and under the Food Safety and Standards (Labelling and Display) Regulations, 2020, food service establishments with a central licence or outlets at ten or more locations must show calorie information on their menus. We show your FSSAI number in the footer and on online orders, keep veg, non-veg and Jain markings clear on every dish, and for chains we build menus that can carry calorie and allergen details as the regulations ask, with your team confirming every figure.',
    ],
    builds: [
      'A menu your team can update in minutes, with veg, non-veg and Jain markings, prices and seasonal specials, so the website always matches the kitchen',
      'Direct ordering with online payment, plus WhatsApp ordering for regulars, so repeat customers can order without an aggregator',
      'Table reservation and enquiry forms for private dining, birthdays, office parties and large groups',
      'Outlet pages for each location, with the address, nearest station, timings, map and its own booking route',
      'Brand pages for cloud kitchens running several brands from one kitchen, each with its own menu and story',
      'Food and interior photo galleries that look appetising and stay fast on a phone',
      'Catering and corporate order pages for offices in BKC, Lower Parel, Andheri and Powai',
      'On-page SEO for each cuisine, dish and area, plus a Google Business Profile for every outlet',
    ],
    faqs: [
      { question: 'What FSSAI details should a restaurant website in Mumbai show?', answer: 'At the very least, your FSSAI licence or registration number. FSSAI has required the 14 digit number on bills, invoices and cash memos since January 2022, so we show it in the website footer and on every online order confirmation. If you run a chain with a central licence or outlets at ten or more locations, the Labelling and Display Regulations, 2020 also ask you to show calorie information on your menus, and we build the online menu so it can carry the same details. Your team confirms the licence number and every figure before launch.' },
      { question: 'We are a cloud kitchen with three brands. Do we need three websites?', answer: 'Usually not. One website with a clear page for each brand, each with its own menu, photos and ordering link, is easier to manage and builds one strong presence with Google, while each brand still looks like itself. If a brand has grown large enough to need its own domain, we can build it on the same system so your team updates menus in one place.' },
      { question: 'Can customers order directly from our website instead of through the apps?', answer: 'Yes. We add direct ordering with online payment or cash on delivery, delivery areas by pincode, and a WhatsApp ordering option for regulars. Many Mumbai restaurants keep the aggregator apps for new customers and use their own website to give returning customers a direct way to order, which keeps those orders and that relationship with you.' },
      { question: 'We have outlets in Bandra, Lower Parel and Thane. How should the website handle that?', answer: 'Each outlet gets its own page with its address, the nearest station, timings, a map, photos and its own booking or order route, so a diner in Thane is never sent to your Bandra outlet. Each page links to that outlet\'s Google Business Profile, which is also how Google learns to show the right outlet for searches in each part of the city. Menus that differ by outlet can be managed separately in the CMS.' },
      { question: 'How do I choose the best restaurant website design company in Mumbai?', answer: 'Search for the best or top restaurant web design agency in Mumbai and you will find plenty, many selling the same food template to every restaurant. Ask each one whether the menu is easy for your own team to update, whether direct ordering is included, whether the site can handle several outlets or brands, whether your photos will stay fast on a phone and whether they handle SEO and your Google Business Profile so the website brings bookings and orders. We work with Mumbai businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO, and show our work before you decide.' },
    ],
  },
  {
    key: 'mumbai--exporters',
    id: 'ci-mumbai--exporters',
    city: 'mumbai',
    label: 'Import export firms and trading companies',
    term: 'Import Export',
    audience: ['import export firms', 'trading companies'],
    intro:
      'A buyer in Dubai looking for a new chemicals supplier, a distributor in Nairobi comparing three Indian trading houses, a retailer in New Jersey checking a home textiles exporter before a first order: overseas buyers find and vet Mumbai firms online, often without ever visiting India. We design and build websites for import export firms and trading companies in Mumbai that show what you supply, prove you are a real and registered business and turn a foreign buyer\'s first visit into a request for quotation.',
    local: [
      'Mumbai has traded with the world for centuries, and the trade still runs through the city. Old trading houses work out of Masjid Bunder, Kalbadevi and Mandvi, corporate trading and export offices sit in Fort, Nariman Point, BKC and Andheri, and SEEPZ in Andheri East is home to gem, jewellery and electronics exporters. Containers move through Jawaharlal Nehru Port at Nhava Sheva, the country\'s largest container port, and through Mumbai Port, air cargo moves through the airport at Sahar, and much of the stock waits in warehouses in Bhiwandi. Several export promotion councils, including the Gem and Jewellery Export Promotion Council, CHEMEXCIL for chemicals and dyes and PLEXCONCIL for plastics, have their head offices in the city.',
      'The buyers these firms sell to are far away and careful. Before an importer in the Gulf, Africa, Europe or the Americas sends an enquiry, they want to see your product range with real specifications, your certifications, the markets you already ship to and proof that you are a registered business that will still answer the phone after the advance is paid. Trade portals and B2B marketplaces bring enquiries, but they put you on the same page as every competitor and many buyers move on to check the supplier\'s own website before they trust a price.',
      'Every firm that imports or exports from India needs an Importer Exporter Code from the Directorate General of Foreign Trade, and DGFT requires the IEC details to be updated online every year between April and June or the code can be deactivated. Exporters claiming benefits under the Foreign Trade Policy also need a Registration cum Membership Certificate from the relevant export promotion council. We show your IEC, GSTIN, RCMC, status holder recognition and product certifications where buyers expect to find them, so an overseas buyer can verify you in a minute and your team never has to resend the same documents to every new enquiry.',
    ],
    builds: [
      'Product catalogue pages by category, with specifications, grades, HS codes, packing options, minimum order quantities and photos your team can update in the CMS',
      'A request for quotation form that asks for the product, quantity, destination port and Incoterms such as FOB Nhava Sheva or CIF, so your team can price the enquiry the same day',
      'A company and compliance page with your IEC, GSTIN, RCMC, status holder recognition, ISO and product certifications, bank reference details on request and the markets you ship to',
      'Downloadable catalogues, technical data sheets and safety data sheets, with or without a short form so you know who downloaded them',
      'Pages in the languages your buyers read, such as Arabic, French or Spanish, written properly for each market rather than machine translated',
      'Separate sections for imports and domestic distribution, for firms that bring in goods and sell them to Indian buyers as well as exporting',
      'WhatsApp and email contact that works across time zones, with office hours shown in IST and an option to book a video call',
      'On-page SEO for each product and market, so a buyer searching for a product and supplier from Mumbai or India finds your page and not only a marketplace listing',
    ],
    faqs: [
      { question: 'Should our website show our IEC, GST and RCMC numbers?', answer: 'For most exporters, yes. An overseas buyer cannot walk into your office in Fort or Masjid Bunder, so the website has to do the checking for them. We show your Importer Exporter Code, GSTIN and company details on a clear compliance page, along with your RCMC from the export promotion council, any status holder recognition under the Foreign Trade Policy and your product certifications. Bank details are better shared on request after a buyer is verified, because published bank details are a common target for payment fraud. Your team confirms every number before launch.' },
      { question: 'We already get enquiries from B2B portals. Why do we need our own website?', answer: 'Portals put you next to every competitor selling the same product and often send the same enquiry to several suppliers, so the conversation starts with price. Most serious buyers who find you on a portal then search your company name before placing an order, and a well built website with your full range, certifications and export history is what convinces them. It is also the only place where enquiries come to you alone and where your trade fair visitors, email signatures and Google searches can all lead.' },
      { question: 'Do we need the website in other languages?', answer: 'Only for the markets that matter to you. English covers most buyers in the Gulf, Africa, Europe and the Americas, but a page in Arabic for Gulf distributors, French for West and North Africa or Spanish for Latin America can make a real difference if you sell there. We build the language versions properly, with each page written or reviewed by someone who knows the language and the trade, and set up the technical tags so Google shows the right version in each country.' },
      { question: 'We trade in many products. How should the catalogue be organised?', answer: 'By the way your buyers search. A chemicals trader usually needs pages by product with grades, CAS numbers, packing and data sheets, a textiles exporter needs pages by fabric and end use, and a general trading company needs clear categories with a few hero products in each. Each product page gets its own address, specifications and quotation button, so a buyer who searches for that product lands on exactly the right page. Your team can add products and change specifications in the CMS as your range changes.' },
      { question: 'How do I choose the best import export website design company in Mumbai?', answer: 'Search for the best or top export website design agency in Mumbai and you will find many, some selling the same catalogue template to every trader. Ask each one whether they have built product catalogues with specifications and quotation forms, whether they understand how overseas buyers check a supplier, whether the site will load quickly for a buyer abroad and whether they handle SEO for product and country searches. We work with Mumbai businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO, and show our work before you decide.' },
    ],
  },
  {
    key: 'mumbai--coaching',
    id: 'ci-mumbai--coaching',
    city: 'mumbai',
    label: 'Coaching classes and tuition classes',
    term: 'Coaching',
    audience: ['coaching classes', 'tuition classes'],
    intro:
      'A parent in Borivali choosing between three JEE and NEET institutes for class 11, a student in Thane looking for MHT-CET crash course batches, a family in Powai comparing IB and IGCSE tutors, a commerce graduate in Dadar shortlisting CA Foundation classes: almost every coaching decision in Mumbai now starts with a search and a few tabs open on a phone. We design and build websites for coaching classes and tuition classes in Mumbai that set out courses, batches, faculty and fees honestly, show results the way the rules allow and turn a parent\'s late night search into a demo lecture booking.',
    local: [
      'Mumbai\'s coaching market is crowded and spread along the train lines. Vile Parle, Andheri and Borivali on the western line, Dadar and Ghatkopar on the central line, Thane, Kalyan and Dombivli further out and Vashi, Nerul and Kharghar in Navi Mumbai each have their own clusters of classes for board exams, JEE, NEET, MHT-CET, CA, CS and government job exams. Students here may be in State Board, CBSE, ICSE, IGCSE or IB schools, often in the same building, so a tuition class that teaches several boards needs separate pages for each. National chains with branches in every suburb sit next to single teacher classes that have run for decades, and a parent compares all of them on the same evening.',
      'The rules on how coaching is advertised have tightened. The Central Consumer Protection Authority\'s Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024 bar false claims about selections, ranks and guaranteed results, and the CCPA has penalised institutes for showing toppers\' names and photographs without saying which course each student actually took. Successful students should give written consent, after their result, before their name or photo is used. We build results pages that show each student with the course and year they studied in, keep the consent on record and avoid lines like "100% selection".',
      'Maharashtra is also moving towards registering coaching centres. In August 2026 the School Education and Sports Department released the draft Maharashtra Private Coaching Centres (Registration and Regulation) Bill, 2026 for public comments. As drafted, it would require every branch to register and would require centres to publish and keep updated on their website the tutors\' qualifications, courses and their duration, fees, facilities, refund policy, grievance redressal mechanism and capacity, with heavy fines for misleading promises about ranks or marks. The bill is still a draft and may change, but a website built around those disclosures now will not need rebuilding later, and parents already ask for exactly that information.',
    ],
    builds: [
      'Course pages for every exam and class you teach, such as JEE, NEET, MHT-CET, class 8 to 12 State Board, CBSE, ICSE, IGCSE and IB tuitions, CA Foundation, CS and government exams, each with the syllabus covered, duration, batch size and timings',
      'A branch page for each centre, from Andheri and Borivali to Thane, Vashi or Dadar, with the address, nearest station, batch timings, faculty at that branch and a map, so each branch can rank for searches in its own area',
      'A fees and refund page that sets out the fee for each course, the instalment plan, what is included in study material and test series, and the refund policy if a student leaves midway, written in plain language parents can follow',
      'Faculty profiles with real qualifications and years of teaching, plus short sample lecture videos, so parents can judge the teaching before they book a demo',
      'A results page that shows each student with the course, batch and year they studied in and a consent record behind every name and photo, in line with the CCPA coaching guidelines',
      'A demo lecture and counselling booking form that asks for the student\'s class, board, target exam and preferred branch, and sends the enquiry to the right branch on WhatsApp',
      'A notice board your team updates in the CMS for new batch dates, test schedules, holiday timings and admission deadlines, without calling a developer',
      'On-page SEO and Google Business Profile setup for each branch, for searches like JEE coaching in Andheri, NEET classes in Thane, IGCSE tuition in Powai or CA Foundation classes in Dadar',
    ],
    faqs: [
      { question: 'Can our website show toppers\' names, photos and ranks?', answer: 'Yes, if it is done the way the 2024 CCPA guidelines for the coaching sector expect. Each student shown should have given written consent after their result, and next to each name the page should say which course they took with you, such as a two year classroom programme, a crash course or only a test series, and the year. The CCPA has fined institutes for showing successful candidates while hiding which course they actually attended. We build the results page so that information sits next to every photo, keep the consent forms on record with your team, and leave out claims like "100% selection" or guaranteed ranks.' },
      { question: 'What does the draft Maharashtra coaching bill mean for our website?', answer: 'Nothing is binding yet, because the Maharashtra Private Coaching Centres (Registration and Regulation) Bill, 2026 was released as a draft for public comments in August 2026 and may change before it becomes law. As drafted, it would require coaching centres to publish and update on their website the tutors\' qualifications, the courses and their duration, fees, facilities, refund policy, grievance redressal mechanism and capacity, and every branch would need its own registration. We plan the website with a page for each of those items now, so you can add a registration number for each branch if and when the law requires it. Your lawyer should check the final wording once the rules are notified.' },
      { question: 'We have several branches across Mumbai. Should each have its own page?', answer: 'Yes. A parent in Kandivali searches for coaching near Kandivali, not for your brand, and Google matches that search to a page about that branch. Each branch gets its own page with the address, nearest station, timings, the courses taught there, faculty and a demo booking form, and its own Google Business Profile with the right category, photos and reviews. Enquiries from each page go to that branch\'s WhatsApp number, so nobody at the head office has to forward them.' },
      { question: 'Can parents pay fees and students get study material through the website?', answer: 'Yes, in the way that suits your classes. Most Mumbai coaching classes take admission after a demo lecture or counselling session, so we build the site to book those first and then send a payment link for the registration amount or the first instalment. If you sell recorded lectures, test series or study material online, we can add a student login where enrolled students download notes and see test schedules. The fee, instalment and refund terms are shown before anyone pays.' },
      { question: 'How do I choose the best coaching website design company in Mumbai?', answer: 'Search for the best or top coaching class website design agency in Mumbai and you will find many, some selling the same education template to every institute. Ask each one whether they understand the CCPA rules on toppers and results, whether every branch will have its own page and Google profile, whether your team can update batches, fees and notices without them and whether they handle SEO so the site brings demo bookings in your own area. We work with Mumbai businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO, and show our work before you decide.' },
    ],
  },
  {
    key: 'delhi--coaching',
    id: 'ci-delhi--coaching',
    city: 'delhi',
    label: 'Coaching institutes and UPSC coaching',
    term: 'Coaching',
    audience: ['coaching institutes', 'UPSC coaching institutes'],
    intro:
      'An aspirant in Patna deciding between three UPSC coaching institutes in Old Rajinder Nagar and Mukherjee Nagar before moving to Delhi, a parent in Dwarka comparing JEE and NEET classes for class 11, a commerce graduate looking at CA and SSC batches in Laxmi Nagar, a working professional who wants a weekend test series: almost every coaching decision in Delhi now starts with a search, a YouTube lecture and a few tabs open on a phone. We design and build websites for coaching institutes and UPSC coaching in Delhi that set out courses, batches, faculty and fees honestly, show results the way the rules now require and turn that search into a demo class or counselling booking.',
    local: [
      'Delhi is the country\'s biggest coaching market for civil services. Old Rajinder Nagar and Karol Bagh on one side and Mukherjee Nagar near GTB Nagar on the other are packed with UPSC, state PCS and optional subject institutes, libraries and PGs, and Mukherjee Nagar is also known for Hindi medium preparation, SSC and judiciary coaching. Laxmi Nagar in East Delhi has its own cluster for CA, SSC and banking exams, while JEE and NEET institutes sit around Kalu Sarai and Ber Sarai near IIT Delhi and in residential areas like Dwarka, Rohini, Janakpuri and Pitampura. A large share of UPSC aspirants come from other states, so they choose an institute online, often months before they arrive, and many study in hybrid or online batches.',
      'That makes the website the institute\'s real front desk. An aspirant in Bihar, Uttar Pradesh or Rajasthan wants to see the course structure, the medium of instruction, the batch start date, the faculty for each paper, the fee and refund terms and whether there is an online option before they commit a year of savings. Since the basement flooding in Old Rajinder Nagar in July 2024, in which three UPSC aspirants died, students and parents also ask where classes are held and whether the building is safe, and the Delhi government has said it will bring in rules to regulate coaching centres. A website that answers all of this plainly is the one that gets the counselling call.',
      'Results claims are the other big change. The Central Consumer Protection Authority\'s Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024 bar false claims about selections, ranks and guaranteed success, and the CCPA has fined several well known UPSC institutes in Delhi for showing toppers\' names and photos without saying which course each one actually took, whether a full foundation course, a test series or a short interview guidance programme. The Ministry of Education\'s 2024 Guidelines for Regulation of Coaching Centres also ask every centre to keep a website with its tutors\' qualifications, courses and their duration, fees, refund policy and the number of students it coaches. We build Delhi coaching websites around those disclosures from the start.',
    ],
    builds: [
      'Course pages for every exam you teach, such as UPSC prelims and mains foundation, optional subjects, test series and interview guidance, state PCS, SSC, banking, judiciary, CA, CLAT, CUET, JEE and NEET, each with the syllabus covered, duration, medium, batch size, timings and start dates',
      'Separate pages for English medium and Hindi medium batches, and for classroom, online and hybrid batches, so an aspirant in another state can see exactly what they would join',
      'A results page that shows each successful student with the course and year they studied with you and a consent record behind every name and photo, in line with the CCPA coaching guidelines',
      'A fees and refund page with the fee for each course, the instalment plan, what the fee includes and a pro rata refund policy if a student leaves midway, written in language a parent can follow',
      'A centre page for each branch, from Old Rajinder Nagar or Mukherjee Nagar to Laxmi Nagar, Kalu Sarai or Dwarka, with the address, nearest metro station, timings, the floor and facilities, and a map',
      'Faculty profiles with real qualifications and years of teaching, plus sample lectures and free resources like current affairs notes or answer writing practice that help both students and your Google ranking',
      'A demo class and counselling booking form that asks for the target exam, attempt year, medium and preferred centre or online batch, and sends the enquiry to the right counsellor on WhatsApp',
      'On-page SEO and Google Business Profile setup for each centre, for searches like UPSC coaching in Old Rajinder Nagar, Hindi medium IAS coaching in Mukherjee Nagar, SSC coaching in Laxmi Nagar or NEET coaching in Dwarka',
    ],
    faqs: [
      { question: 'Can our website show UPSC toppers\' names, photos and ranks?', answer: 'Yes, if it follows the CCPA\'s 2024 guidelines for the coaching sector. Each topper you show should have given written consent after their result, and next to every name the page should say which course they took with you, such as a GS foundation course, an optional subject batch, a test series or a free interview guidance programme, and the year. The CCPA has penalised Delhi UPSC institutes for showing successful candidates while hiding which course they attended. We build the results page so that information sits beside every photo, keep the consent forms on record with your team and leave out claims like "100% selection" or guaranteed ranks.' },
      { question: 'What do the Ministry of Education\'s coaching guidelines mean for our website?', answer: 'The Ministry of Education\'s Guidelines for Regulation of Coaching Centres, 2024 ask every coaching centre to have a website with updated details of its tutors\' qualifications, the courses and their duration, the fees, an easy exit and fee refund policy, and the number of students coaching with the centre and how many went on to succeed. States enforce the guidelines through their own rules, and Delhi has said it will bring in its own regulation, so the final requirements may change. We plan your website with a page for each of these items now, so adding a registration number or a new disclosure later is a small update, not a rebuild. Your lawyer should check the wording once Delhi\'s rules are notified.' },
      { question: 'Most of our students come from other states. How should the website help them decide?', answer: 'By answering what they would otherwise travel to Delhi to ask. We add a page on joining from outside Delhi with the batch calendar, online and hybrid options, how counselling works over a video call, what a typical week looks like and the nearest metro, and we keep it honest about what the institute does and does not arrange, such as hostels or PGs. A demo lecture, a free resource or a short counselling call booked from the website lets an aspirant in Patna or Jaipur judge the teaching before they move. Fees are paid by link only after counselling, with the refund terms shown first.' },
      { question: 'We have centres in Old Rajinder Nagar and Mukherjee Nagar. Should each have its own page?', answer: 'Yes. Aspirants search by area, and Google matches a search for UPSC coaching in Mukherjee Nagar to a page about that centre, not to your home page. Each centre gets its own page with the address, nearest metro station, timings, the courses and medium taught there, the faculty, photos of the actual classrooms and a booking form, plus its own Google Business Profile with the right category and reviews. Enquiries from each page go to that centre\'s WhatsApp number, so a counsellor answers the same day.' },
      { question: 'How do I choose the best coaching website design company in Delhi?', answer: 'Search for the best or top coaching institute website design agency in Delhi and you will find many, some selling the same education template to every institute. Ask each one whether they understand the CCPA rules on toppers and results and the Ministry of Education\'s website disclosures, whether every centre and every medium will have its own page, whether your team can update batches, fees and notices without them, and whether they handle SEO so the site brings counselling bookings rather than just visits. We work with Delhi businesses fully remotely over video calls, screen share reviews and WhatsApp, design and develop every site from a blank page, include on-page SEO and show our work before you decide.' },
    ],
  },
];

export function getCityIndustry(id: string): CityIndustry | undefined {
  return CITY_INDUSTRIES.find((ci) => ci.id === id);
}
