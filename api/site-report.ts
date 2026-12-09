import type { VercelRequest, VercelResponse } from '@vercel/node';
import { checkSite, CheckError, SiteReport } from './_lib/checkSite.js';

const esc = (v: unknown) =>
  String(v ?? '').trim().slice(0, 500).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function reportHtml(name: string, r: SiteReport): string {
  const failed = r.checks.filter((c) => !c.passed);
  const passed = r.checks.filter((c) => c.passed);
  const row = (c: SiteReport['checks'][number]) => `
    <tr>
      <td style="padding:12px;border-bottom:1px solid #eee;vertical-align:top;width:28px;font-size:18px">${c.passed ? '&#9989;' : '&#10060;'}</td>
      <td style="padding:12px;border-bottom:1px solid #eee">
        <strong style="color:#0D0D0D">${esc(c.label)}</strong><br>
        <span style="color:#555">${esc(c.detail)}</span>
        ${c.passed ? '' : `<br><span style="color:#0D0D0D"><strong>How to fix:</strong> ${esc(c.fix)}</span>`}
      </td>
    </tr>`;
  return `
  <div style="font-family:Arial,sans-serif;line-height:1.6;max-width:640px;margin:0 auto;color:#333">
    <h2 style="color:#0D0D0D;border-bottom:3px solid #FFC53D;padding-bottom:10px">Your website report: ${r.score}/100</h2>
    <p>Hi ${esc(name)},</p>
    <p>Here is the full report for <strong>${esc(r.finalUrl)}</strong>. ${failed.length === 0 ? 'Every check passed, which is rare. Well done.' : `${failed.length} of ${r.checks.length} checks need attention. The fixes are listed below, most important first.`}</p>
    <table style="width:100%;border-collapse:collapse;margin:20px 0">
      ${[...failed.sort((a, b) => b.weight - a.weight), ...passed].map(row).join('')}
    </table>
    <p>These checks look at your homepage code and response time. They do not replace a full audit of speed on real phones, your Google Business Profile, or how well your pages convince visitors.</p>
    <p><strong>Want these fixed?</strong> Reply to this email or WhatsApp Burhan on <a href="https://wa.me/919099245605">+91 9099245605</a>, and we will tell you what it would take, with no obligation.</p>
    <p>Burhan Kapasi<br>Founder, Mago Labs<br><a href="https://www.magolabs.in">magolabs.in</a></p>
  </div>`;
}

async function sendEmail(key: string, payload: Record<string, unknown>): Promise<boolean> {
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(payload),
    });
    if (!r.ok) console.error('Resend error', r.status, await r.text().catch(() => ''));
    return r.ok;
  } catch (err) {
    console.error('Resend request failed', err);
    return false;
  }
}

/** Emails the full report with fixes to the visitor, and the lead to Mago Labs. */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = String(body.name ?? '').trim().slice(0, 100);
  const phone = String(body.phone ?? '').trim().slice(0, 30);
  const email = String(body.email ?? '').trim().slice(0, 200);
  const url = String(body.url ?? '').slice(0, 500);
  if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please add your name, phone number and a valid email.' });
  }

  let report: SiteReport;
  try {
    report = await checkSite(url);
  } catch (err) {
    if (err instanceof CheckError) return res.status(400).json({ error: err.message });
    return res.status(500).json({ error: 'Something went wrong while checking that website. Please try again.' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(502).json({ error: 'We could not send the report just now. Please WhatsApp us on +91 9099245605.' });

  const html = reportHtml(name, report);
  const reportSent = await sendEmail(key, {
    from: process.env.REPORT_FROM_EMAIL || 'Mago Labs <reports@magolabs.in>',
    to: email,
    reply_to: 'burhan@magolabs.in',
    subject: `Your website report: ${report.score}/100 for ${new URL(report.finalUrl).hostname}`,
    html,
  });

  const leadSent = await sendEmail(key, {
    from: 'Mago Labs Contact <onboarding@resend.dev>',
    to: process.env.CONTACT_RECEIVER_EMAIL || 'burhan@magolabs.in',
    subject: `Checker lead: ${name} (${new URL(report.finalUrl).hostname}, ${report.score}/100)`,
    html: `<p><strong>New lead from the website checker.</strong></p>
      <p>Name: ${esc(name)}<br>Phone / WhatsApp: <a href="tel:${esc(phone)}">${esc(phone)}</a><br>Email: <a href="mailto:${esc(email)}">${esc(email)}</a><br>
      Website: <a href="${esc(report.finalUrl)}">${esc(report.finalUrl)}</a><br>Score: ${report.score}/100<br>
      Report emailed to them: ${reportSent ? 'yes' : 'NO, please send it manually'}</p><hr>${html}`,
  });

  if (!reportSent && !leadSent) {
    return res.status(502).json({ error: 'We could not send the report just now. Please WhatsApp us on +91 9099245605.' });
  }
  return res.status(200).json({ success: true, reportSent });
}
