import { useState } from 'react';
import { ArrowRight, Check, Plus, Minus, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import { PageId } from '../types';
import { CITIES, getCity, sharedCityFaqs } from '../data/cities';
import { CITY_INDUSTRIES } from '../data/cityIndustries';
import { getCaseStudyById } from '../data/caseStudies';
import { getPackage } from '../data/packages';
import { getPathFromPage, getWorkDetailPath } from '../utils/pageRoutes';

interface CityDetailProps {
  cityId: PageId;
  onPageChange: (page: PageId) => void;
  onOpenCaseStudy: (id: string) => void;
}

/** Client work shown on every city page: the strongest measured result, then two projects run fully remotely. */
const PROOF_IDS = ['drmihirshah', 'jaymocivil', 'ladsonconcrete'];

export default function CityDetail({ cityId, onPageChange, onOpenCaseStudy }: CityDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const city = getCity(cityId);
  if (!city) return null;

  const navigateTo = (page: PageId) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launch = getPackage('launch');
  const at = `in ${city.name}`;
  const faqs = [...city.faqs, ...sharedCityFaqs(city)];
  const proof = PROOF_IDS.map((id) => getCaseStudyById(id)).filter((cs) => cs !== undefined);
  const industryPages = CITY_INDUSTRIES.filter((ci) => ci.city === city.slug);
  const related = city.related.map((slug) => CITIES.find((c) => c.slug === slug)).filter((c) => c !== undefined);

  const services: { page: PageId; title: string; desc: string }[] = [
    { page: 'service-web-design', title: `Website design ${at}`, desc: 'Custom designed from a blank page around your customers, never a template, and yours to own.' },
    { page: 'service-web-design', title: `Web development ${at}`, desc: 'Hand-coded, fast on any phone, with a CMS your team can use, hosting included and no monthly fees.' },
    { page: 'service-seo', title: `SEO for ${city.name} businesses`, desc: `Pages built around what customers in ${city.name} search, so you show up when they are ready to buy.` },
    { page: 'service-gbp', title: 'Google Business Profile', desc: `Set up and managed so your ${city.name} location appears on Google Maps when customers search nearby.` },
  ];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': `Website design ${at}`,
      'serviceType': 'Website design and development',
      'provider': { '@id': 'https://www.magolabs.in/#localbusiness' },
      'areaServed': { '@type': 'City', 'name': `${city.name}, ${city.state}, India` },
      'description': city.intro,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqs.map((faq) => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer },
      })),
    },
  ];

  return (
    <>
      <SEO path={city.id} schemas={schemas} />

      {/* Hero */}
      <section id="city-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white font-sans overflow-hidden border-b border-neutral-200/50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Website design', page: 'service-web-design' },
                { label: city.name, path: getPathFromPage(city.id) },
              ]}
            />
          </div>
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <span className="eyebrow inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {city.name}, {city.state}</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Website design company <span className="marker">{at}.</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">{city.intro}</p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <PageLink
                page="contact"
                onNavigate={() => navigateTo('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-semibold text-ink hover:bg-brand-deep transition-colors cursor-pointer"
              >
                Get a free website audit
                <ArrowRight className="h-4 w-4" />
              </PageLink>
              <PageLink
                page="pricing"
                onNavigate={() => navigateTo('pricing')}
                className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-7 py-4 text-base font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Websites from {launch.inrLabel}
              </PageLink>
            </div>
          </div>
        </div>
      </section>

      {/* Local section: unique to each city */}
      <section id="city-local" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="eyebrow">Businesses {at}</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
            The web design agency for {city.name} businesses.
          </h2>
          {city.local.map((text) => (
            <p key={text} className="text-neutral-600 text-base sm:text-lg leading-relaxed">{text}</p>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="city-services" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="eyebrow">What we do</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Web designer, developer and SEO, in one team.
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              One founder-led studio handles your website from the first sketch to the first enquiry, fully remotely: video calls, screen-share reviews and WhatsApp, so you never wait on us.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <li key={s.title}>
                <PageLink
                  page={s.page}
                  onNavigate={() => navigateTo(s.page)}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-neutral-200 p-6 hover:border-neutral-400 transition-colors cursor-pointer"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-ink">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-lg font-semibold text-neutral-900 leading-snug">{s.title}</span>
                  <span className="text-sm text-neutral-600 leading-relaxed">{s.desc}</span>
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof */}
      <section id="city-work" className="py-20 bg-neutral-950 text-white font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="eyebrow eyebrow-on-dark">Results</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">What our websites have done for clients.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {proof.map((cs) => (
              <PageLink
                key={cs.id}
                href={getWorkDetailPath(cs.id)}
                onNavigate={() => onOpenCaseStudy(cs.id)}
                className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 cursor-pointer hover:border-white/30 transition-colors"
              >
                {cs.results?.[0] && (
                  <span className="text-3xl font-bold tracking-tight text-brand">{cs.results[0].value} <span className="text-base font-medium text-neutral-300">{cs.results[0].label.toLowerCase()}</span></span>
                )}
                <span className="text-lg font-semibold">{cs.clientName}</span>
                <span className="text-sm text-neutral-300 leading-relaxed">{cs.outcome}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read the case study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </PageLink>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors: the industries this city is known for */}
      <section id="city-sectors" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="eyebrow">Industries</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Websites for {city.name}’s key industries.
            </h2>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {city.sectors.map((sector) => (
              <li key={sector.name} className="border-t border-neutral-300 pt-5 space-y-2">
                <h3 className="text-lg font-semibold text-neutral-900 leading-snug">{sector.name}</h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">{sector.text}</p>
              </li>
            ))}
          </ul>
          {industryPages.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-3">
              {industryPages.map((ci) => (
                <li key={ci.id}>
                  <PageLink
                    page={ci.id}
                    onNavigate={() => navigateTo(ci.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:border-neutral-500 transition-colors cursor-pointer"
                  >
                    {`${ci.term} website design in ${city.name}`} <ArrowRight className="h-3.5 w-3.5" />
                  </PageLink>
                </li>
              ))}
            </ul>
          )}
          <PageLink
            page="industries"
            onNavigate={() => navigateTo('industries')}
            className="mt-12 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:text-brand-deep transition-colors cursor-pointer"
          >
            See every industry we build for <ArrowRight className="h-3.5 w-3.5" />
          </PageLink>
        </div>
      </section>

      {/* FAQ. Answers stay in the markup (collapsed with CSS) so search engines can read them. */}
      <section id="city-faq" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-4">
            <span className="eyebrow">Questions</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Website design {at}: straight answers.
            </h2>
          </div>
          <div>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="border-b border-neutral-200">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`city-faq-panel-${idx}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-neutral-900 text-base sm:text-lg">{faq.question}</span>
                      {isOpen ? <Minus className="h-5 w-5 flex-shrink-0 text-neutral-500" /> : <Plus className="h-5 w-5 flex-shrink-0 text-neutral-500" />}
                    </button>
                  </h3>
                  <div
                    id={`city-faq-panel-${idx}`}
                    className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-sm sm:text-base text-neutral-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other cities */}
      <section id="city-related" className="py-16 bg-neutral-50 font-sans border-t border-neutral-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <span className="text-sm font-semibold text-neutral-900">We also work with businesses in:</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {related.map((c) => (
              <li key={c.id}>
                <PageLink
                  page={c.id}
                  onNavigate={() => navigateTo(c.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  Website design in {c.name} <ArrowRight className="h-3.5 w-3.5" />
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
