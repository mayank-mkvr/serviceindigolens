export type PackageId = 'starter' | 'standard' | 'full-funnel' | 'white-label';

export type ClientNicheId =
  | 'd2c'
  | 'coaches'
  | 'saas'
  | 'creators'
  | 'local'
  | 'agency';

export type ShowcaseFilter = 'all' | 'd2c' | 'coaches-creators' | 'saas' | 'local';

export interface AdPackage {
  id: PackageId;
  tierLabel: string;
  name: string;
  shortLabel: string;
  priceInr: number;
  billing: 'one-time' | 'monthly';
  tagline: string;
  turnaround: string;
  durationSpec: string;
  featured?: boolean;
  includesDualRatio?: boolean;
  deliverables: string[];
  bestFor: string;
}

export interface TargetClient {
  id: Exclude<ClientNicheId, 'agency'>;
  number: string;
  name: string;
  ctaLabel: string;
  summary: string;
  deliverableExample: string;
  recommendedPackageId: PackageId;
}

export interface CommercialSample {
  id: string;
  title: string;
  brandType: string;
  filterKey: Exclude<ShowcaseFilter, 'all'>;
  nicheId: Exclude<ClientNicheId, 'agency'>;
  recommendedPackageId: PackageId;
  duration: string;
  aspectRatio: string;
  imageUrl: string;
  imageAlt: string;
  outcomeNote: string;
  storyboard: {
    hook: string;
    body: string;
    cta: string;
    deliverablesIncluded: string;
  };
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  timeframe: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_VISUAL = {
  imageUrl: '/src/assets/images/hero_commercial_studio_1796831790754.jpg',
  imageAlt:
    'Sunlit commercial production studio framing a luxury skincare bottle on travertine stone with warm alabaster walls and burgundy drapery',
};

export const STUDIO_METRICS = [
  {
    value: '48–72 hrs',
    label: 'First Cut Turnaround',
    detail: 'From brief submission to ready-to-run video',
  },
  {
    value: '15–39 sec',
    label: 'High-Retention Formats',
    detail: 'Paced for Meta Reels, Shorts & YouTube',
  },
  {
    value: '9:16 & 16:9',
    label: 'Platform-Ready Exports',
    detail: 'Crisp captions, voiceover & mastered audio',
  },
  {
    value: '100% Owned',
    label: 'Full Commercial Rights',
    detail: 'Run paid ads forever with zero royalties',
  },
];

export const PACKAGES: AdPackage[] = [
  {
    id: 'starter',
    tierLabel: 'Package 01',
    name: 'Starter Ad',
    shortLabel: 'Starter',
    priceInr: 2999,
    billing: 'one-time',
    tagline: '1 AI-generated commercial (15–39 sec) ready to launch on Meta, Reels, or YouTube.',
    turnaround: '48 hours',
    durationSpec: '15–39 sec',
    deliverables: [
      '1 AI-generated commercial (15–39 sec)',
      'Studio voiceover & licensed background score',
      'Clean burnt-in captions styled for retention',
      'Choice of 9:16 vertical or 16:9 landscape export',
      'Full paid-ad commercial usage rights',
    ],
    bestFor: 'First-time ad tests, local businesses & creator promos',
  },
  {
    id: 'standard',
    tierLabel: 'Package 02',
    name: 'Standard Ad',
    shortLabel: 'Standard',
    priceInr: 5999,
    billing: 'one-time',
    tagline: '1 complete commercial backed by direct-response scriptwriting and 2 revision rounds.',
    turnaround: '48–72 hours',
    durationSpec: '15–39 sec',
    deliverables: [
      '1 AI-generated commercial (15–39 sec)',
      'Custom direct-response hook & scriptwriting',
      '2 structured revision rounds included',
      'Voiceover, sound design & branded end-card',
      'Delivered in 9:16 or 16:9 HD master',
    ],
    bestFor: 'Coaches, SaaS launches & single hero product offers',
  },
  {
    id: 'full-funnel',
    tierLabel: 'Package 03 · Most Popular',
    name: 'Full Funnel Pack',
    shortLabel: 'Full Funnel',
    priceInr: 14999,
    billing: 'one-time',
    tagline: '3 distinct ad variations with scroll-stopping hooks, headlines, copy, and full scripts.',
    turnaround: '3–4 business days',
    durationSpec: '3 × 15–39 sec',
    featured: true,
    includesDualRatio: true,
    deliverables: [
      '3 unique AI commercial variations for A/B testing',
      'Conversion scriptwriting for top, mid & bottom funnel',
      'High-CTR ad headlines & primary Meta/Google copy',
      '2 revision rounds across your ad suite',
      'Both 9:16 vertical and 16:9 horizontal masters included',
    ],
    bestFor: 'Shopify & D2C brands scaling paid acquisition',
  },
  {
    id: 'white-label',
    tierLabel: 'Package 04 · For Agencies',
    name: 'White Label',
    shortLabel: 'White Label',
    priceInr: 24999,
    billing: 'monthly',
    tagline: 'A reliable monthly bundle of 5 unbranded AI ads built specifically for marketing agencies.',
    turnaround: 'Priority 48h queue',
    durationSpec: '5 ads / month',
    deliverables: [
      'Bundle of 5 AI commercials every month',
      '100% white-label delivery with NDA protection',
      'Custom script & angle ideation per client account',
      'Dedicated producer channel & priority turnaround',
      'Flexible rollover across multiple agency clients',
    ],
    bestFor: 'Performance agencies & media buyers serving 3+ clients',
  },
];

export const TARGET_CLIENTS: TargetClient[] = [
  {
    id: 'd2c',
    number: '01.',
    name: 'Shopify & D2C Brands',
    ctaLabel: 'Start D2C Brief',
    summary:
      'Turn product photos and offers into cinematic studio spots and multi-hook Meta Reels ads without booking a physical shoot or models.',
    deliverableExample: 'Product hero commercials, problem-solution hooks & retargeting cuts',
    recommendedPackageId: 'full-funnel',
  },
  {
    id: 'coaches',
    number: '02.',
    name: 'Coaches & Course Creators',
    ctaLabel: 'Start Coach Brief',
    summary:
      'Lower your webinar and workshop registration costs with crisp authority commercials, student outcome visuals, and scripted VSL openers.',
    deliverableExample: 'Webinar invite ads, cohort launch spots & authority story hooks',
    recommendedPackageId: 'standard',
  },
  {
    id: 'saas',
    number: '03.',
    name: 'SaaS Startups',
    ctaLabel: 'Start SaaS Brief',
    summary:
      'Explain complex software clearly in under 35 seconds with clean visual storytelling built for LinkedIn feeds, YouTube pre-roll, and launch days.',
    deliverableExample: 'Feature launch commercials, founder-free explainers & demo-booking ads',
    recommendedPackageId: 'standard',
  },
  {
    id: 'creators',
    number: '04.',
    name: 'YouTubers & Creators',
    ctaLabel: 'Start Creator Brief',
    summary:
      'Keep your channel and brand drops looking cinematic with high-retention trailers, merch commercials, and vertical sponsor cuts.',
    deliverableExample: 'Merch drop teasers, channel trailers & newsletter growth promos',
    recommendedPackageId: 'starter',
  },
  {
    id: 'local',
    number: '05.',
    name: 'Local Businesses Going Digital',
    ctaLabel: 'Start Local Ad Brief',
    summary:
      'Give clinics, cafes, gyms, salons, and real estate teams agency-grade commercials priced for local ad budgets—ready in 48 hours.',
    deliverableExample: 'Geo-targeted Instagram Reels ads & WhatsApp lead-gen commercials',
    recommendedPackageId: 'starter',
  },
];

export const SHOWCASE_FILTERS: { id: ShowcaseFilter; label: string }[] = [
  { id: 'all', label: 'All Commercials' },
  { id: 'd2c', label: 'Shopify & D2C' },
  { id: 'coaches-creators', label: 'Coaches & Creators' },
  { id: 'saas', label: 'SaaS Startups' },
  { id: 'local', label: 'Local Businesses' },
];

export const SAMPLE_COMMERCIALS: CommercialSample[] = [
  {
    id: 'botanical-serum',
    title: 'Botanical Night Serum — 3-Hook Meta Launch',
    brandType: 'Shopify & D2C Skincare',
    filterKey: 'd2c',
    nicheId: 'd2c',
    recommendedPackageId: 'full-funnel',
    duration: '28 sec',
    aspectRatio: '9:16 & 16:9',
    imageUrl: '/src/assets/images/ad_d2c_skincare_1796831791175.jpg',
    imageAlt: 'Amber botanical skincare serum bottle on sunlit travertine stone with water ripples',
    outcomeNote: '3 hook variations delivered in 72 hours for paid Meta testing',
    storyboard: {
      hook: '00–04s: Macro water-ripple reveal of the amber bottle with tight typographic hook — "Still waking up with dull skin after 7 steps?"',
      body: '04–21s: Fast visual transition from cluttered bathroom shelf to single-drop travertine product showcase, pairing botanical ingredient callouts with calm voiceover.',
      cta: '21–28s: Clean offer end-card highlighting 15% first-order code and 48-hour pan-India delivery.',
      deliverablesIncluded: 'Built using Package 03 — Full Funnel Pack (3 variations + headlines + primary copy).',
    },
  },
  {
    id: 'creator-cohort',
    title: 'Executive Communication Cohort — Webinar Promo',
    brandType: 'Coaches & Creators',
    filterKey: 'coaches-creators',
    nicheId: 'coaches',
    recommendedPackageId: 'standard',
    duration: '34 sec',
    aspectRatio: '9:16 Reels / Shorts',
    imageUrl: '/src/assets/images/ad_coach_studio_1796831795584.jpg',
    imageAlt: 'Warm sunlit coaching and creator studio with broadcast microphone and burgundy acoustic wall',
    outcomeNote: 'Scripted authority commercial designed for workshop lead capture',
    storyboard: {
      hook: '00–05s: Crisp studio framing opening on a direct question — "Great ideas lose rooms in the first 30 seconds."',
      body: '05–26s: Structured 3-point curriculum breakdown synced with dynamic studio cuts and IndigoLens editorial subtitles.',
      cta: '26–34s: Clear seat-reservation prompt with date, live Q&A details, and link-in-bio callout.',
      deliverablesIncluded: 'Built using Package 02 — Standard Ad (1 ad + scriptwriting + 2 revisions).',
    },
  },
  {
    id: 'saas-workflow',
    title: 'InvoiceOps Cloud — Product Launch Spot',
    brandType: 'SaaS Startups',
    filterKey: 'saas',
    nicheId: 'saas',
    recommendedPackageId: 'standard',
    duration: '30 sec',
    aspectRatio: '16:9 YouTube & LinkedIn',
    imageUrl: '/src/assets/images/ad_saas_product_1796831792191.jpg',
    imageAlt: 'Minimalist founder desk with matte dark laptop bathed in architectural morning window shadows',
    outcomeNote: 'Zero-shoot founder product spot built for LinkedIn & YouTube pre-roll',
    storyboard: {
      hook: '00–04s: Morning workspace cut contrasting messy spreadsheet tabs with a calm, automated dashboard pulse.',
      body: '04–23s: Three-beat product benefit narrative showing automated GST invoicing, client reminders, and instant cashflow visibility.',
      cta: '23–30s: Minimalist brand slate inviting finance leads to start a 14-day free trial.',
      deliverablesIncluded: 'Built using Package 02 — Standard Ad (1 ad + scriptwriting + 2 revisions).',
    },
  },
  {
    id: 'artisan-roastery',
    title: 'Veranda Roastery — Local Footfall & Delivery Ad',
    brandType: 'Local Business Going Digital',
    filterKey: 'local',
    nicheId: 'local',
    recommendedPackageId: 'starter',
    duration: '22 sec',
    aspectRatio: '9:16 Instagram Reels',
    imageUrl: '/src/assets/images/ad_local_cafe_1796831793927.jpg',
    imageAlt: 'Slow-motion artisan espresso pour into a ceramic cup on a sunlit marble counter',
    outcomeNote: '48-hour commercial designed for 5 km radius local Meta campaigns',
    storyboard: {
      hook: '00–03s: Slow-motion copper portafilter espresso pour with crisp acoustic crema sound design.',
      body: '03–16s: Warm morning light cuts showing single-origin roast details and weekday breakfast pairing.',
      cta: '16–22s: Neighborhood address pin and "Show this Reel for a complimentary croissant before 11 AM."',
      deliverablesIncluded: 'Built using Package 01 — Starter Commercial (15–39 sec AI ad).',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Pick a Package & Share a Short Brief',
    description:
      'Choose your package below, share your website or product link, and tell us your offer in plain language. No long discovery calls required.',
    timeframe: 'Takes 2 minutes',
  },
  {
    number: '02.',
    title: 'Script, Visual Direction & AI Production',
    description:
      'We craft the scroll-stopping hook, generate bespoke cinema-grade scenes matched to your brand tone, and master voiceover, captions, and sound.',
    timeframe: '48–72 hours',
  },
  {
    number: '03.',
    title: 'Review, Refine & Launch Everywhere',
    description:
      'Receive your ad link for clean frame-by-frame feedback, lock in revisions, and download ready-to-upload files for Meta, YouTube, and LinkedIn.',
    timeframe: 'Ready to scale',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'We used to spend Rs 60,000+ and three weeks coordinating a single product shoot. IndigoLens delivered 3 full-funnel ad variations in 4 days, and our top hook cut cost-per-purchase by 31% in the first two weeks.',
    author: 'Meera Deshmukh',
    role: 'Founder',
    company: 'Sora Botanicals (Shopify D2C)',
    outcome: '-31% Cost Per Purchase in 14 days',
  },
  {
    id: 't2',
    quote:
      'Our performance agency needed reliable video ads for 4 client accounts without hiring an in-house motion team. The White Label monthly pack pays for itself on client one and arrives clean under NDA.',
    author: 'Rohan Kulkarni',
    role: 'Co-Founder',
    company: 'Northstar Paid Media',
    outcome: '5 white-label client ads shipped monthly',
  },
  {
    id: 't3',
    quote:
      'I just sent my workshop landing page and rough bullet points. Two days later I had a sharp 32-second commercial with a real hook that filled 140 seats for our weekend cohort.',
    author: 'Ananya Sen',
    role: 'Leadership Coach',
    company: 'Clarity Lab Academy',
    outcome: '140 workshop registrations from 1 ad',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-assets',
    question: 'What do I need to share after selecting a package?',
    answer:
      'Just your product or landing page URL, your key offer, and any existing product photos or logo files if you have them. If you choose Standard, Full Funnel, or White Label, we handle the entire script and hook ideation for you.',
  },
  {
    id: 'faq-turnaround',
    question: 'How fast will I receive my finished AI commercial?',
    answer:
      'Starter Commercials are delivered within 48 hours. Standard Ads take 48–72 hours (including script approval), and Full Funnel Packs arrive in 3–4 business days. Need it faster? Select 24-hour Priority Rush in the brief form.',
  },
  {
    id: 'faq-rights',
    question: 'Do I own 100% commercial rights to run these ads on Meta & YouTube?',
    answer:
      'Yes. Every package includes full perpetual commercial usage rights across Meta, Instagram, YouTube, LinkedIn, Google Display, and your own website—with zero recurring licensing fees or watermarks.',
  },
  {
    id: 'faq-revisions',
    question: 'How do revisions work if I want to tweak the hook or pacing?',
    answer:
      'Standard Ad and Full Funnel Pack include 2 structured revision rounds covering voiceover pacing, caption styling, music mood, scene swaps, and CTA end-cards so the final video fits your exact brand standard.',
  },
  {
    id: 'faq-whitelabel',
    question: 'How does the White Label package work for marketing agencies?',
    answer:
      'You receive 5 unbranded commercials per month under strict NDA. You can split those 5 ads across multiple clients in your roster, submit briefs through one streamlined queue, and bill your clients directly at your own agency margin.',
  },
];
