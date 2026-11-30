---
title: "How to Track Website Enquiries in Google Analytics: Forms, Calls and WhatsApp Clicks"
slug: "track-website-enquiries-google-analytics"
excerpt: "Most business owners know how many people visit their website but not how many of them enquire. Here is how to track form submissions, WhatsApp clicks and phone taps in Google Analytics 4 and mark them as key events."
author: "Burhan Kapasi"
publishedDate: "2026-11-30T06:00+05:30"
coverImage: "/images/insights/track-website-enquiries-google-analytics.webp"
---
To track website enquiries in **Google Analytics 4 (GA4)**, you need to measure the three actions that actually turn a visitor into a lead: **submitting a form, clicking a WhatsApp link and tapping a phone number**. GA4 can pick up form submissions and outbound clicks (which include most WhatsApp links) on its own through **enhanced measurement**. Phone taps usually need one extra step. Once each action shows up as an event, you mark it as a **key event** (Google's current name for what used to be called a conversion), and from then on GA4 tells you how many enquiries came in, from which pages and from which sources. Setting it up properly takes an hour or two, and it is free.

Without this, most owners judge their website by visitor numbers alone. A site with 3,000 visitors a month and no enquiries is a problem. A site with 300 visitors and 20 enquiries is working. You can only tell the two apart if you count enquiries.

## Visits vs enquiries: what you are really trying to measure

| What GA4 shows by default | What you actually want to know |
| --- | --- |
| How many people visited | How many of them contacted you |
| Which pages get the most views | Which pages lead to enquiries |
| Where visitors came from (Google, Instagram, ads) | Which source sends people who enquire |
| How long people stayed | Whether the contact buttons get used at all |

The right-hand column is the one that matters for decisions like "Should I keep paying for ads?" or "Is this service page worth improving?" It only fills in once enquiry tracking is set up.

## Step 1: Make sure GA4 is installed and enhanced measurement is on

First check that your website has a working GA4 property. In GA4, open **Admin**, then **Data streams**, and select your website stream. If the stream shows no data in the last 48 hours, the tag is missing or broken, and nothing else in this guide will work until that is fixed.

On the same screen you will see **Enhanced measurement**. Switch it on and check which options are enabled. According to Google's [enhanced measurement help page](https://support.google.com/analytics/answer/9216061?hl=en), the two that matter for enquiries are:

- **Outbound clicks**: records a `click` event every time someone clicks a link that leads to another website. It also records the link address (`link_url`) and the domain (`link_domain`).
- **Form interactions**: records `form_start` the first time someone interacts with a form in a session and `form_submit` when they submit it.

Both are free and need no code.

## Step 2: Track WhatsApp clicks

A WhatsApp button on a website is almost always a link to `wa.me` or `api.whatsapp.com`. Because that is a different domain, GA4 records it as an outbound `click` event with `link_domain` set to the WhatsApp domain. (If you have not added a button yet, our guide on [how to add a WhatsApp button to your website](/insights/add-whatsapp-button-to-website) covers that first.)

The problem is that every outbound click goes into the same `click` event: links to your Instagram page, your Google Maps location, a supplier's site. To count WhatsApp clicks on their own, create a new event from the existing one:

1. In GA4, go to **Admin**, then **Events**, then **Create event**. Google explains this on its [Rename and generate new events](https://support.google.com/analytics/answer/10085872) page.
2. Name the new event something clear, such as `whatsapp_click`.
3. Add the conditions: `event_name` equals `click`, and `link_url` contains `wa.me`. If your button uses `api.whatsapp.com`, use that instead.
4. Save it.

From that point on, every WhatsApp click on your site is counted as its own event. New events created this way only apply to data collected after you save them. They do not fill in past data.

## Step 3: Track form submissions (and check they really work)

If enhanced measurement is on, GA4 will try to record `form_submit` automatically. In practice, this works well on some websites and poorly on others. Forms built with JavaScript, pop-up forms and forms from third-party plugins do not always trigger it reliably, and sometimes it fires even when the form shows an error.

The more dependable approach is to track the **thank-you page**:

1. Set up your form so that a successful submission sends the visitor to a separate page, such as `/thank-you`.
2. In GA4, create a new event (as in Step 2) named `enquiry_form`, with the conditions `event_name` equals `page_view` and `page_location` contains `/thank-you`.

Now an event only counts when a form was actually sent. If a redirect is not possible on your website, your developer can send a custom event from the form's success message instead. Either way, submit a test enquiry yourself and confirm it appears in GA4 before relying on the numbers.

## Step 4: Track phone number taps

Calls are often the biggest enquiry source for local businesses in India, especially on mobile. A tap-to-call link starts with `tel:`, for example `tel:+919876543210`.

Phone links are not one of the enhanced measurement options Google lists, so they need a little extra setup. The two common ways are:

- **Google Tag Manager**: create a trigger for clicks on links whose URL starts with `tel:` and send an event such as `phone_click` to GA4.
- **A small piece of code** on the phone link itself that sends the same event when tapped.

Either way, this counts **taps on the number**, not completed calls. Some people tap and then hang up, and some people copy the number and call later. It is still a very useful signal of intent.

## Step 5: Mark your enquiry events as key events

Once your events are collecting data, tell GA4 which ones count as business results. Google's help page on [marking events as key events](https://support.google.com/analytics/answer/13128484?hl=en) explains the process: in **Admin**, open **Events** (or **Key events**) and mark `whatsapp_click`, `enquiry_form` and `phone_click` as key events.

Key events then appear in your reports alongside traffic, so you can see enquiries by page, by traffic source and by device. If you run Google Ads, you can also use these key events as conversions in your ad account, so Google optimises your campaigns for enquiries rather than just clicks. That ties in with our comparison of [Google Ads vs SEO for a small business](/insights/google-ads-vs-seo-for-small-business).

## The enquiry events worth tracking

| Enquiry action | How GA4 picks it up | Suggested event name | Reliability |
| --- | --- | --- | --- |
| WhatsApp button click | Outbound click, filtered by `wa.me` | `whatsapp_click` | High |
| Form sent (thank-you page) | Page view of the thank-you page | `enquiry_form` | High |
| Form sent (automatic) | Enhanced measurement `form_submit` | `form_submit` | Varies by form, test it |
| Phone number tap | Tag Manager or custom code | `phone_click` | High for taps, not calls |
| Email link click | Tag Manager or custom code (`mailto:` links) | `email_click` | High for clicks |

## Reading the numbers once a month

Tracking only helps if someone looks at it. Once a month, check:

1. **Total key events** compared with the previous month. Is the website bringing in more or fewer enquiries?
2. **Key events by traffic source**. Do Google search visitors enquire more than Instagram visitors? Are paid ads producing enquiries or only visits?
3. **Key events by landing page**. Which service pages bring in leads, and which get traffic but no enquiries?
4. **WhatsApp vs form vs phone**. If almost everyone uses WhatsApp, make that button more visible. If nobody uses the form, it may be too long.

GA4 and Google Search Console answer different questions. Search Console shows what happens in Google before the click, and GA4 shows what happens on your site after it. Our guide to [setting up Google Search Console](/insights/google-search-console-setup-for-small-business) covers the first half.

## Common mistakes

- **Counting every outbound click as a lead.** Without the `wa.me` filter, clicks to your Instagram or Maps location get mixed in.
- **Trusting automatic form tracking without testing it.** Always send a test enquiry and confirm it is recorded once, not zero times or twice.
- **Tracking only the contact page.** Buttons in the header, footer and on service pages all need to be covered.
- **Short data retention.** GA4 keeps detailed event data for a limited period. Check **Admin**, then **Data retention**, and choose the longest option available so you can compare across a full year.
- **Ignoring consent rules.** If you add tracking tools to your website, your privacy policy and cookie notice should say so. Our [DPDP Act website checklist](/insights/dpdp-act-website-checklist-small-business) explains what Indian businesses need to prepare.

## FAQ

**Is Google Analytics 4 free?** Yes. The standard version of GA4 is free and is more than enough for a small or mid-sized business website.

**What is the difference between a key event and a conversion?** In Google Analytics, Google renamed conversions to key events. A key event is simply an event you have marked as important to your business. In Google Ads, the term conversion is still used.

**Can GA4 tell me who enquired?** No. GA4 does not show names or phone numbers, and you should never send personal details into it. It shows how many enquiries happened and where they came from. The actual details arrive in your inbox, your WhatsApp or your phone.

**Why do my GA4 enquiry numbers not match the leads I actually got?** Some visitors block tracking or decline cookies, some tap the WhatsApp button and never send a message, and some save your number and call days later. Use GA4 for trends and comparisons, not as an exact count.

**Does tracking enquiries improve my Google ranking?** No. It is measurement, not SEO. What it does is show which pages and channels are worth improving, which is where better rankings and more leads come from.

**My website was built by someone else. Can I still set this up?** Yes, as long as you have admin access to your GA4 property and, for phone tracking, access to Tag Manager or the website code. If you do not have access to your own analytics, that is worth fixing first. Our guide on [who owns your website and domain](/insights/who-owns-my-website-and-domain) explains what to ask your developer for.

## Want enquiry tracking set up properly?

Knowing which pages and channels bring in enquiries is the starting point for every good marketing decision. When we build a website through our [web design service](/services/web-design), the contact buttons and forms are designed to turn visitors into enquiries, and our [lead generation](/services/lead-generation) and [SEO](/services/seo) work is judged on enquiries, not just traffic. Message us on WhatsApp at +91 9099245605 with your website address and we will tell you what you can and cannot currently measure.
