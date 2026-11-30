/**
 * The website checker behind /tools/website-checker. Fetches one public web page on
 * the server and runs a set of plain checks a business owner can act on.
 *
 * Safety: only http(s) URLs on public hosts are fetched. Every hostname is resolved
 * first and private, loopback and link-local addresses are refused, on every redirect
 * hop, so the checker cannot be used to reach internal services.
 */
import dns from 'node:dns/promises';
import net from 'node:net';

export interface CheckResult {
  id: string;
  label: string;
  passed: boolean;
  /** What we found, in one short line. */
  detail: string;
  /** How to fix it. Only sent in the emailed report. */
  fix: string;
  weight: number;
}

export interface SiteReport {
  url: string;
  finalUrl: string;
  score: number;
  loadMs: number;
  checks: CheckResult[];
}

const MAX_BYTES = 3 * 1024 * 1024;
const TIMEOUT_MS = 12000;
const UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36 MagoLabsChecker/1.0';

export class CheckError extends Error {}

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivateIp(v.slice(7));
  return v === '::1' || v === '::' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe80');
}

async function assertPublic(url: URL) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new CheckError('Only http and https addresses can be checked.');
  if (url.port && !['80', '443', ''].includes(url.port)) throw new CheckError('That address cannot be checked.');
  const host = url.hostname;
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) throw new CheckError('That address cannot be checked.');
  const addresses = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true }).catch(() => []);
  if (addresses.length === 0) throw new CheckError('We could not find that website. Check the address and try again.');
  if (addresses.some((a) => isPrivateIp(a.address))) throw new CheckError('That address cannot be checked.');
}

export function normaliseUrl(input: string): URL {
  let raw = String(input || '').trim();
  if (!raw) throw new CheckError('Enter your website address.');
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new CheckError('That does not look like a website address.');
  }
  if (!url.hostname.includes('.')) throw new CheckError('That does not look like a website address.');
  return url;
}

