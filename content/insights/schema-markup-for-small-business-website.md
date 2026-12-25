---
title: "Schema Markup for a Small Business Website: What It Is and What Still Matters in 2026"
slug: "schema-markup-for-small-business-website"
excerpt: "Schema markup is hidden code that tells Google exactly what your business is, where it is and what you sell. Here is which types a small business actually needs, which ones Google has stopped showing, and how to check yours in five minutes."
author: "Burhan Kapasi"
publishedDate: "2026-11-29T06:00+05:30"
coverImage: "/images/insights/schema-markup-for-small-business-website.webp"
---
**Schema markup** (also called **structured data**) is a small block of code on your website that describes your business in a format search engines read without guessing: your business name, address, phone number, opening hours, logo, products and prices. Visitors never see it. For most small businesses, three types are worth having: **Organization or LocalBusiness** on the homepage or contact page, **Breadcrumb** on inner pages, and **Product** if you sell online. Schema does not push you up the rankings by itself, and some types that used to show extras in Google, such as **FAQ** dropdowns, no longer show at all. But it removes doubt about who you are, which helps Google and AI search tools describe your business correctly.

A lot of advice about schema online is out of date. Plugins still offer to add FAQ and HowTo markup that Google stopped showing, and agencies still sell "star ratings in Google" for reviews you cannot mark up on your own site. Here is what actually matters now.

## What schema markup looks like

Google recommends a format called **JSON-LD**. It is a short script in the page's code, separate from the visible text, so it can be added without touching your design. A simplified example for a shop in Surat might say: this is a LocalBusiness, its name is X, its address is Y, its phone number is Z, and it opens 10 to 8, Monday to Saturday.

