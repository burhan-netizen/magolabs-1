/**
 * Tells Bing (and other IndexNow search engines) about new and changed pages, so
 * they are crawled within days instead of weeks. Bing's index also feeds ChatGPT
 * search and Copilot answers.
 *
 * Runs at the end of the build, on production deploys only. It submits:
 *  - blog posts published in the last 2 days (from dist/sitemap.xml), and
 *  - any page listed in scripts/indexnow-recent.json whose "until" date has not passed
 *    (add a page there with a date a few days ahead after changing it).
 * It never fails the build: any error is logged and ignored.
 */
import fs from 'fs';
import path from 'path';

const HOST = 'www.magolabs.in';
const KEY = '765ff32c53a6f98f2827a579d1655cbd';

async function main() {
  if (process.env.VERCEL_ENV !== 'production') {
    console.log('[indexnow] Not a production deploy, skipping.');
    return;
  }
  const root = process.cwd();
  const urls = new Set<string>();
  const now = Date.now();

  const sitemap = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf-8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
    const age = now - new Date(match[2]).getTime();
    if (age >= 0 && age <= 2 * 24 * 60 * 60 * 1000) urls.add(match[1]);
  }

  const recentFile = path.join(root, 'scripts', 'indexnow-recent.json');
  if (fs.existsSync(recentFile)) {
    const recent: { path: string; until: string }[] = JSON.parse(fs.readFileSync(recentFile, 'utf-8'));
    for (const entry of recent) {
      if (new Date(entry.until).getTime() >= now) urls.add(`https://${HOST}${entry.path}`);
    }
  }

  if (urls.size === 0) {
    console.log('[indexnow] Nothing new to submit.');
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: [...urls] }),
    signal: AbortSignal.timeout(10000),
  });
  console.log(`[indexnow] Submitted ${urls.size} URL(s), response ${res.status}.`);
}

main().catch((err) => console.log(`[indexnow] Skipped after an error: ${err instanceof Error ? err.message : err}`));
