import { AREA_SLUGS, AREA_NAMES } from '../data/areaSlugs';
import { useState, useEffect } from 'react';
import { m } from 'motion/react';
import {
  LayoutTemplate,
  Search,
  MapPin,
  PenTool,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
  Calendar,
  Sparkles,
  Zap,
  Globe,
  Plus,
  Minus
} from 'lucide-react';
import { PageId, Service } from '../types';
import SEO from '../components/SEO';
import ReadingProgress from '../components/ReadingProgress';
import Breadcrumbs from '../components/Breadcrumbs';
import { WhatsAppLogo } from '../components/BrandIcons';
import { getCaseStudyById } from '../data/caseStudies';
import { getPathFromPage, getWorkDetailPath, getInsightDetailPath } from '../utils/pageRoutes';
import PageLink from '../components/PageLink';
import { ArrowRight } from 'lucide-react';

interface ServiceDetailProps {
  serviceId: PageId;
  onPageChange: (page: PageId) => void;
  onOpenCaseStudy: (id: string) => void;
  /** Opens an Insights post in place. Optional so the page still renders without it. */
  onOpenPost?: (slug: string) => void;
}

// Real case studies most relevant to each service, used for the "Related Work"
// section - a genuine internal link from the pitch to proof it was actually
// delivered. Matched by which project's real scope covered that capability.
const RELATED_WORK: Record<string, string[]> = {
  'service-web-design': ['santoshtimbers', 'drmihirshah'],
  'service-seo': ['drmihirshah', 'darshangalani'],
  'service-gbp': ['drmihirshah', 'kdmayani'],
};

// Parts of Surat and nearby towns we work with, listed on the local services.
const SURAT_AREAS = [
  'Adajan', 'Vesu', 'Piplod', 'Athwa', 'Ghod Dod Road', 'City Light', 'VIP Road', 'Nanpura', 'Majura Gate',
  'Ring Road', 'Varachha', 'Katargam', 'Amroli', 'Utran', 'Kamrej', 'Pal', 'Udhna', 'Sachin GIDC', 'Hazira',
  'Dumas Road', 'Bharuch', 'Navsari', 'Vapi'
];

/** Area name to its own page, for the areas that have one. */
const AREA_PAGE_BY_NAME = Object.fromEntries(
  AREA_SLUGS.map((slug) => [AREA_NAMES[slug], `area-${slug}` as PageId])
) as Record<string, PageId>;