async function fetchPage(start: URL): Promise<{ finalUrl: URL; html: string; loadMs: number }> {
  let url = start;
  const began = Date.now();
  for (let hop = 0; hop < 6; hop++) {
    await assertPublic(url);
    let res: Response;
    try {
      res = await fetch(url, {
        redirect: 'manual',
        headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch {
      // A site typed without https may only work on http.
      if (hop === 0 && url.protocol === 'https:' && start.protocol === 'https:') {
        url = new URL(url.href.replace(/^https:/, 'http:'));
        continue;
      }
      throw new CheckError('The website did not respond. It may be down, or very slow.');
    }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      url = new URL(res.headers.get('location')!, url);
      continue;
    }
    if (res.status >= 400) throw new CheckError(`The website answered with an error (${res.status}).`);
    const reader = res.body?.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    if (reader) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > MAX_BYTES) break;
        chunks.push(value);
      }
    }
    const html = new TextDecoder().decode(Buffer.concat(chunks.map((c) => Buffer.from(c))));
    return { finalUrl: url, html, loadMs: Date.now() - began };
  }
  throw new CheckError('The website redirects too many times.');
}

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const strip = (s: string) => decode(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

export async function checkSite(input: string): Promise<SiteReport> {
  const start = normaliseUrl(input);
  const { finalUrl, html, loadMs } = await fetchPage(start);
  return analyse(start, finalUrl, html, loadMs);
}

/** Runs every check on a fetched page. Exported for tests. */
export function analyse(start: URL, finalUrl: URL, html: string, loadMs: number): SiteReport {
  const lower = html.toLowerCase();
  const head = lower.split('</head>')[0] ?? lower;

  const title = strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const desc = html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0].match(/content=["']([^"']*)["']/i)?.[1]?.trim() ?? '';
  const h1s = (html.match(/<h1[\s>][\s\S]*?<\/h1>/gi) ?? []).map(strip).filter(Boolean);
  const imgs = html.match(/<img\b[^>]*>/gi) ?? [];
  // An empty alt="" is correct for decorative images, so only a missing alt counts.
  const imgsNoAlt = imgs.filter((t) => !/\balt\s*=/i.test(t)).length;
  const scripts = (html.match(/<script\b[^>]*\bsrc=/gi) ?? []).length;
  const kb = Math.round(Buffer.byteLength(html) / 1024);
  const ldJson = (html.match(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi) ?? []).join(' ');
  const hasBizSchema = /"@type"\s*:\s*"?\[?[^"]*"?(LocalBusiness|Organization|Dentist|Physician|MedicalClinic|AccountingService|Store|Restaurant|ProfessionalService|RealEstateAgent|HomeAndConstructionBusiness)/i.test(ldJson);
  const noindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(head);

  const checks: CheckResult[] = [
    {
      id: 'https', label: 'Secure connection (HTTPS)', weight: 12,
      passed: finalUrl.protocol === 'https:',
      detail: finalUrl.protocol === 'https:' ? 'Your site loads over HTTPS.' : 'Your site loads without HTTPS, so browsers mark it "Not secure".',
      fix: 'Install a free SSL certificate (most hosts offer one in a click) and redirect every http address to https.',
    },
    {
      id: 'speed', label: 'Server response speed', weight: 10,
      passed: loadMs <= 2500,
      detail: `The page took ${(loadMs / 1000).toFixed(1)} seconds to arrive from your server.`,
      fix: 'Move to faster hosting, turn on caching, and use a CDN. Aim for under 1 second from the server.',
    },
    {
      id: 'mobile', label: 'Built for phones', weight: 12,
      passed: /<meta[^>]+name=["']viewport["'][^>]*width=device-width/i.test(head),
      detail: /name=["']viewport["']/i.test(head) ? 'Your page tells phones to fit it to the screen.' : 'Your page has no mobile viewport tag, so it may look tiny on phones.',
      fix: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> and make sure the layout adapts to small screens.',
    },
    {
      id: 'title', label: 'Page title for Google', weight: 9,
      passed: title.length >= 10 && title.length <= 65,
      detail: title ? `Your title is "${title.slice(0, 80)}" (${title.length} characters).` : 'Your page has no title.',
      fix: 'Write a title of 50 to 60 characters with what you do and where, for example "Dentist in Vesu, Surat | Your Clinic Name".',
    },
    {
      id: 'description', label: 'Meta description', weight: 6,
      passed: desc.length >= 50 && desc.length <= 170,
      detail: desc ? `Your description is ${desc.length} characters long.` : 'Your page has no meta description, so Google picks random text to show.',
      fix: 'Add a 120 to 160 character description that says what you offer, where, and why someone should click.',
    },
    {
      id: 'h1', label: 'One clear main heading', weight: 6,
      passed: h1s.length === 1,
      detail: h1s.length === 0 ? 'The page has no main heading (H1).' : h1s.length === 1 ? `Your main heading is "${h1s[0].slice(0, 80)}".` : `The page has ${h1s.length} main headings, which confuses search engines.`,
      fix: 'Use exactly one H1 that says what you do and where, and use H2s for sections.',
    },
    {
      id: 'call', label: 'Tap-to-call button', weight: 10,
      passed: /href=["']tel:/i.test(html),
      detail: /href=["']tel:/i.test(html) ? 'Visitors on a phone can call you in one tap.' : 'There is no tap-to-call link, so phone visitors have to copy your number.',
      fix: 'Link your phone number with tel: (for example <a href="tel:+919999999999">) in the header and contact section.',
    },
    {
      id: 'whatsapp', label: 'WhatsApp button', weight: 8,
      passed: /(wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/)/i.test(html),
      detail: /(wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/)/i.test(html) ? 'Visitors can message you on WhatsApp from the page.' : 'There is no WhatsApp link, and most Indian customers prefer to message first.',
      fix: 'Add a WhatsApp button that opens https://wa.me/<your number> with a pre-filled message.',
    },
    {
      id: 'form', label: 'Enquiry form', weight: 5,
      passed: /<form\b/i.test(html) || /href=["']mailto:/i.test(html),
      detail: /<form\b/i.test(html) ? 'Your page has a form visitors can fill in.' : /href=["']mailto:/i.test(html) ? 'Your page has an email link but no form.' : 'There is no form or email link on the page.',
      fix: 'Add a short enquiry form (name, phone, message) that sends straight to your inbox and WhatsApp.',
    },
    {
      id: 'schema', label: 'Business details for Google (schema)', weight: 7,
      passed: hasBizSchema,
      detail: hasBizSchema ? 'Your page tells Google your business type and details in structured data.' : 'Your page has no business structured data, which helps Google and AI tools understand you.',
      fix: 'Add LocalBusiness JSON-LD with your name, address, phone, hours, area served and links to your Google profile.',
    },
    {
      id: 'share', label: 'Preview image for WhatsApp and social', weight: 4,
      passed: /property=["']og:image["']/i.test(head),
      detail: /property=["']og:image["']/i.test(head) ? 'Shared links show a preview image.' : 'When someone shares your link on WhatsApp, no preview image appears.',
      fix: 'Add og:title, og:description and a 1200 x 630 og:image to every page.',
    },
    {
      id: 'alt', label: 'Image descriptions (alt text)', weight: 4,
      passed: imgs.length === 0 || imgsNoAlt / imgs.length <= 0.2,
      detail: imgs.length === 0 ? 'No images found in the page code.' : `${imgsNoAlt} of ${imgs.length} images have no description.`,
      fix: 'Describe each important image in its alt text, for example "Root canal treatment room at our Adajan clinic".',
    },
    {
      id: 'weight', label: 'Lightweight page code', weight: 4,
      passed: kb <= 300 && scripts <= 25,
      detail: `The page code is ${kb} KB with ${scripts} script files.`,
      fix: 'Remove unused plugins and scripts, and avoid heavy page builders. Fewer scripts load faster on mobile data.',
    },
    {
      id: 'indexable', label: 'Visible to Google', weight: 3,
      passed: !noindex,
      detail: noindex ? 'Your page tells Google not to show it in search (noindex).' : 'Your page allows Google to show it in search.',
      fix: 'Remove the noindex robots tag from pages you want people to find.',
    },
  ];

  const total = checks.reduce((s, c) => s + c.weight, 0);
  const got = checks.reduce((s, c) => s + (c.passed ? c.weight : 0), 0);
  return { url: start.href, finalUrl: finalUrl.href, score: Math.round((got / total) * 100), loadMs, checks };
}
