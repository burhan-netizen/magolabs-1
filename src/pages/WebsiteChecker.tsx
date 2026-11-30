import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, X, Loader2, Mail, Plus, Minus } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import PageLink from '../components/PageLink';
import { PageId } from '../types';
import { getPathFromPage } from '../utils/pageRoutes';
import { WHATSAPP_URL } from '../utils/contactLinks';

interface WebsiteCheckerProps {
  onPageChange: (page: PageId) => void;
}

interface CheckRow {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

interface Result {
  url: string;
  score: number;
  checks: CheckRow[];
}

const fieldClass =
  'w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-neutral-900 transition-colors';
const labelClass = 'block text-sm font-semibold text-neutral-900 mb-1.5';

/** What the checker looks at, shown on the page for visitors and search engines. */
const CHECKS_EXPLAINED = [
  ['Secure connection (HTTPS)', 'Without it, browsers show "Not secure" next to your address.'],
  ['Server response speed', 'How quickly your server sends the page. Slow sites lose visitors before they load.'],
  ['Built for phones', 'Whether the page tells phones to fit it to the screen.'],
  ['Page title and description', 'What Google shows in search results, and whether it is the right length.'],
  ['One clear main heading', 'Search engines and visitors both look for one H1 that says what you do.'],
  ['Tap-to-call and WhatsApp', 'Whether a visitor on a phone can reach you in one tap.'],
  ['Enquiry form', 'Whether there is a way to send you a message from the page.'],
  ['Business details for Google', 'Structured data that tells Google and AI tools your business type, location and contact.'],
  ['Preview image for sharing', 'What appears when someone shares your link on WhatsApp or social media.'],
  ['Image descriptions, page weight and indexing', 'Alt text, heavy code, and whether Google is allowed to show the page at all.'],
];

const FAQS = [
  {
    question: 'Is the website checker really free?',
    answer: 'Yes. You see your score and which checks pass or fail straight away, with no sign-up. If you want the detailed fixes for each problem, we email you the full report for free.',
  },
  {
    question: 'What does my website score mean?',
    answer: 'The score is out of 100 and weighs each check by how much it affects enquiries. 80 and above is good. Between 50 and 80, a few fixes will make a real difference. Below 50, your website is likely losing visitors and enquiries.',
  },
  {
    question: 'Does this replace a full website audit?',
    answer: 'No. The checker looks at your homepage code and how fast your server responds. A full audit also tests real phone speed, every page, your Google Business Profile and how well your words convince visitors. We do that for free too: ask for a free website audit.',
  },
  {
    question: 'Can I check a competitor’s website?',
    answer: 'Yes. Any public website can be checked. It is a quick way to see where you stand against other businesses in your area.',
  },
];

function scoreTone(score: number) {
  if (score >= 80) return { label: 'Good', ring: '#16a34a', text: 'text-green-700' };
  if (score >= 50) return { label: 'Needs work', ring: '#d97706', text: 'text-amber-700' };
  return { label: 'Losing enquiries', ring: '#dc2626', text: 'text-red-700' };
}

export default function WebsiteChecker({ onPageChange }: WebsiteCheckerProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [lead, setLead] = useState({ name: '', phone: '', email: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<'' | 'sent' | 'queued'>('');
  const [leadError, setLeadError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const runCheck = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    setSent('');
    try {
      const res = await fetch('/api/site-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const sendReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!result) return;
    setSending(true);
    setLeadError('');
    try {
      const res = await fetch('/api/site-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, url: result.url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setSent(data.reportSent ? 'sent' : 'queued');
    } catch (err) {
      setLeadError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSending(false);
    }
  };

  const failed = result ? result.checks.filter((c) => !c.passed).length : 0;
  const tone = result ? scoreTone(result.score) : null;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': 'Free Website Checker by Mago Labs',
      'url': 'https://www.magolabs.in/tools/website-checker',
      'applicationCategory': 'BusinessApplication',
      'operatingSystem': 'Any',
      'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR' },
      'provider': { '@id': 'https://www.magolabs.in/#localbusiness' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': FAQS.map((f) => ({ '@type': 'Question', 'name': f.question, 'acceptedAnswer': { '@type': 'Answer', 'text': f.answer } })),
    },
  ];

  return (
    <>
      <SEO path="tool-website-checker" schemas={schemas} />

      <section id="checker-hero" className="page-hero relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white font-sans border-b border-neutral-200/50">
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Website checker', path: getPathFromPage('tool-website-checker') },
              ]}
            />
          </div>
          <div className="text-center space-y-5">
            <span className="eyebrow">Free tool</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Free website checker: <span className="marker">score your site in seconds.</span>
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
              Enter your website address. We check 14 things that decide whether visitors trust you, find you on Google and get in touch, and give you a score out of 100.
            </p>
          </div>

          <form onSubmit={runCheck} className="mt-8 flex flex-col sm:flex-row gap-3">
            <label htmlFor="checker-url" className="sr-only">Website address</label>
            <input
              id="checker-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="yourbusiness.com"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={fieldClass}
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-ink hover:bg-brand-deep transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Checking</> : <>Check my website <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        </div>
      </section>

      {result && tone && (
        <section id="checker-result" className="py-16 bg-neutral-50 font-sans" aria-live="polite">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6">
              <div
                className="flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(${tone.ring} ${result.score * 3.6}deg, #e5e5e5 0deg)` }}
              >
                <div className="flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold text-neutral-900">{result.score}</span>
                  <span className="text-xs text-neutral-500">out of 100</span>
                </div>
              </div>
              <div className="text-center sm:text-left space-y-1">
                <p className={`text-sm font-bold uppercase tracking-wider ${tone.text}`}>{tone.label}</p>
                <p className="text-lg font-semibold text-neutral-900 break-all">{result.url}</p>
                <p className="text-sm text-neutral-600">
                  {failed === 0 ? 'Every check passed.' : `${failed} of ${result.checks.length} checks need attention.`}
                </p>
              </div>
            </div>

            <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
              {[...result.checks].sort((a, b) => Number(a.passed) - Number(b.passed)).map((c) => (
                <li key={c.id} className="flex items-start gap-3 p-4">
                  <span className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${c.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {c.passed ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <X className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span>
                    <span className="block text-base font-semibold text-neutral-900">{c.label}</span>
                    <span className="block text-sm text-neutral-600 leading-relaxed">{c.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-neutral-900 bg-white p-6 space-y-5">
              {sent ? (
                <div className="space-y-2" role="status">
                  <p className="text-lg font-semibold text-neutral-900 inline-flex items-center gap-2"><Mail className="h-5 w-5" /> {sent === 'sent' ? 'Your report is on its way.' : 'Got it.'}</p>
                  <p className="text-sm text-neutral-600">
                    {sent === 'sent'
                      ? 'Check your inbox (and spam folder) for the full report with fixes. Burhan may also reach out with a tip or two.'
                      : 'Burhan will send your full report personally, usually within a few hours.'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-neutral-900">Get the full report with fixes, free</h2>
                    <p className="text-sm text-neutral-600">We email you how to fix each problem, most important first.</p>
                  </div>
                  <form onSubmit={sendReport} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="lead-name" className={labelClass}>Your name</label>
                      <input id="lead-name" required autoComplete="name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="lead-phone" className={labelClass}>Phone or WhatsApp</label>
                      <input id="lead-phone" type="tel" inputMode="tel" required autoComplete="tel" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="lead-email" className={labelClass}>Email</label>
                      <input id="lead-email" type="email" required autoComplete="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className={fieldClass} />
                    </div>
                    <div className="sm:col-span-3 flex flex-col sm:flex-row sm:items-center gap-3">
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-ink hover:bg-brand-deep transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Email me the full report <ArrowRight className="h-4 w-4" /></>}
                      </button>
                      <a href={WHATSAPP_URL} className="text-sm font-semibold text-neutral-700 underline underline-offset-4">or ask Burhan on WhatsApp</a>
                    </div>
                    {leadError && <p role="alert" className="sm:col-span-3 text-sm text-red-700">{leadError}</p>}
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      <section id="checker-explained" className="py-20 bg-white font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <span className="eyebrow">What we check</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">14 checks that decide whether a website brings enquiries.</h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              Most business websites in India look fine on a laptop and quietly lose visitors on phones. This checker looks at the basics we fix first on every website we build.
            </p>
          </div>
          <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
            {CHECKS_EXPLAINED.map(([term, desc]) => (
              <div key={term} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6 py-4">
                <dt className="text-sm font-semibold text-neutral-900">{term}</dt>
                <dd className="sm:col-span-2 text-sm sm:text-base text-neutral-600 leading-relaxed">{desc}</dd>
              </div>
            ))}
          </dl>
          <p className="text-neutral-600 text-base leading-relaxed">
            Want a person to look at it? Ask for a{' '}
            <PageLink page="contact" onNavigate={() => onPageChange('contact')} className="font-semibold text-neutral-900 underline decoration-brand decoration-2 underline-offset-4 cursor-pointer">free website audit</PageLink>
            , or see our{' '}
            <PageLink page="service-web-design" onNavigate={() => onPageChange('service-web-design')} className="font-semibold text-neutral-900 underline decoration-brand decoration-2 underline-offset-4 cursor-pointer">website design</PageLink>{' '}
            and{' '}
            <PageLink page="service-seo" onNavigate={() => onPageChange('service-seo')} className="font-semibold text-neutral-900 underline decoration-brand decoration-2 underline-offset-4 cursor-pointer">SEO</PageLink>{' '}
            services.
          </p>
        </div>
      </section>

      <section id="checker-faq" className="py-20 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">Questions</h2>
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="border-b border-neutral-200">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`checker-faq-${idx}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-neutral-900 text-base sm:text-lg">{faq.question}</span>
                    {isOpen ? <Minus className="h-5 w-5 flex-shrink-0 text-neutral-500" /> : <Plus className="h-5 w-5 flex-shrink-0 text-neutral-500" />}
                  </button>
                </h3>
                <div id={`checker-faq-${idx}`} className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-sm sm:text-base text-neutral-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
