---
title: "Website Showing \"Not Secure\"? What It Means and How to Fix It"
slug: "website-not-secure-warning-how-to-fix"
excerpt: "A \"Not secure\" label in Chrome means your website is loading without a working SSL certificate (https). Here is why it happens, how to check your own site, and how to fix it for free in most cases."
author: "Burhan Kapasi"
publishedDate: "2026-11-30T22:00+05:30"
coverImage: "/images/insights/website-not-secure-warning-how-to-fix.webp"
---
If your website shows **"Not secure"** next to the address in Chrome, it means the page is loading over plain **http** instead of **https**, or the SSL certificate that makes https work is missing, expired or set up wrongly. The fix is usually simple and often free: **install an SSL certificate (most hosts include a free one), make every page load on https, and redirect the old http addresses to the new ones.** For most small business sites this is a one to two hour job for whoever manages your hosting.

It is worth fixing quickly. A warning next to your name is the last thing a new customer should see before they decide whether to call you, and browsers are getting stricter about plain http every year.

## What "Not secure" actually means

When a site uses https, the connection between the visitor's phone and your website is encrypted. Nobody on the same Wi-Fi network, or anywhere in between, can read or change what is sent, such as the name and phone number someone types into your enquiry form.

To use https, your website needs an **SSL certificate** (the current technical name is TLS, but almost everyone still says SSL). The certificate proves the site really belongs to your domain and makes the encryption possible.

Chrome, Safari, Edge and Firefox all mark plain http pages as not secure in some way. Google has also announced that from Chrome 154, released in October 2026, the **"Always use secure connections"** setting is turned on by default for public websites. In practice that means Chrome now tries https first and shows a full warning page asking the visitor whether they want to continue before it opens a public site that only works on http. For a business, that warning screen is far worse than a small label in the address bar, because many people simply go back to the search results.

## Common reasons a site shows "Not secure"

| Cause | What you see | Typical fix |
| --- | --- | --- |
| No SSL certificate installed | Site only opens on http | Turn on the free SSL in your hosting panel |
| Certificate expired | Full page warning about the connection not being private | Renew it, then switch on automatic renewal |
| Certificate covers the wrong name | Works on www but not without it, or the reverse | Reissue the certificate for both versions of the domain |
| No redirect from http to https | Old links and some visitors still land on http | Add a permanent (301) redirect to https |
| Mixed content | Padlock missing or warning on some pages only | Change images, scripts and fonts to load over https |
| Old links inside the site | Menu or buttons jump back to http pages | Update internal links and the site address setting |

## How to check your own website in two minutes

1. **Type your domain without "https"** (for example yourbusiness.in) into Chrome on your phone and on a computer. Watch where it ends up. It should land on an https address without any warning.
2. **Try both versions**: with www and without www. Both should open the same https page.
3. **Tap the icon to the left of the address.** Chrome shows whether the connection is secure and lets you view the certificate, including its expiry date.
4. **Open your contact page, a service page and your blog.** Mixed content problems often appear only on some pages.
5. **Submit a test enquiry** after any change, to make sure the form still sends.

If any of these show a warning, the site needs attention.

## How to fix it, step by step

### 1. Turn on SSL in your hosting

Almost every hosting company now offers a free certificate, usually from [Let's Encrypt](https://letsencrypt.org/), a non profit certificate authority. In panels like cPanel it is often called "SSL/TLS Status" or "AutoSSL". Managed platforms such as Vercel, Netlify, Shopify and Wix issue and renew certificates automatically once your domain points to them correctly.

For a normal business website, a free certificate gives the same encryption and the same padlock as a paid one. Paid certificates mainly add company verification details or a warranty, which most small businesses do not need. If someone is charging you every year for a basic certificate, ask why.

### 2. Make the whole site use https

Installing the certificate is not enough on its own. The website itself must know its address is https:

- **WordPress:** update the WordPress Address and Site Address under Settings, General, to start with https.
- **Custom built sites:** your developer updates the configuration and any hard coded links.
- **Images and scripts:** anything still loading from an http address (old image links, an embedded map, a chat widget) must be changed to https, or the browser will treat the page as only partly secure.

### 3. Redirect http to https permanently

Add a **301 redirect** so anyone who opens an old http link, or a bookmark, is sent to the https version. This also tells Google which version to keep in its results, so you do not lose rankings. Most hosts have a "Force HTTPS" switch that does this.

### 4. Tell Google about the change

If you use [Google Search Console](/insights/google-search-console-setup-for-small-business), check that the https version of the site is the one being indexed, and submit your sitemap with https addresses. Update the website link on your [Google Business Profile](/services/google-business-profile), your Instagram bio and anywhere else you list it.

### 5. Make sure it renews on its own

Certificates do not last forever, and they are getting shorter. Under rules agreed by the CA/Browser Forum, the industry body for certificates, public SSL certificates issued from 15 March 2026 can be valid for at most 200 days. That limit falls to 100 days in March 2027 and 47 days in March 2029. Free Let's Encrypt certificates are already short lived and are designed to renew automatically.

The practical point: **renewal must be automatic.** A certificate someone renews by hand once a year will be forgotten, and an expired certificate shows a full warning page that blocks most visitors. If your site went down with a certificate warning once before, this is almost certainly why.

## Does https affect Google rankings?

Google has used https as a ranking signal since 2014, but it is a light one. It will not lift a weak page to the top on its own. The bigger effect is on people: visitors who see a warning leave, and a contact form marked not secure gets fewer enquiries. Fixing https removes a reason to distrust you rather than adding a reason to rank you.

## When to call a developer

Most owners can switch on free SSL themselves if the hosting panel offers it. Ask for help if:

- You do not have the hosting login, or do not know who does. Our guide on [who owns your website and domain](/insights/who-owns-my-website-and-domain) explains what you should hold.
- The site breaks, loops or loses its styling after you force https.
- Some pages still show warnings because of mixed content.
- The domain and hosting are with different companies and the DNS settings need changing.
- The site is old and has many hard coded http links. That can also be one of the [signs your website needs a redesign](/insights/signs-your-business-website-needs-a-redesign).

## FAQ

**Is a free SSL certificate safe for a business website?** Yes. A free Let's Encrypt certificate provides the same level of encryption as a standard paid one and is trusted by all major browsers.

**Why does my site show "Not secure" even though I bought SSL?** Usually the certificate is installed but the site still loads some pages, images or scripts over http, or there is no redirect from http to https. It can also mean the certificate covers only the www or only the non www version.

**My site says "Your connection is not private". Is that the same thing?** It is related but more serious. That full page warning usually means the certificate has expired, is for a different domain, or is not trusted. Renew or reissue it as soon as you can, because most visitors will not click past it.

**Do I need https if my website has no payment or login?** Yes. Enquiry forms still collect names, phone numbers and emails, and browsers now warn about plain http sites regardless of what they contain.

**Will switching to https lose my Google rankings?** Not if it is done properly with permanent 301 redirects and updated internal links. Google treats it as a normal site move.

**How do I know when my certificate expires?** Click the icon next to the address in Chrome and open the certificate details. Better still, make sure your host renews it automatically so you never need to check.

## Want a website that is secure and set up properly from day one?

Every website we build comes with https, automatic certificate renewal and redirects set up correctly, and we can fix these problems on an existing site too. See our [website design service](/services/web-design) or message us on WhatsApp at +91 9099245605 and we will check your site for you.
