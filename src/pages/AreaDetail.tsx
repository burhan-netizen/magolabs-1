import { useState } from 'react';
import { ArrowRight, Check, Plus, Minus, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import { PageId } from '../types';
import { AREAS, areaIn, getArea, sharedAreaFaqs } from '../data/areas';
import { getIndustry } from '../data/industries';
import { getCaseStudyById } from '../data/caseStudies';
import { getPackage } from '../data/packages';
import { getPathFromPage, getWorkDetailPath } from '../utils/pageRoutes';

interface AreaDetailProps {
  areaId: PageId;
  onPageChange: (page: PageId) => void;
  onOpenCaseStudy: (id: string) => void;
}

/** Client work shown on every area page, strongest measured results first. */
const PROOF_IDS = ['drmihirshah', 'darshangalani', 'prabhakarprocessors'];

export default function AreaDetail({ areaId, onPageChange, onOpenCaseStudy }: AreaDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const area = getArea(areaId);
  if (!area) return null;

  const navigateTo = (page: PageId) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launch = getPackage('launch');
  const at = areaIn(area);
  const faqs = [...area.faqs, ...sharedAreaFaqs(area)];
  const proof = PROOF_IDS.map((id) => getCaseStudyById(id)).filter((cs) => cs !== undefined);
  const industries = area.industries.map((id) => getIndustry(id)).filter((ind) => ind !== undefined);
  const nearby = area.nearby.map((slug) => AREAS.find((a) => a.slug === slug)).filter((a) => a !== undefined);

  const services: { page: PageId; title: string; desc: string }[] = [
    { page: 'service-web-design', title: `Website design ${at}`, desc: 'Custom designed from a blank page around your customers, never a template, and yours to own.' },
    { page: 'service-web-design', title: `Web development ${at}`, desc: 'Hand-coded, fast on any phone, with a CMS your team can use, hosting included and no monthly fees.' },
    { page: 'service-seo', title: `SEO for ${area.name} businesses`, desc: 'Pages built around what nearby customers search, so you show up when they are ready to buy.' },
    { page: 'service-gbp', title: 'Google Business Profile', desc: `Set up and managed so you appear on Google Maps when someone nearby searches "near me".` },
  ];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': `Website design ${at}, Surat`,
      'serviceType': 'Website design and development',
      'provider': { '@id': 'https://www.magolabs.in/#localbusiness' },
      'areaServed': { '@type': 'Place', 'name': `${area.name}, Surat, Gujarat, India` },
      'description': area.intro,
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
      <SEO path={area.id} schemas={schemas} />

      {/* Hero */}
      <section id="area-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white font-sans overflow-hidden border-b border-neutral-200/50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Website design', page: 'service-web-design' },
                { label: area.name, path: getPathFromPage(area.id) },
              ]}
            />
          </div>
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <span className="eyebrow inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {area.name}, Surat</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Website design and development <span className="marker">{at}.</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">{area.intro}</p>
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

      {/* Local section: unique to each area */}
      <section id="area-local" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="eyebrow">Businesses {at}</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
            The web design agency for {area.name} businesses.
          </h2>
          {area.local.map((text) => (
            <p key={text} className="text-neutral-600 text-base sm:text-lg leading-relaxed">{text}</p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {area.businesses.map((b) => (
              <li key={b} className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs sm:text-sm text-neutral-700">{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="area-services" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-4">
            <span className="eyebrow">What we do</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Web designer, developer and SEO, in one team.
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              One founder-led studio handles your website from the first sketch to the first enquiry. We meet you at your office {at}, then keep you updated on call and WhatsApp.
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
      <section id="area-work" className="py-20 bg-neutral-950 text-white font-sans">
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

      {/* Industries */}
      {industries.length > 0 && (
        <section id="area-industries" className="py-20 bg-neutral-50 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-4">
              <span className="eyebrow">Industries</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
                Websites for {area.name}’s key businesses.
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {industries.map((ind) => (
                <li key={ind.id}>
                  <PageLink
                    page={ind.id}
                    onNavigate={() => navigateTo(ind.id)}
                    className="flex items-center justify-between gap-4 border-t border-neutral-300 pt-4 text-base font-semibold text-neutral-900 hover:text-brand-deep transition-colors cursor-pointer"
                  >
                    Websites for {ind.label.toLowerCase()}
                    <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  </PageLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ. Answers stay in the markup (collapsed with CSS) so search engines can read them. */}
      <section id="area-faq" className="py-20 bg-white font-sans">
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
                      aria-controls={`area-faq-panel-${idx}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-neutral-900 text-base sm:text-lg">{faq.question}</span>
                      {isOpen ? <Minus className="h-5 w-5 flex-shrink-0 text-neutral-500" /> : <Plus className="h-5 w-5 flex-shrink-0 text-neutral-500" />}
                    </button>
                  </h3>
                  <div
                    id={`area-faq-panel-${idx}`}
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

      {/* Nearby areas */}
      <section id="area-nearby" className="py-16 bg-neutral-50 font-sans border-t border-neutral-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <span className="text-sm font-semibold text-neutral-900">Also serving nearby:</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nearby.map((n) => (
              <li key={n.id}>
                <PageLink
                  page={n.id}
                  onNavigate={() => navigateTo(n.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-700 hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  Website design {areaIn(n)} <ArrowRight className="h-3.5 w-3.5" />
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
