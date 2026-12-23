import { useState } from 'react';
import { ArrowRight, Check, Plus, Minus, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import { PageId } from '../types';
import { getCity, sharedCityFaqs } from '../data/cities';
import { getCityIndustry } from '../data/cityIndustries';
import { listJoin, termInText } from '../data/industryKeywords';
import { getCaseStudyById } from '../data/caseStudies';
import { getPackage } from '../data/packages';
import { getPathFromPage, getWorkDetailPath } from '../utils/pageRoutes';

interface CityIndustryDetailProps {
  pageId: PageId;
  onPageChange: (page: PageId) => void;
  onOpenCaseStudy: (id: string) => void;
}

/** Client work shown on every city page: the strongest measured result, then two projects run fully remotely. */
const PROOF_IDS = ['drmihirshah', 'jaymocivil', 'ladsonconcrete'];

export default function CityIndustryDetail({ pageId, onPageChange, onOpenCaseStudy }: CityIndustryDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const page = getCityIndustry(pageId);
  const city = page ? getCity(`city-${page.city}`) : undefined;
  if (!page || !city) return null;

  const navigateTo = (page: PageId) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launch = getPackage('launch');
  const at = `in ${city.name}`;
  const faqs = [...page.faqs, ...sharedCityFaqs(city)];
  const term = termInText(page.term);
  const audience = listJoin(page.audience);
  const proof = PROOF_IDS.map((id) => getCaseStudyById(id)).filter((cs) => cs !== undefined);

  const services: { page: PageId; title: string; desc: string }[] = [
    { page: 'service-web-design', title: `${page.term} website design and development`, desc: `Website design for ${audience} in ${city.name}, planned, designed and built from scratch by the same person, with hosting included.` },
    { page: 'service-seo', title: `${page.term} SEO in ${city.name}`, desc: `SEO for ${audience}: we work on your Google ranking for the searches buyers in ${city.name} actually type.` },
    { page: 'service-gbp', title: `Google Business Profile for ${page.audience[0]}`, desc: `Your Google Business Profile set up and kept active, so your office and projects show up on Google Maps.` },
    { page: 'service-paid-ads', title: `${page.term} digital marketing in ${city.name}`, desc: `Digital marketing for ${audience}: Google and Meta ads and social media, planned around enquiries rather than likes.` },
  ];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': `${page.term} website design ${at}`,
      'serviceType': 'Website design and development',
      'provider': { '@id': 'https://www.magolabs.in/#localbusiness' },
      'areaServed': { '@type': 'City', 'name': `${city.name}, ${city.state}, India` },
      'description': page.intro,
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
      <SEO path={page.id} schemas={schemas} />

      {/* Hero */}
      <section id="ci-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white font-sans overflow-hidden border-b border-neutral-200/50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Website design', page: 'service-web-design' },
                { label: city.name, path: getPathFromPage(city.id) },
                { label: page.term, path: getPathFromPage(page.id) },
              ]}
            />
          </div>
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <span className="eyebrow inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {city.name}, {city.state}</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              {`${page.term} website design `}<span className="marker">{`${at}.`}</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">{page.intro}</p>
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

      {/* Local section: unique to each page */}
      <section id="ci-local" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="eyebrow">Businesses {at}</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
            {`The ${term} web design agency for ${city.name}.`}
          </h2>
          {page.local.map((text) => (
            <p key={text} className="text-neutral-600 text-base sm:text-lg leading-relaxed">{text}</p>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="ci-services" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="eyebrow">What we do</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              {`${page.term} website, SEO and marketing, from one team.`}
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
      <section id="ci-work" className="py-20 bg-neutral-950 text-white font-sans">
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

      {/* What we build for this industry */}
      <section id="ci-builds" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow">What we build</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
                {`${/^[AEIOU]/i.test(term) ? "An" : "A"} ${term} website built around how ${city.name} buyers decide.`}
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                {`As a ${term} website design and development company working with ${city.name} businesses, we design every site from a blank canvas, never a template, and it is yours to own.`}
              </p>
            </div>
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.builds.map((item) => (
                <li key={item} className="flex items-start gap-3 border-t border-neutral-300 pt-4 text-base font-medium text-neutral-800 leading-snug">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ. Answers stay in the markup (collapsed with CSS) so search engines can read them. */}
      <section id="ci-faq" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-4">
            <span className="eyebrow">Questions</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              {`${page.term} website design ${at}: straight answers.`}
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
                      aria-controls={`ci-faq-panel-${idx}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-neutral-900 text-base sm:text-lg">{faq.question}</span>
                      {isOpen ? <Minus className="h-5 w-5 flex-shrink-0 text-neutral-500" /> : <Plus className="h-5 w-5 flex-shrink-0 text-neutral-500" />}
                    </button>
                  </h3>
                  <div
                    id={`ci-faq-panel-${idx}`}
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

      {/* Back to the city page */}
      <section id="ci-related" className="py-16 bg-neutral-50 font-sans border-t border-neutral-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageLink
            page={city.id}
            onNavigate={() => navigateTo(city.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 hover:text-neutral-900 transition-colors cursor-pointer"
          >
            {`Website design for every kind of business in ${city.name}`} <ArrowRight className="h-3.5 w-3.5" />
          </PageLink>
        </div>
      </section>
    </>
  );
}
