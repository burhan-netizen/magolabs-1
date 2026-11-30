import type { VercelRequest, VercelResponse } from '@vercel/node';
import { checkSite, CheckError } from './_lib/checkSite';

/** Free instant score. The fixes are left out: they go in the emailed report. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const url = String((req.body ?? {}).url ?? '').slice(0, 500);
    const report = await checkSite(url);
    return res.status(200).json({
      url: report.finalUrl,
      score: report.score,
      checks: report.checks.map(({ id, label, passed, detail }) => ({ id, label, passed, detail })),
    });
  } catch (err) {
    if (err instanceof CheckError) return res.status(400).json({ error: err.message });
    console.error('site-check failed', err);
    return res.status(500).json({ error: 'Something went wrong while checking that website. Please try again.' });
  }
}