// Copy for each service. Benefits and process steps are written as
// "Label: description" and split on the first colon when rendered.
const SERVICES_DATA: Record<string, Service> = {
  'service-web-design': {
    id: 'service-web-design',
    title: 'Website Design & Development',
    headline: 'Your website is your storefront.',
    shortDesc: 'Custom business websites, designed from a blank canvas and hand-coded. Built to turn visitors into calls, enquiries and WhatsApp messages.',
    longDesc: 'If your site looks like a template, loads slowly on a phone, or hides the way to contact you, customers go to a competitor, in Surat or anywhere else they are searching. We design and hand-code lightweight websites that load fast and make your business look as established as it is.',
    iconName: 'LayoutTemplate',
    h1: 'Website Design Company in Surat',
    localGuide: {
      eyebrow: 'Website design in Surat',
      heading: 'A Surat website design company that builds for enquiries, not just looks.',
      intro: 'Surat has hundreds of web design companies, and most business owners we meet have already paid one of them for a site that looks fine and brings nothing in. We are a founder-led website design and development studio in Surat. Every site is planned around one question: when a customer finds you on Google, does the page make them call, WhatsApp or fill in the form?',
      sections: [
        {
          heading: 'What a website from a Surat web design company should include',
          paragraphs: [
            'A business website in Surat has to do three jobs. It has to be found when people search for what you sell, it has to look established enough that they trust you over the next result, and it has to make contacting you effortless on a phone. Most visitors arrive on mobile data, often on a mid-range Android phone, so speed is not optional.',
            'Every website we build includes a custom design, hand-written code instead of a heavy theme, a click-to-call button, a WhatsApp button with a pre-filled message, an enquiry form that reaches your inbox, SSL security, Google Search Console setup and the basic on-page SEO each page needs to rank: titles, descriptions, headings, structured data and image alt text.'
          ]
        },
        {
          heading: 'Website design cost in Surat',
          paragraphs: [
            'Our prices are published, so you know the number before the first call. A Launch website starts at ₹24,999 and is live in 5 days. Growth starts at ₹44,999 and takes 14 days. Scale starts at ₹74,999 and takes 21 days. An online store (Commerce) starts at ₹94,999 and takes 28 days. Hosting on fast cloud servers is included for standard business websites, and your domain and email stay in your name.',
            'You will find cheaper websites in Surat, sometimes for a few thousand rupees. Those are usually a template with your logo dropped in. The difference shows up later: slow pages, no enquiries, and a redesign within two years. Our full breakdown of what websites cost in Surat is in the guide linked below.'
          ]
        },
        {
          heading: 'Who we build websites for',
          paragraphs: [
            'Most of our clients are businesses where trust decides the sale: dental and medical clinics, CA firms and tax consultants, textile mills and traders, diamond and jewellery businesses, manufacturers and B2B suppliers, consultants and coaches. We have also built for clients in Sydney, Florida and other cities outside India, so the same standard applies whether your buyers are in Surat or overseas.',
            'One dental clinic we rebuilt went from 25 to 58 patients a day within two months of launch. A CA firm signed 34 new clients in three months from enquiries that came through Google. Both case studies are linked on this page.'
          ]
        },
        {
          heading: 'Why Surat businesses choose a founder-led studio',
          paragraphs: [
            'At a large agency, the person who sells you the website is rarely the person who builds it. At Mago Labs you work directly with Burhan Kapasi, the founder, from the first call to launch. You get one point of contact on WhatsApp, a clear timeline, and a design you approve before any code is written.',
            'Most projects run over WhatsApp and short video calls, so you never have to take half a day out to sit in a meeting, and you always know what is happening and what comes next.'
          ]
        }
      ],
      areas: SURAT_AREAS,
      guides: [
        { slug: 'how-much-does-a-website-cost-in-surat-2026-guide', label: 'How much does a website cost in Surat? (2026 guide)' },
        { slug: 'how-to-choose-a-website-design-company-in-surat', label: 'How to choose a website design company in Surat' },
        { slug: 'website-for-textile-business-surat', label: 'Website for a textile business in Surat' },
        { slug: 'website-for-diamond-jewellery-business-surat', label: 'Website for diamond and jewellery businesses in Surat' },
        { slug: 'signs-your-business-website-needs-a-redesign', label: '12 signs your business website needs a redesign' }
      ]
    },
    benefits: [
      'Custom code: No pre-made themes or page builders slowing the site down.',
      'Works on every screen: Tested on iPhones, Android phones, tablets and wide desktop monitors.',
      'Landing pages for ads: Single-goal pages that make your Google and Facebook ad spend go further.',
      'Easy to update: Change text, prices and photos yourself, without calling a developer.',
      'Secure by design: None of the plug-in vulnerabilities that template sites carry.'
    ],
    features: [
      'Custom design',
      'Mobile-first code',
      'Speed optimisation',
      'Lead capture forms',
      'WhatsApp and click-to-call',
      'Domain and email setup',
      'SSL security',
      'Search Console setup'
    ],
    process: [
      'Strategy: We learn who your buyers are and plan the pages around them.',
      'Design: Type, colour and layout made for your business. You approve it before we build.',
      'Development: The approved design is hand-coded into a fast, responsive website.',
      'Testing: Links, forms and layouts checked across Safari, Chrome and Firefox.',
      'Launch: We connect your domain, switch on security and submit the site to Google.'
    ],
    faqs: [
      {
        question: 'How much does website design cost in Surat?',
        answer: 'Our websites start at ₹24,999 for a Launch site, ₹44,999 for Growth, ₹74,999 for Scale and ₹94,999 for an online store. Every price is published on our pricing page, and hosting is included for standard business websites.'
      },
      {
        question: 'Do you only work with businesses in Surat?',
        answer: 'No. We are based in Surat and most of our clients are in Surat and the rest of Gujarat, but we also build websites for businesses across India and overseas, including Australia and the USA.'
      },
      {
        question: 'Do you use WordPress templates or themes?',
        answer: 'Never. Templates carry code you will never use, which slows the site down, and they make you look like fifty other businesses. Every page we build starts from a blank canvas.'
      },
      {
        question: 'Can I update the text and photos myself?',
        answer: 'Yes. We set up simple controls so that changing a service, a photo or a phone number takes a few clicks.'
      },
      {
        question: 'How long does a custom website take?',
        answer: 'It depends on the package. A Launch website is live in 5 days, Growth in 14 days, Scale in 21 days, and an online store in 28 days.'
      },
      {
        question: 'Do you help with hosting and domains?',
        answer: 'Yes. Hosting on fast, secure cloud servers is included at no cost for standard business websites. We also help you register your domain and set up professional email, all in your name.'
      }
    ]
  },
  'service-seo': {
    id: 'service-seo',
    title: 'Search Engine Optimization (SEO)',
    headline: 'Rank for the searches that turn into calls.',
    shortDesc: 'SEO aimed at people who are ready to buy. We tune your site structure, speed and content for the searches that bring enquiries.',
    longDesc: 'A lot of SEO is sold on rankings for phrases nobody searches when they are ready to buy. We do the opposite. We find the exact words your patients, clients and customers in Surat and nearby use when they are ready to call, and we build your site to rank for those.',
    iconName: 'Search',
    h1: 'SEO Company in Surat',
    localGuide: {
      eyebrow: 'SEO in Surat',
      heading: 'Local SEO for Surat businesses, measured in enquiries.',
      intro: 'When someone in Surat searches "CA near me", "dentist in Adajan" or "fabric manufacturer in Surat", Google shows three businesses on the map and around ten websites below it. Almost every enquiry goes to those. Our SEO work has one goal: getting your business into those positions for the searches that lead to a call, and keeping it there.',
      sections: [
        {
          heading: 'What our SEO services in Surat cover',
          paragraphs: [
            'Local SEO in Surat comes down to three things working together. Your website has to be technically sound and clearly about the right service in the right city. Your Google Business Profile has to be complete, active and well reviewed. And other trusted sites, such as directories, local listings and industry pages, have to mention your business with the same name, address and phone number.',
            'We handle all three. That means keyword research for real Surat buyer searches, page titles and headings rewritten around those searches, service and area pages where they are genuinely useful, structured data, site speed, internal linking, Google Business Profile optimisation and consistent citations on the directories Google already trusts for local results.'
          ]
        },
        {
          heading: 'How we choose keywords for Surat businesses',
          paragraphs: [
            'Ranking for a phrase nobody searches is worthless. Before any work starts, we look at what your customers type, how many people type it, and who is ranking today. A textile trader and a dental clinic need completely different keyword plans, even if both are in Surat.',
            'We separate searches that lead to a call ("SEO company in Surat", "skin clinic in Vesu") from searches that are only research ("what is SEO"). The first kind goes on your service pages. The second kind is best answered with helpful guides that build trust and link back to those pages.'
          ]
        },
        {
          heading: 'Google Maps and the local pack',
          paragraphs: [
            'For most local searches, the map results get more clicks than the websites below them. Your position there depends on how relevant your Google Business Profile is, how close you are to the person searching, and how prominent your business looks: reviews, photos, activity and mentions elsewhere on the web.',
            'We set the right primary and secondary categories, write a description that matches what people search, add services and photos, set up a simple way to ask customers for reviews, and keep the profile active with regular posts. Our separate Google Business Profile service covers this in more depth.'
          ]
        },
        {
          heading: 'What results to expect, and when',
          paragraphs: [
            'Technical fixes and Google Business Profile work often improve local visibility within 4 to 6 weeks. Competitive phrases like "website design company in Surat" usually take 3 to 6 months of steady work. Anyone promising a guaranteed number one ranking in Surat is guessing.',
            'You get a plain-English monthly report with the searches you now appear for, clicks and calls from Google, and what we are working on next. Search Console and analytics stay in your name, so you can always check the numbers yourself.'
          ]
        }
      ],
      areas: SURAT_AREAS,
      guides: [
        { slug: 'how-to-choose-seo-company-in-surat', label: 'How to choose an SEO company in Surat (without getting burned)' },
        { slug: 'how-to-rank-on-google-maps-in-surat', label: 'How to rank your business on Google Maps in Surat' },
        { slug: 'why-is-my-business-not-showing-on-google-maps', label: 'Why is my business not showing on Google Maps?' },
        { slug: 'local-seo-in-2026-the-complete-guide-for-small-businesses-to-rank-higher-on-google', label: 'Local SEO in 2026: the complete guide' },
        { slug: 'google-ads-vs-seo-for-small-business', label: 'Google Ads vs SEO: which should a small business start with?' }
      ]
    },
    benefits: [
      'Local buyer keywords: Terms like "CA firm in Surat" or "dentist near me" that lead straight to calls.',
      'Technical fixes: Broken links, crawl problems and anything else stopping Google from reading your site.',
      'Schema markup: Structured data that tells search engines exactly who you are and what you offer.',
      'Image optimisation: Compressed files and proper alt text, so pages load fast and images can rank too.',
      'Content structure: Useful, well-organised pages that answer what people are searching for.'
    ],
    features: [
      'Keyword research',
      'Competitor review',
      'Titles and meta tags',
      'Site speed optimisation',
      'Schema markup',
      'Clean URL structure',
      'Link strategy',
      'Search Console and analytics setup'
    ],
    process: [
      'Keyword mapping: Finding the terms with real search volume and real buying intent.',
      'Technical clean-up: Fixing broken links, rewriting headings and improving load speed.',
      'Schema markup: Adding structured data so your listing stands out in results.',
      'Internal linking: Connecting pages so search engines can reach all of them.',
      'Monitor and refine: Watching Search Console and adjusting based on what the data shows.'
    ],
    faqs: [
      {
        question: 'Why hire a local SEO company in Surat?',
        answer: 'A Surat-based team knows how people here search, which areas and industries are competitive, and which local directories Google trusts. That matters most for Google Maps results, where being relevant to Surat decides who gets the call.'
      },
      {
        question: 'How much do SEO services cost in Surat?',
        answer: 'SEO is priced per client, based on how competitive your keywords are and how much work your website and Google Business Profile need. After a free audit, you get a clear monthly fee and a written list of what it covers.'
      },
      {
        question: 'How long before SEO shows results?',
        answer: 'SEO builds over time. Technical fixes and Google Business Profile work can improve local visibility within 4 to 6 weeks. Competitive page-one keywords usually take 3 to 6 months of steady work.'
      },
      {
        question: 'Do you guarantee a number one ranking?',
        answer: 'No, and nobody honestly can. Google changes its rankings constantly. What we do guarantee is that the technical, local and content work is done properly, which is what consistently beats competitors who skip it.'
      },
      {
        question: 'What is the difference between on-page and technical SEO?',
        answer: 'On-page SEO is what your visitors see: text, headings and images. Technical SEO is what search engines see: load speed, sitemaps, redirects and structured data.'
      },
      {
        question: 'Do you offer page speed optimisation in Surat?',
        answer: 'Yes. We test your site with Google PageSpeed Insights and Core Web Vitals, then compress images, remove heavy scripts and plugins, and fix whatever slows your pages on a phone. It is part of our SEO work, and we can also do it as a one-off fix.'
      }
    ]
  },
  'service-gbp': {
    id: 'service-gbp',
    title: 'Google Business Profile (GBP)',
    h1: 'Google Business Profile Optimisation in Surat',
    headline: 'Be one of the three businesses people see.',
    shortDesc: 'Get your business onto Google Maps properly. We set up, verify and optimise your profile so you show up when people nearby search for what you do.',
    longDesc: 'If you run a clinic, a firm, a factory or a restaurant in Surat, your Google Maps profile is one of the most valuable things you own online. When someone nearby searches for your service, Google shows a map with three businesses, and most people choose from those three. We optimise your profile to earn one of those places and turn it into calls and visits.',
    iconName: 'MapPin',
    benefits: [
      'Top-three visibility: Categories, services and details tuned to move you towards the top three map results.',
      'More reviews: A direct review link and simple message templates that make it easy for happy customers to rate you.',
      'Consistent details: Your name, address and phone number matched across every directory, which Google relies on to trust a business.',
      'Regular posts: Updates and offers that keep your profile active and informative.',
      'Better photos: Organised images of your premises and work, so people trust what they see.'
    ],
    features: [
      'Profile setup and claiming',
      'Map optimisation',
      'Review QR code',
      'Directory citations',
      'Service and product catalogue',
      'Photo optimisation',
      'Competitor map review',
      'Call and click reports'
    ],
    process: [
      'Profile audit: Reviewing your categories, hours and address, and finding what is holding you back.',
      'Fixing your details: Correcting inconsistencies in your address and phone number across the web.',
      'Service catalogue: Listing everything you offer in the words people search for.',
      'Review system: A simple routine your team can follow to collect genuine reviews.',
      'Posting: Publishing regular updates so the profile stays active.'
    ],
    faqs: [
      {
        question: 'Why is my business not showing on Google Maps?',
        answer: 'Usually it is the wrong business category, an incomplete profile, too few listings elsewhere, or a name, address and phone number that do not match across the web. These are the things we fix.'
      },
      {
        question: 'Do reviews really affect my ranking?',
        answer: 'Yes, a lot. Google looks at how many reviews you have, your average rating, how recent they are and the words customers use in them.'
      },
      {
        question: 'What is a citation?',
        answer: 'Any mention of your business name, address and phone number on another website. Google uses citations to confirm that your business is real and located where your map pin says.'
      }
    ]
  },
  'service-copywriting': {
    id: 'service-copywriting',
    title: 'Conversion Copywriting',
    h1: 'Website Copywriting Services in Surat',
    headline: 'Most websites are let down by their words.',
    shortDesc: 'Clear, human-written copy for your website, service pages and landing pages. Written to connect with buyers and move them to act.',
    longDesc: 'The copy on most business websites is either dry and stiff, or full of phrases like "revolutionize" and "seamless" that every reader has learned to skip. We write the way a trusted advisor talks: plainly, about how you solve the customer\'s problem and why they should choose you.',
    iconName: 'PenTool',
    benefits: [
      'Headlines that hold attention: Opening lines that tell a visitor they are in the right place within three seconds.',
      'A human voice: Plain, confident sentences in place of jargon.',
      'A logical flow: Services presented in the order a buyer needs to make a decision.',
      'Natural calls to action: Buttons and prompts that invite, not push.',
      'Search-friendly: The phrases people search for, worked in without sounding forced.'
    ],
    features: [
      'Buyer research',
      'Headline writing',
      'Service page copy',
      'About and founder stories',
      'FAQ writing',
      'Calls to action',
      'SEO titles and descriptions',
      'Proofreading and formatting'
    ],
    process: [
      'Customer research: Learning what your buyers care about and what holds them back.',
      'Headlines: Writing the opening lines that decide whether a visitor stays.',
      'First draft: The full site written in one clear, consistent voice.',
      'Review: Going through the draft with you and refining the details.',
      'Layout: Placing the copy on the page so it is easy to scan and read.'
    ],
    faqs: [
      {
        question: 'Why not just use ChatGPT for my website text?',
        answer: 'AI tools fall back on the same patterns and the same empty adjectives. Your customers have read those phrases on a dozen other sites and they stop trusting them. Human copy stands out because it is specific to your business and your buyers.'
      },
      {
        question: 'Do you write page titles and search descriptions too?',
        answer: 'Yes. Every page comes with its SEO title, meta description, image alt text and button labels.'
      },
      {
        question: 'Can you rewrite my existing website copy?',
        answer: 'Yes. We turn long, hard-to-read pages into clear, scannable text that leads the reader to act.'
      }
    ]
  },
  'service-social-media': {
    id: 'service-social-media',
    title: 'Social Media Management',
    headline: 'Your social pages are the first thing people check.',
    shortDesc: 'Instagram, Facebook and LinkedIn managed for you. Content planned, designed, written and posted on schedule, in a voice that sounds like your business.',
    longDesc: 'Before someone calls you, they look you up. A page that has not posted in months, or one full of random stock images, makes even a strong business look closed or careless. We plan a month of content around what your customers want to know, design it in your brand, write it in plain words, and post it on time, so your pages look as active and trustworthy as your business is.',
    iconName: 'Share2',
    benefits: [
      'Consistent posting: A planned calendar, so your pages never go quiet for weeks at a time.',
      'Designed in your brand: Your colours, fonts and logo on every post, so people recognise you at a glance.',
      'Written by a person: Captions that sound like you, not like every other page using the same AI phrases.',
      'Content with a purpose: Posts that answer real customer questions, show your work and move people towards an enquiry.',
      'A clear monthly report: What was posted, what people engaged with, and what we will change next month.'
    ],
    features: [
      'Monthly content calendar',
      'Post and carousel design',
      'Reels editing',
      'Caption and hashtag writing',
      'Scheduling and posting',
      'Profile and bio set-up',
      'Brand style kit',
      'Monthly performance report'
    ],
    process: [
      'Discovery: Learning your business, your customers and the pages you admire.',
      'Brand kit: Setting up your colours, fonts and post templates so every post looks like you.',
      'Content plan: A month of posts planned and shared with you for approval.',
      'Create and post: Posts designed, written and published on schedule.',
      'Review: A monthly report and a short call to decide what to do more of.'
    ],
    faqs: [
      {
        question: 'Which platforms do you manage?',
        answer: 'Instagram, Facebook and LinkedIn. We recommend the ones your customers actually use, rather than spreading thin across every app.'
      },
      {
        question: 'Do I get to approve posts before they go live?',
        answer: 'Yes. You see the month\'s plan before anything is posted, and nothing goes live without your go-ahead.'
      },
      {
        question: 'Do I need to send you photos and videos?',
        answer: 'Real photos of your work, team and premises always perform best, so we will ask for them. We guide you on what to capture with your phone, and we edit it into finished posts and reels.'
      },
      {
        question: 'How much does it cost?',
        answer: 'It depends on the platforms and how many posts and reels you need each month. Tell us what you have in mind and we will send a clear monthly price.'
      }
    ],
    ctaLabel: 'Talk to us about pricing',
    whatsappText: 'Hi Mago Labs, I would like to talk about social media management for my business.',
    howWeWork: 'Every post planned with you and approved before it goes live. Direct access to Burhan Kapasi, the founder. A plain-English report every month.',
    pricingNote: 'Priced per client, based on your platforms and how much content you need each month. No hidden extras.'
  },
  'service-lead-generation': {
    id: 'service-lead-generation',
    title: 'Lead Generation',
    headline: 'A full pipeline beats waiting for the phone to ring.',
    shortDesc: 'We find the businesses most likely to buy from you, verify the right person to speak to, and reach them with a message worth replying to. Then we make sure every enquiry is captured and followed up.',
    longDesc: 'Most businesses rely on referrals and hope. When those slow down, so does the business. We research the companies that match your best customers, find the actual decision maker at each one, and write personal outreach that references something real about them. On your side, we set up the landing pages and forms that turn interest into a proper enquiry, so no lead slips through.',
    iconName: 'Target',
    benefits: [
      'Researched, not scraped: Every prospect checked by hand against your ideal customer, with the reason they are a fit.',
      'The right person: Named decision makers with verified contact details, not a generic info@ inbox.',
      'Personal outreach: Messages written for each prospect, in your voice, that read like they came from you.',
      'Nothing slips through: Landing pages, forms and alerts set up so every enquiry reaches you straight away.',
      'Clear tracking: A simple sheet showing who was contacted, who replied and what happens next.'
    ],
    features: [
      'Ideal customer profile',
      'Prospect research',
      'Decision maker contacts',
      'Contact verification',
      'Personalised outreach copy',
      'Follow-up sequences',
      'Landing page and forms',
      'Lead tracking sheet'
    ],
    process: [
      'Ideal customer: Defining exactly who you want to win, using your best existing clients.',
      'Research: Building a list of matching businesses and the decision maker at each one.',
      'Verify: Checking every contact so messages reach real people.',
      'Outreach: Personal first messages and polite follow-ups, approved by you.',
      'Hand over and refine: Replies passed to you quickly, and the targeting sharpened every month.'
    ],
    faqs: [
      {
        question: 'Do you buy or rent email lists?',
        answer: 'No. Bought lists are out of date, full of the wrong people and damage your email reputation. Every prospect we find is researched individually.'
      },
      {
        question: 'Who sends the messages?',
        answer: 'Usually they go out from your own email or LinkedIn, so replies come straight to you and the relationship stays yours. We write them and can manage the sending if you prefer.'
      },
      {
        question: 'Do you guarantee a number of sales?',
        answer: 'No one can honestly promise sales, because closing depends on your offer and your follow-up. What we commit to is the work: well-researched prospects, verified contacts and outreach done properly and on schedule.'
      },
      {
        question: 'How much does it cost?',
        answer: 'It depends on your market and how many prospects you want reached each month. Tell us who your ideal customer is and we will send a clear price.'
      }
    ],
    ctaLabel: 'Talk to us about pricing',
    whatsappText: 'Hi Mago Labs, I would like to talk about lead generation for my business.',
    howWeWork: 'Every list researched by a person, never bought. Outreach approved by you before it is sent. Direct access to Burhan Kapasi, the founder.',
    pricingNote: 'Priced per client, based on your market and how many prospects you want reached each month.'
  },
  'service-paid-ads': {
    id: 'service-paid-ads',
    title: 'Paid Ads (Meta and Google)',
    headline: 'Ads should bring enquiries, not just likes.',
    shortDesc: 'Facebook, Instagram and Google ads planned, set up and managed around one goal: more calls, forms and WhatsApp messages from the right people.',
    longDesc: 'It is easy to spend money on ads and get clicks, likes and nothing else. The difference is in the setup: who you target, what the ad says, where it sends people and whether the tracking is honest. We build each campaign around enquiries, send traffic to a page made to convert, track every call and form properly, and report on cost per enquiry in plain words.',
    iconName: 'Megaphone',
    benefits: [
      'Built around enquiries: Campaigns optimised for calls, forms and WhatsApp messages, not vanity numbers.',
      'Honest tracking: Pixel, conversion and call tracking set up properly, so the numbers you see are real.',
      'Ads people stop for: Ad copy and creative made for your customers, tested against each other.',
      'Pages that convert: Landing pages built to turn a click into an enquiry, which is where most ad budgets leak.',
      'Clear reporting: What you spent, what it brought in and what we are changing, every month.'
    ],
    features: [
      'Meta Ads (Facebook and Instagram)',
      'Google Search Ads',
      'Audience and keyword research',
      'Ad copy and creative',
      'Landing page',
      'Pixel and conversion tracking',
      'Ongoing optimisation',
      'Monthly performance report'
    ],
    process: [
      'Goals and budget: Agreeing what an enquiry is worth to you and how much to test with.',
      'Tracking: Setting up conversion tracking before a single rupee is spent.',
      'Build: Audiences, keywords, ads and the landing page, approved by you.',
      'Launch and test: Running the campaigns and testing ads against each other.',
      'Optimise and report: Cutting what does not work, scaling what does, and reporting monthly.'
    ],
    faqs: [
      {
        question: 'Should I run Meta ads or Google ads?',
        answer: 'Google Search reaches people already looking for what you sell. Meta (Facebook and Instagram) reaches people who match your customer but are not searching yet. Many businesses need one more than the other, and we will tell you which suits yours.'
      },
      {
        question: 'Is the ad budget included in your fee?',
        answer: 'No. Your ad budget is paid directly to Meta or Google from your own account, so you always see exactly what was spent. Our fee covers setting up and managing the campaigns.'
      },
      {
        question: 'How soon will I see results?',
        answer: 'Ads start getting clicks within days. The first few weeks are for testing, and campaigns usually improve over the first one to two months as we learn what works.'
      },
      {
        question: 'How much does it cost?',
        answer: 'It depends on the platforms, the number of campaigns and your budget. Tell us your goals and we will send a clear monthly management fee.'
      }
    ],
    ctaLabel: 'Talk to us about pricing',
    whatsappText: 'Hi Mago Labs, I would like to talk about running Meta or Google ads for my business.',
    howWeWork: 'Ad budget paid directly to Meta or Google, so you see every rupee. Ad accounts set up in your name. Direct access to Burhan Kapasi, the founder.',
    pricingNote: 'Priced per client: a monthly management fee based on your platforms and campaigns. Ad budget is separate and paid by you directly to Meta or Google.'
  }
};

