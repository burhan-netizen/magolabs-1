import { Map, Link2, FileCode, CheckCircle2, ArrowRight, Home, User, Settings, FolderKanban, MessageSquare, BookOpen, Mail } from 'lucide-react';
import { m } from 'motion/react';
import { PageId } from '../types';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import { AREAS, areaIn } from '../data/areas';
import { CITIES } from '../data/cities';
import { CITY_INDUSTRIES } from '../data/cityIndustries';

interface SitemapProps {
  onPageChange: (page: PageId) => void;
}

export default function Sitemap({ onPageChange }: SitemapProps) {
  const categories = [
    {
      title: 'Core Navigation',
      description: 'The main pages of the site.',
      icon: Home,
      links: [
        { name: 'Home', id: 'home' as PageId, description: 'What we do and the results we get' },
        { name: 'About', id: 'about' as PageId, description: 'Burhan Kapasi, the founder, and how we work' },
        { name: 'Pricing', id: 'pricing' as PageId, description: 'Four website packages with clear starting prices' },
        { name: 'For Agencies', id: 'agencies' as PageId, description: 'White label website design and development for agencies' },
        { name: 'Contact and free audit', id: 'contact' as PageId, description: 'Ask for a free website audit, or get in touch' },
      ]
    },
    {
      title: 'Services',
      description: 'Websites, Google, words and marketing.',
      icon: Settings,
      links: [
        { name: 'All services', id: 'services' as PageId, description: 'Everything we offer, in one place' },
        { name: 'Website design and development', id: 'service-web-design' as PageId, description: 'Custom websites, designed and coded from a blank page' },
        { name: 'SEO', id: 'service-seo' as PageId, description: 'Get found on Google by people searching for what you sell' },
        { name: 'Google Business Profile', id: 'service-gbp' as PageId, description: 'Show up on Google Maps when someone nearby needs you' },
        { name: 'Industries we build for', id: 'industries' as PageId, description: 'Every industry page in one place' },
        { name: 'Websites for Dentists', id: 'industry-dentists' as PageId, description: 'Dentist website design and SEO in Surat' },
        { name: 'Websites for Doctors and Clinics', id: 'industry-doctors' as PageId, description: 'Doctor and clinic websites in Surat' },
        { name: 'Websites for CA Firms', id: 'industry-ca-firms' as PageId, description: 'Trust-focused websites for chartered accountants' },
        { name: 'Websites for Manufacturers', id: 'industry-manufacturers' as PageId, description: 'Catalogues, enquiry forms and admin panels for B2B suppliers' },
        { name: 'Websites for Textile Businesses', id: 'industry-textile' as PageId, description: 'Product ranges, capacity and admin panels for mills, processors and traders' },
        { name: 'Websites for Builders and Real Estate', id: 'industry-real-estate' as PageId, description: 'Project pages, RERA details and site visit booking' },
        { name: 'Websites for Hospitals', id: 'industry-hospitals' as PageId, description: 'Department pages, doctor timings and emergency details' },
        { name: 'Websites for Diamond and Jewellery Businesses', id: 'industry-diamond-jewellery' as PageId, description: 'Collection pages, certifications and discreet enquiries' },
        { name: 'Websites for Interior Designers', id: 'industry-interior-designers' as PageId, description: 'Portfolio websites for interior designers and architects' },
        { name: 'Websites for Solar Companies', id: 'industry-solar' as PageId, description: 'Project pages, subsidy steps and quote requests' },
        { name: 'Websites for Loan Advisors', id: 'industry-loan-advisors' as PageId, description: 'Borrower and partner paths, EMI and eligibility calculators' },
        { name: 'Websites for Timber Traders', id: 'industry-timber-traders' as PageId, description: 'Catalogues by species, size and grade for bulk buyers' },
        { name: 'E-commerce Websites', id: 'industry-ecommerce' as PageId, description: 'Custom online stores with cart, checkout and payments' },
        { name: 'Websites for Skin and Hair Clinics', id: 'industry-skin-clinics' as PageId, description: 'Treatment pages, doctor profiles and consultation booking' },
        { name: 'Websites for Coaching Institutes', id: 'industry-coaching' as PageId, description: 'Course pages, fees, honest results and demo class booking' },
        { name: 'Websites for Restaurants and Cafes', id: 'industry-restaurants' as PageId, description: 'Menus, table booking, party enquiries and direct orders' },
        { name: 'Websites for Salons and Spas', id: 'industry-salons' as PageId, description: 'Service lists, galleries and appointment booking' },
        { name: 'Websites for Physiotherapists', id: 'industry-physiotherapists' as PageId, description: 'Condition pages, home visits and session booking' },
        { name: 'Websites for Gyms and Fitness Studios', id: 'industry-gyms' as PageId, description: 'Membership plans, batch timings and trial booking' },
        { name: 'Websites for IVF and Fertility Centres', id: 'industry-ivf-centres' as PageId, description: 'Treatment pages, private enquiries and ART Act compliant content' },
        { name: 'Websites for Lawyers and Law Firms', id: 'industry-lawyers' as PageId, description: 'Informational sites within Bar Council of India Rule 36' },
        { name: 'Websites for Tax and GST Consultants', id: 'industry-tax-consultants' as PageId, description: 'Service pages, document checklists and secure uploads' },
        { name: 'Websites for Insurance and Financial Advisors', id: 'industry-financial-advisors' as PageId, description: 'Service pages, registration details and IRDAI, SEBI and AMFI compliant wording' },
        { name: 'Websites for Immigration and Study Abroad Consultants', id: 'industry-immigration-consultants' as PageId, description: 'Country pages, honest registrations and no visa guarantees' },
        { name: 'Websites for Hotels and Banquet Halls', id: 'industry-hotels' as PageId, description: 'Room and venue pages, direct booking and full prices with taxes' },
        { name: 'Websites for Furniture and Home Decor Stores', id: 'industry-furniture-stores' as PageId, description: 'Catalogues with sizes, materials and prices, plus showroom visits' },
        { name: 'Websites for Car Dealers', id: 'industry-car-dealers' as PageId, description: 'Stock pages with honest prices, test drives and exchange enquiries' },
        { name: 'Websites for Schools', id: 'industry-schools' as PageId, description: 'Admissions, approved fees, board disclosures and parent notices' },
        { name: 'Websites for Pathology Labs and Diagnostic Centres', id: 'industry-diagnostic-labs' as PageId, description: 'Test prices, home collection booking, reports and NABL details' },
        { name: 'Websites for Psychologists and Counsellors', id: 'industry-psychologists' as PageId, description: 'Who you help, RCI details, private session booking and online therapy' },
        { name: 'Websites for Dietitians and Nutritionists', id: 'industry-dietitians' as PageId, description: 'Specialty pages, honest credentials, online consultation booking and FSSAI shop pages' },
        { name: 'Websites for Pharmacies and Medical Stores', id: 'industry-pharmacies' as PageId, description: 'Store timings, prescription upload, refill orders and licence details within drug advertising rules' },
        { name: 'Websites for Vet Clinics and Pet Clinics', id: 'industry-vet-clinics' as PageId, description: 'Vet profiles, timings, emergency details, appointment requests, grooming and boarding' },
        { name: 'Websites for Preschools and Play Schools', id: 'industry-preschools' as PageId, description: 'Class and age pages, admission steps, real photos, daycare timings and visit booking' },
        { name: 'Websites for Colleges and Institutes', id: 'industry-colleges' as PageId, description: 'Course pages, fee and disclosure pages, admission guidance, faculty profiles and enquiry forms' },
        { name: 'Websites for Dance Academies and Music Classes', id: 'industry-dance-music-academies' as PageId, description: 'Style and instrument pages, batch timings, trial class booking, teacher profiles and performance videos' },
        { name: 'Websites for Photographers and Wedding Photographers', id: 'industry-photographers' as PageId, description: 'Portfolio galleries by shoot type, packages, date availability enquiries, private client galleries and local SEO' },
        { name: 'Websites for Event Planners and Wedding Planners', id: 'industry-event-planners' as PageId, description: 'Event type pages, full event stories, corporate event sections, venue pages and enquiry forms with date and guest count' },
        { name: 'Websites for Travel Agencies and Tour Operators', id: 'industry-travel-agents' as PageId, description: 'Destination and package pages with clear inclusions and prices, fixed departure bookings, visa pages and trip enquiry forms' },
        { name: 'Websites for Caterers and Catering Services', id: 'industry-caterers' as PageId, description: 'Menu pages for weddings, Jain and corporate events, per plate pricing, tasting bookings, FSSAI details and event enquiry forms' },
        { name: 'Websites for Bakeries and Cake Shops', id: 'industry-bakeries' as PageId, description: 'Cake catalogues with eggless and with egg marked, custom cake order forms, delivery areas, FSSAI details and local SEO' },
        { name: 'Websites for Clothing Stores and Boutiques', id: 'industry-clothing-stores' as PageId, description: 'Collection pages with prices and sizes, size guides, bridal trial and video call bookings, online stores and outlet pages' },
        { name: 'Websites for Optical Shops and Opticians', id: 'industry-optical-shops' as PageId, description: 'Frame and lens pages with honest prices, eye test bookings, contact lens pages, online stores and outlet pages' },
        { name: 'Websites for Electronics Shops and Mobile Shops', id: 'industry-electronics-shops' as PageId, description: 'Product catalogues with real prices, used phone sections, EMI and exchange pages, repair bookings and outlet pages' },
        { name: 'Websites for Sanitaryware Dealers and Tiles Showrooms', id: 'industry-sanitaryware-tiles-dealers' as PageId, description: 'Tile and bath fitting catalogues, box calculators, brand pages, showroom visit bookings and project enquiry forms' },
        { name: 'Websites for Food Products Companies and Namkeen Manufacturers', id: 'industry-food-products' as PageId, description: 'Product catalogues with label details, distributor pages, bulk and horeca enquiries, online stores and outlet pages' },
        { name: 'Websites for Wholesalers and Distributors', id: 'industry-wholesalers' as PageId, description: 'Brand catalogues, trade logins and order forms, pages for companies appointing distributors, coverage and delivery pages' },
        { name: 'Websites for Consultants', id: 'industry-consultants' as PageId, description: 'Service pages, credentials and consultation booking' },
        { name: 'Sales Pages for Digital Products', id: 'industry-digital-products' as PageId, description: 'Sales pages for coaches, courses and digital products' },
        { name: 'Copywriting', id: 'service-copywriting' as PageId, description: 'Words that make visitors trust you and get in touch' },
        { name: 'Social Media Management', id: 'service-social-media' as PageId, description: 'Instagram, Facebook and LinkedIn planned, designed and posted for you' },
        { name: 'Lead Generation', id: 'service-lead-generation' as PageId, description: 'Researched prospects, verified contacts and personalised outreach' },
        { name: 'Paid Ads (Meta and Google)', id: 'service-paid-ads' as PageId, description: 'Facebook, Instagram and Google ads managed around enquiries' },
      ]
    },
    {
      title: 'Areas we serve',
      description: 'Website design across Surat.',
      icon: Map,
      links: AREAS.map((area) => ({ name: `Website design ${areaIn(area)}`, id: area.id as PageId, description: `Websites, SEO and Google Business Profiles for ${area.name} businesses` })),
    },
    {
      title: 'Cities we serve',
      description: 'Website design across India, fully remote.',
      icon: Map,
      links: [
        ...CITIES.map((city) => ({ name: `Website design in ${city.name}`, id: city.id as PageId, description: `Websites, SEO and Google Business Profiles for ${city.name} businesses` })),
        ...CITY_INDUSTRIES.map((ci) => ({ name: `${ci.term} website design in ${CITIES.find((c) => c.slug === ci.city)?.name ?? ''}`, id: ci.id as PageId, description: `Websites, SEO and Google Business Profiles for ${ci.label.toLowerCase()}` })),
      ],
    },
    {
      title: 'Work and guides',
      description: 'Client work, results and plain-English guides.',
      icon: FolderKanban,
      links: [
        { name: 'Our work', id: 'work' as PageId, description: 'Real client websites Mago Labs has designed and built, with testimonials, from timber trading to chartered accountancy' },
        { name: 'Insights & Resources', id: 'insights' as PageId, description: 'Guides on websites, Google and getting more enquiries' },
      ]
    },
    {
      title: 'Legal',
      description: 'Privacy, terms and the sitemap file.',
      icon: FileCode,
      links: [
        { name: 'Privacy Policy', id: 'privacy' as PageId, description: 'How we collect, use, and protect your information' },
        { name: 'Terms of Service', id: 'terms' as PageId, description: 'The terms that govern using this site and working with us' },
        { name: 'XML sitemap', external: true, path: '/sitemap.xml', description: 'The sitemap file for search engines' },
      ]
    }
  ];

  const sitemapSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://www.magolabs.in/sitemap/#webpage',
      'url': 'https://www.magolabs.in/sitemap',
      'name': 'Website Sitemap and Architecture | Mago Labs',
      'description': 'Every page on the Mago Labs website, in one list.'
    }
  ];

  return (
    <>
      <SEO path="sitemap" schemas={sitemapSchemas} />

      {/* Hero Header */}
      <section id="sitemap-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-24 bg-white dark:bg-[#1A1A1A] font-sans overflow-hidden border-b border-neutral-200/50 dark:border-neutral-800/30 transition-colors duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 eyebrow dark:text-brand">
              <Map className="h-4.5 w-4.5" />
              Sitemap
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-tight">
              Every page, in one place.
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
              Find any page on the Mago Labs website.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="sitemap-content" className="py-20 bg-white dark:bg-[#1A1A1A] font-sans transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {categories.map((category, catIdx) => {
              const CategoryIcon = category.icon;
              return (
                <div 
                  key={catIdx}
                  className="p-8 rounded-2xl border border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-50/25 dark:bg-neutral-900/10 space-y-6"
                >
                  <div className="flex items-center gap-3.5 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                    <div className="h-10 w-10 rounded-xl bg-brand-soft dark:bg-brand/10 text-neutral-900 dark:text-brand flex items-center justify-center">
                      <CategoryIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {category.links.map((link, linkIdx) => {
                      if ('external' in link) {
                        return (
                          <a
                            key={linkIdx}
                            href={link.path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-4 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40 bg-white dark:bg-neutral-900/40 hover:border-brand dark:hover:border-brand/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/80 transition-all text-left"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-600 dark:group-hover:text-brand transition-colors flex items-center gap-1.5">
                                {link.name}
                                <Link2 className="h-3.5 w-3.5 opacity-60" />
                              </span>
                              <span className="text-[10px] uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 px-2 py-0.5 rounded font-bold">
                                XML FILE
                              </span>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                              {link.description}
                            </p>
                          </a>
                        );
                      }

                      return (
                        <PageLink page={link.id as PageId}
                          key={linkIdx}
                          onNavigate={() => onPageChange(link.id as PageId)}
                          className="group w-full block p-4 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40 bg-white dark:bg-neutral-900/40 hover:border-brand dark:hover:border-brand/30 hover:bg-neutral-50 dark:hover:bg-neutral-900/80 transition-all text-left cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-600 dark:group-hover:text-brand transition-colors">
                              {link.name}
                            </span>
                            <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-brand transform group-hover:translate-x-1 transition-all" />
                          </div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                            {link.description}
                          </p>
                        </PageLink>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}