The vocabulary comes from [Schema.org](https://schema.org), a shared standard used by Google, Bing and others. Google's own [introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) explains how it reads it.

One rule matters more than any other: **the markup must match what is visible on the page.** If your schema says you open at 9 but your contact page says 10, or it lists services you do not mention anywhere, Google can ignore it, and in serious cases it treats it as spam.

## The schema types a small business actually needs

| Schema type | Where it goes | What it does | Who needs it |
| --- | --- | --- | --- |
| Organization | Homepage or About page | Confirms your official name, logo, contact details and social profiles | Every business |
| LocalBusiness (or a subtype like Dentist, Restaurant, AutoRepair) | Homepage or Contact page | Adds address, phone, opening hours and area served | Any business customers visit or call locally |
| Breadcrumb | Every inner page | Shows the page's place in your site, such as Home > Services > Interior Design | Any site with more than a handful of pages |
| Product (with price and availability) | Each product page | Can show price, stock and ratings in search results | Online stores |
| Article | Blog posts | Helps Google understand the headline, date and author | Businesses that publish a blog |
| Event | Event pages | Can show dates and venue in search | Businesses that run workshops, exhibitions or classes |
| Job posting | Careers pages | Can list your openings in Google's job search | Businesses hiring regularly |

Google keeps the current list on its [search gallery of supported structured data](https://developers.google.com/search/docs/appearance/structured-data/search-gallery). If a type is not on that page, Google does not use it to change how your result looks.

In our check for the [restaurant SEO in Surat](/insights/restaurant-seo-surat) guide, only 3 of 12 working restaurant websites had Restaurant markup at all.

### Organization and LocalBusiness

This is the one to get right first. Google's [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) and [Local business](https://developers.google.com/search/docs/appearance/structured-data/local-business) guides list the details you can include. Use exactly the same business name, address and phone number as on your Google Business Profile, your website footer and your directory listings. Consistency is the whole point. If your Business Profile says "Shop 12, Ghod Dod Road" and your website says "12 Ghoddod Rd", you are giving Google two versions of the truth.

Pick the most specific subtype that fits. A dental clinic should use Dentist, not just LocalBusiness. A CA firm can use AccountingService. Schema.org has subtypes for hundreds of business categories.

### Breadcrumb

Breadcrumb markup is simple and almost every site benefits. Google can show the path (Home, then Services, then the service name) under your result instead of a long web address, which looks cleaner and tells searchers where they will land.

### Product

For ecommerce, Product markup is the most valuable schema there is. Google's [Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product) guide covers price, currency, availability, shipping and returns. Platforms like Shopify and most WooCommerce themes add basic Product markup automatically, but it is often incomplete, so check it rather than assume. We compare those platforms in [Shopify vs WooCommerce vs a custom store](/insights/shopify-vs-woocommerce-vs-custom-store-india).

## What no longer works (or never did)

### FAQ rich results are gone

For years, FAQ markup could show expandable questions under your search result. Google limited this to well-known government and health websites in 2023, and as of **7 May 2026** it stopped showing FAQ rich results completely. Google also said it would remove the FAQ report from Search Console. The notice is at the top of Google's [FAQ structured data page](https://developers.google.com/search/docs/appearance/structured-data/faqpage).

You do not need to rush to delete existing FAQ markup. It does no harm. But do not pay anyone to add it in the hope of extra space in Google. A clear FAQ section written for visitors is still worth having on the page itself, because it answers real questions and gives Google and AI tools plain text to work with.

### HowTo and several other types were retired

Google stopped showing HowTo rich results in 2023, and in June 2025 it announced it was [phasing out several more structured data features](https://developers.google.com/search/blog/2025/06/simplifying-search-results) to simplify the results page, with further removals announced later that year. Plugins and old guides may still recommend them. If a type is no longer in Google's search gallery, adding it will not change how you appear in Google.

### Star ratings from your own testimonials

This is the most common misunderstanding. Google does not show review stars for a business based on reviews or testimonials that the business publishes about itself on its own website. Google's [review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) call these self-serving reviews. Your stars in local search come from your **Google Business Profile reviews**, not from your website's code. If you want more of those, see [how to get more Google reviews without breaking Google's rules](/insights/how-to-get-more-google-reviews).

## Does schema help with AI search?

Partly, and it is often oversold. Google's guidance on [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) says there are no additional technical requirements to appear in AI Overviews or AI Mode, and that any structured data should match the visible text on the page. The same basics apply: pages Google can crawl and index, with clear, helpful text.

Where schema does help is accuracy. When your name, address, phone, hours and services are stated clearly and consistently in visible text, in your markup and on your Business Profile, any system that summarises your business, whether Google or a chatbot, has less room to get it wrong. Treat schema as a clarity layer, not a shortcut. We cover how people now find businesses in [ChatGPT vs Google in 2026](/insights/chatgpt-vs-google-in-2026-how-businesses-get-found).

## How to check your own website in five minutes

1. Open Google's [Rich Results Test](https://search.google.com/test/rich-results) and paste your homepage address. It shows which Google-supported types it found and any errors.
2. Paste the same address into the [Schema Markup Validator](https://validator.schema.org). This checks all Schema.org markup, including types Google does not use for display.
3. Look for your business type. If there is no Organization or LocalBusiness at all, that is the first gap to fix.
4. Compare the details in the markup with your Google Business Profile. Name, address, phone and hours should match exactly.
5. Test one inner page and, if you sell online, one product page.
6. In [Google Search Console](/insights/google-search-console-setup-for-small-business), check the Enhancements or Shopping sections for errors Google has found across the whole site.

## Common schema mistakes we see

- **Two plugins adding conflicting markup**, so the page says it is both a Store and a ProfessionalService with two different addresses.
- **Old address or phone number** left in the code after a move, long after the visible footer was updated.
- **LocalBusiness markup copied onto every page** with fake ratings attached, which can draw a manual action from Google.
- **Product prices in the markup that do not match the page**, often after a sale ends.
- **Markup for things that are not on the page**, such as services or cities that exist only in the code.

## FAQ

**Is schema markup a ranking factor?** Not directly. Google uses it to understand a page and to decide whether it is eligible for rich results. Good schema can make your result more useful and accurate, which can help clicks, but it will not rank a weak page.

**Do I need schema if I already have a Google Business Profile?** Yes, it is still worth adding. Your Business Profile describes your listing on Maps. Organization or LocalBusiness markup describes your website and connects it to the same business details. They support each other.

**Can I add schema myself?** On WordPress, SEO plugins such as Yoast or Rank Math add basic Organization and Breadcrumb markup once configured. Shopify themes add Product markup. A custom site needs it written into the code. Either way, test it afterwards.

**Will schema get me the star ratings I see on other results?** Only in specific cases, such as products on an ecommerce site or businesses that review other businesses. Stars for your own business in local results come from Google reviews on your Business Profile.

**Should I remove FAQ markup now that Google stopped showing it?** You can, but you do not have to. Google has said it is simply ignored. Keep the visible FAQ section on the page if it helps visitors.

**How often should schema be checked?** Whenever you change your address, phone, hours or prices, and after any website redesign or plugin change. A quick test every few months catches most problems.

## Want your website's schema set up properly?

Schema is one small part of technical SEO, but it is the kind of detail that is easy to get wrong and rarely checked. Our [SEO service](/services/seo) covers structured data along with the pages, content and Google Business Profile work that actually moves rankings, and every site our [web design](/services/web-design) team builds includes clean schema from day one. Message us on WhatsApp at +91 9099245605 with your website address and we will tell you what your current markup says about your business.