export default function ServiceDetail({ serviceId, onPageChange, onOpenCaseStudy, onOpenPost }: ServiceDetailProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const data = SERVICES_DATA[serviceId];
  const relatedWork = (RELATED_WORK[serviceId] ?? [])
    .map((id) => getCaseStudyById(id))
    .filter((cs): cs is NonNullable<typeof cs> => Boolean(cs));

  if (!data) {
    return (
      <div className="pt-40 pb-20 text-center font-sans">
        <h2 className="text-xl font-bold">Service Not Found</h2>
        <button onClick={() => onPageChange('services')} className="mt-4 text-neutral-900 hover:underline">
          Return to Services Overview
        </button>
      </div>
    );
  }

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const serviceSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': data.h1 ?? data.title,
      'serviceType': data.title,
      'url': `https://www.magolabs.in${getPathFromPage(serviceId)}`,
      'provider': { '@id': 'https://www.magolabs.in/#localbusiness' },
      'areaServed': data.localGuide
        ? [{ '@type': 'City', 'name': 'Surat' }, { '@type': 'Country', 'name': 'India' }]
        : { '@type': 'Country', 'name': 'India' },
      'description': data.shortDesc
    },
    ...(data.faqs && data.faqs.length > 0
      ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': data.faqs.map((faq) => ({
            '@type': 'Question',
            'name': faq.question,
            'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer }
          }))
        }]
      : [])
  ];

  return (
    <>
      <SEO path={`services/${data.id}`} schemas={serviceSchemas} />

      {/* Top-of-page reading progress bar */}
      <ReadingProgress />

      {/* Hero Header */}
      <section id="service-detail-hero" className="page-hero relative pt-32 pb-20 md:pt-40 md:pb-28 bg-white overflow-hidden font-sans border-b border-neutral-200/50">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs
              onPageChange={onPageChange}
              items={[
                { label: 'Home', page: 'home' },
                { label: 'Services', page: 'services' },
                { label: data.title, path: getPathFromPage(serviceId) },
              ]}
            />
          </div>
          <m.button
            whileHover={{ scale: 1.03, x: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPageChange('services')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 mb-8 transition-all group cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            All services
          </m.button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow">Service</span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]">
                {data.h1 ?? data.title}
              </h1>
              <p className="text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed">
                {data.shortDesc}
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <m.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (data.pricingNote) {
                      window.history.pushState({}, '', `/contact?package=${encodeURIComponent(data.title)}`);
                    }
                    onPageChange('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-brand hover:bg-brand-deep px-6 py-3.5 text-sm font-bold text-ink transition-all cursor-pointer"
                >
                  {data.ctaLabel ?? 'Get a free website audit'}
                </m.button>
                <m.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://wa.me/919099245605?text=${encodeURIComponent(data.whatsappText ?? 'Hi Mago Labs, I would like to discuss my website.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 hover:bg-neutral-50 px-6 py-3.5 text-sm font-bold text-neutral-800 transition-all cursor-pointer"
                >
                  <WhatsAppLogo className="h-4 w-4 text-emerald-600" />
                  Chat on WhatsApp
                </m.a>
              </div>
              {data.pricingNote && (
                <p className="flex items-start gap-2 text-sm text-neutral-600 max-w-xl">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-brand" aria-hidden="true" />
                  <span><strong className="font-semibold text-neutral-900">Pricing: </strong>{data.pricingNote}</span>
                </p>
              )}
            </div>

            <div className="lg:col-span-5 bg-neutral-50 rounded-2xl p-8 border border-neutral-100 space-y-6 self-center">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-1.5">
                What&rsquo;s included
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-3">
                {data.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 bg-brand" aria-hidden="true" />
                    <span className="text-xs sm:text-sm text-neutral-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Copy & Benefits */}
      <section id="service-benefits" className="py-24 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Long Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">Why it matters</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight">
                {data.headline}
              </h2>
              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
                {data.longDesc}
              </p>
              <div className="border-l-2 border-brand pl-6 space-y-2">
                <h3 className="font-semibold text-neutral-900 text-sm uppercase tracking-wider">
                  How we work
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {data.howWeWork ?? 'Regular updates. Direct access to Burhan Kapasi, the founder. Clean code. Hosting included, and no markup on your domain.'}
                </p>
              </div>
            </div>

            {/* Benefits Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">What you get</span>
              <h3 className="text-xl font-bold text-neutral-900">What this does for your business</h3>
              <div className="space-y-5">
                {data.benefits.map((bn, idx) => {
                  const parts = bn.split(':');
                  const header = parts[0];
                  const desc = parts.slice(1).join(':');
                  return (
                    <div key={idx} className="border-t border-neutral-300 pt-4 space-y-1">
                      <h4 className="font-display text-lg font-semibold tracking-tight text-neutral-900">{header}</h4>
                      <p className="text-base text-neutral-600 leading-relaxed">{desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local guide: the longer, Surat-specific copy for services that compete on "in Surat" searches */}
      {data.localGuide && (
        <section id="service-local" className="py-24 bg-neutral-50 font-sans border-t border-neutral-200/50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-4">
              <span className="eyebrow">{data.localGuide.eyebrow}</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 leading-tight">{data.localGuide.heading}</h2>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">{data.localGuide.intro}</p>
            </div>

            {data.localGuide.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900">{section.heading}</h3>
                {section.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-neutral-600 text-sm sm:text-base leading-relaxed">{para}</p>
                ))}
              </div>
            ))}

            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900">Areas we work with in and around Surat</h3>
              <ul className="flex flex-wrap gap-2">
                {data.localGuide.areas.map((area) => {
                  const areaPage = AREA_PAGE_BY_NAME[area];
                  return areaPage ? (
                    <li key={area}>
                      <PageLink
                        page={areaPage}
                        onNavigate={() => onPageChange(areaPage)}
                        className="inline-block rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs sm:text-sm font-medium text-neutral-900 hover:border-neutral-900 transition-colors cursor-pointer"
                      >
                        {area}
                      </PageLink>
                    </li>
                  ) : (
                    <li key={area} className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs sm:text-sm text-neutral-700">{area}</li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900">Guides worth reading first</h3>
              <ul className="space-y-2">
                {data.localGuide.guides.map((guide) => (
                  <li key={guide.slug}>
                    <PageLink
                      href={getInsightDetailPath(guide.slug)}
                      onNavigate={() => (onOpenPost ? onOpenPost(guide.slug) : window.location.assign(getInsightDetailPath(guide.slug)))}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-neutral-900 underline decoration-brand decoration-2 underline-offset-4 hover:decoration-neutral-900"
                    >
                      {guide.label} <ArrowRight className="h-3.5 w-3.5" />
                    </PageLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <m.section 
        id="service-process" 
        className="py-24 bg-neutral-950 text-white font-sans overflow-hidden"
        initial={{ opacity: 0, y: 35, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="eyebrow eyebrow-on-dark">How it works</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Five steps, in order.</h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              You always know what is happening now and what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {data.process.map((p, idx) => {
              const parts = p.split(':');
              const header = parts[0];
              const desc = parts.slice(1).join(':');
              return (
                <div key={idx} className="border-t border-white/15 pt-6 space-y-3">
                  <div className="h-8 w-8 rounded-full bg-neutral-950 border border-brand/30 flex items-center justify-center text-xs font-bold text-brand">
                    {idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{header}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </m.section>

      {/* Related Work: real proof this service was actually delivered, not just pitched */}
      {relatedWork.length > 0 && (
        <section id="service-related-work" className="py-24 bg-neutral-50 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="eyebrow">Related work</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">Done for businesses like yours.</h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedWork.map((cs) => (
                <PageLink
                  key={cs.id}
                  href={getWorkDetailPath(cs.id)}
                  onNavigate={() => onOpenCaseStudy(cs.id)}
                  className="group block text-left cursor-pointer"
                >
                  <span className="block overflow-hidden rounded-[22px] ring-1 ring-black/10">
                    <img
                      src={cs.screenshotUrl ?? `/screenshots/${cs.id}.webp`}
                      alt={`${cs.clientName} website`}
                      width={900}
                      height={422}
                      loading="lazy"
                      className="block aspect-[1920/900] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-5 block font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">{cs.industry}</span>
                  <span className="mt-1 block font-display text-2xl font-semibold tracking-tight text-neutral-950">{cs.clientName}</span>
                  <span className="mt-2 block text-base leading-relaxed text-neutral-600">{cs.outcome}</span>
                </PageLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Specific FAQ */}
      <section id="service-faq" className="pt-8 pb-24 bg-neutral-50 font-sans">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-4">
            <span className="eyebrow">Questions</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">Straight answers about {data.title}</h2>
          </div>

          <div className="border-t border-neutral-300">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border-b border-neutral-300">
                  <button
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-semibold text-neutral-900 text-base sm:text-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <Minus className="h-5 w-5 text-neutral-500" /> : <Plus className="h-5 w-5 text-neutral-500" />}
                  </button>
                  {/* Always in the markup (collapsed with CSS) so search engines can read every answer */}
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-neutral-600 text-base leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
