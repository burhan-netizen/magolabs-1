import { ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import Breadcrumbs from '../components/Breadcrumbs';
import { INDUSTRIES } from '../data/industries';
import { getPathFromPage } from '../utils/pageRoutes';

interface IndustriesProps {
  onPageChange: (page: PageId) => void;
}

/** Hub page: every industry we build websites for, each linking to its own page. */
export default function Industries({ onPageChange }: IndustriesProps) {
  const navigateTo = (page: PageId) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': 'Industries Mago Labs builds websites for',
      'itemListElement': INDUSTRIES.map((industry, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': industry.eyebrow,
        'url': `https://www.magolabs.in${getPathFromPage(industry.id)}`,
      })),
    },
  ];

  return (
    <>
      <SEO path="industries" schemas={schemas} />

      <section id="industries-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white font-sans overflow-hidden border-b border-neutral-200/50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Industries', path: getPathFromPage('industries') },
              ]}
            />
          </div>
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="eyebrow">Industries we build for</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Websites built around how <span className="marker">your customers decide.</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
              A patient choosing a clinic, a buyer vetting a mill and a parent comparing coaching classes all look for different things. We plan every website around the questions your customers ask before they call, for businesses in Surat and across India.
            </p>
          </div>
        </div>
      </section>

      <section id="industries-list" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry) => (
              <li key={industry.id}>
                <PageLink
                  page={industry.id}
                  onNavigate={() => navigateTo(industry.id)}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400 cursor-pointer"
                >
                  <span className="space-y-3">
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500">{industry.label}</span>
                    <span className="block text-lg font-bold leading-snug text-neutral-900">
                      {industry.headline} {industry.headlineMark}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-neutral-900 group-hover:text-brand-deep transition-colors">
                    {industry.eyebrow}
                    <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  </span>
                </PageLink>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center text-neutral-600">
            Not on the list?{' '}
            <PageLink page="contact" onNavigate={() => navigateTo('contact')} className="font-semibold text-neutral-900 underline underline-offset-4 hover:text-brand-deep cursor-pointer">
              Tell us what you do
            </PageLink>{' '}
            and we will show you what your customers look for.
          </p>
        </div>
      </section>
    </>
  );
}
