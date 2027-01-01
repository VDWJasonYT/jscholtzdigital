/*
 * Prices: Jason's ZAR list (set 10 Nov 2026) and packages (live 11 Nov 2026).
 * USD amounts live in currency.ts (hard-coded from the 27 Nov 2026 rate).
 * Facebook Ad Generation stays $2,000/mo in USD, as set by Jason.
 * Portfolio: real client work only.
 */
import { formatPrice, type Currency, type PriceId } from "./currency";
export type Project = {
  slug: string;
  name: string;
  industry: string;
  place: string;
  summary: string;
  built: string[];
  url?: string;
  urlLabel?: string;
  extraLink?: { href: string; label: string };
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "sithembe-yena",
    name: "Sithembe Yena Trading & Projects",
    industry: "Logistics and trade",
    place: "South Africa",
    summary:
      "A bold, fast website for a bulk road freight company serving mining, minerals and industrial supply chains.",
    built: ["Video hero", "Services and industries pages", "Enquiry form to WhatsApp or email", "Domain, HTTPS and security headers"],
    url: "https://sithembeyena.co.za/",
    urlLabel: "sithembeyena.co.za",
  },
  {
    slug: "altyd-lekker",
    name: "Altyd Lekker",
    industry: "Hospitality and tourism",
    place: "Marloth Park, near Kruger",
    summary:
      "A website for a self-catering bushveld holiday house on Kruger's doorstep, built to turn browsers into direct enquiries.",
    built: ["Photo gallery and room guide", "Booking links to LekkeSlaap", "WhatsApp the host in one tap", "Owner dashboard"],
    url: "https://altydlekker.co.za/",
    urlLabel: "altydlekker.co.za",
  },
  {
    slug: "modern-dental",
    name: "Modern Dental Secunda",
    industry: "Medical and dental",
    place: "Secunda, Mpumalanga",
    summary:
      "A website for Dr Christo Brecher's dental practice, with everything a patient needs to call, message or find the practice.",
    built: ["Treatment pages", "Gallery and events", "Click-to-call and WhatsApp", "Google Maps and social links"],
    url: "https://moderndental.co.za/",
    urlLabel: "moderndental.co.za",
    extraLink: { href: "/work/modern-dental/", label: "Read the case study" },
  },
  {
    slug: "happy-days",
    name: "Happy Days Back a Buddy",
    industry: "Education and nonprofits",
    place: "Kinross, Mpumalanga",
    summary:
      "A monthly contribution page for an early childhood development centre, so families and friends can back the school's new website.",
    built: ["Monthly and once-off contributions", "Secure PayFast checkout", "Progress bar that moves on confirmed payments", "Thank-you flow"],
    note: "Private preview. Link on request.",
  },
];

export type Service = { title: string; body: string; priceId?: PriceId; icon: string };

export const SERVICES: Service[] = [
  { icon: "page", title: "One-page websites", body: "A sharp, fast single page that tells people what you do and gets them to call, WhatsApp or book.", priceId: "onePage" },
  { icon: "pages", title: "Multi-page websites", body: "A full site with room for services, galleries, team, FAQs and contact pages, built mobile first.", priceId: "multiPage" },
  { icon: "app", title: "Custom web apps", body: "Booking systems, portals, payment pages and dashboards built around how your business actually works.", priceId: "customApp" },
  { icon: "care", title: "Care and maintenance", body: "Monthly hosting checks, updates, backups and small edits, so your site stays fast and safe.", priceId: "care" },
  { icon: "pin", title: "Google Business Profile", body: "Set up and tidy your profile so local customers find you on Google Search and Maps.", priceId: "gbp" },
  { icon: "search", title: "SEO", body: "Search-ready structure, page titles, sitemaps and Google Search Console, so the right people can find you." },
  { icon: "ads", title: "Ads management", body: "Meta ads on Facebook and Instagram, planned, launched and reported on in plain language.", priceId: "ads" },
  { icon: "shield", title: "Website security checks", body: "A passive outside review of your site, written up in plain English with what to fix first.", priceId: "security" },
];

export const INDUSTRIES = [
  {
    title: "Medical and dental",
    body: "Practice websites with treatment pages, click-to-call, WhatsApp, maps and POPIA-aware enquiry forms.",
    example: "Modern Dental Secunda",
    links: [
      { href: "/dental-website-design/", label: "Dental websites" },
      { href: "/medical-practice-website-design/", label: "Medical practice websites" },
    ],
    featured: true,
  },
  {
    title: "Hospitality and tourism",
    body: "Holiday homes, lodges and guesthouses that want more direct enquiries and less reliance on listing sites.",
    example: "Altyd Lekker",
    links: [],
  },
  {
    title: "Education and nonprofits",
    body: "Schools, creches and community projects that need clear information and simple, secure online payments.",
    example: "Happy Days Back a Buddy",
    links: [],
  },
  {
    title: "Logistics and trade",
    body: "Transport, trading and industrial businesses that need to look established and win serious enquiries.",
    example: "Sithembe Yena Trading & Projects",
    links: [],
  },
];

export const PROCESS = [
  { title: "Discover", body: "A 15-minute call about your business, your customers and what the site must do. You get a clear quote." },
  { title: "Design", body: "We plan the pages and design the look around your brand. You see it and sign it off before we build." },
  { title: "Build", body: "A fast, mobile-first build. You review everything on a private preview link and ask for changes." },
  { title: "Launch", body: "Domain, HTTPS, security headers, Google Business Profile and Search Console, all set up and checked." },
  { title: "Care", body: "Updates, backups and edits every month, with security scans on Secure Care. Your site keeps working." },
];

export type Package = { name: string; tagline: string; setupId: PriceId; monthlyId: PriceId; featured?: boolean; includes: string[] };

export const PACKAGES: Package[] = [
  {
    name: "Starter",
    tagline: "Get found, and start advertising.",
    setupId: "starterSetup",
    monthlyId: "starterMonthly",
    includes: ["Landing page", "Website security check", "Google Business Profile setup", "Meta ads on Facebook and Instagram", "6 AI video creatives a month", "Basic Care website support"],
  },
  {
    name: "Growth",
    tagline: "More pages, plus retargeting.",
    setupId: "growthSetup",
    monthlyId: "growthMonthly",
    featured: true,
    includes: ["5-page website", "Website security check", "Google Business Profile setup", "Meta ads plus retargeting", "6 AI video creatives a month", "Secure Care website support"],
  },
  {
    name: "Premium",
    tagline: "The full system, actively managed.",
    setupId: "premiumSetup",
    monthlyId: "premiumMonthly",
    includes: ["Website with booking", "Full security audit", "12 AI video creatives a month", "Up to 3 Meta ad campaigns", "Secure Care website support", "Monthly strategy call"],
  },
];

export const PACKAGE_TERMS = ["50% deposit on setup", "First month paid upfront", "3-month minimum", "No lead guarantees"];

export const STANDALONE: { title: string; priceId: PriceId; note?: string }[] = [
  { title: "One-page website", priceId: "onePage" },
  { title: "Multi-page website", priceId: "multiPage" },
  { title: "Custom web apps", priceId: "customApp", note: "Quoted per project" },
  { title: "Maintenance", priceId: "care" },
  { title: "Google Business Profile setup", priceId: "gbp" },
  { title: "Ads management", priceId: "ads" },
  { title: "Website security check", priceId: "security" },
  { title: "Facebook Ad Generation", priceId: "facebookAds", note: "Ad spend excluded, 3-month minimum" },
];

export const CARE_PLANS = [
  { name: "Basic Care", where: "Included with Starter", detail: "Hosting checks, updates, backups and small text edits." },
  { name: "Secure Care", where: "Included with Growth and Premium", detail: "Everything in Basic Care, plus a monthly security scan, malware cleanup and priority support." },
];

export function getFaqs(currency: Currency): { q: string; a: string }[] {
  const onePage = formatPrice("onePage", currency, { prefix: false });
  const multiPage = formatPrice("multiPage", currency, { prefix: false });
  const customApp = formatPrice("customApp", currency, { prefix: false });
  const starterSetup = formatPrice("starterSetup", currency);
  const starterMonthly = formatPrice("starterMonthly", currency);
  const adSpend = formatPrice("adSpend", currency, { period: false });
  return [
    { q: "Who do you work with?", a: "Businesses that need a website, a web app, or a workflow automated. Our live work covers a dental practice, a holiday house, a school and a logistics company. The AI agents on this site are in development and are not part of that live work yet." },
    { q: "Do you work with clients outside South Africa?", a: "Yes. We are based in South Africa and work remote-first, so calls, design reviews and launch all happen online. Prices show in US dollars outside South Africa, and you can switch between rand and dollars on this page." },
    { q: "How much does a website cost?", a: `A one-page website starts from ${onePage} and a multi-page website from ${multiPage}. Custom web apps start from ${customApp} and are quoted per project. Monthly packages start at ${starterSetup} setup then ${starterMonthly}.` },
    { q: "What do Basic Care and Secure Care include?", a: "Basic Care covers hosting checks, updates, backups and small text edits. Secure Care is everything in Basic Care, plus a monthly security scan, malware cleanup and priority support." },
    { q: "Is ad spend included?", a: `No. Ad spend is always extra and paid by you straight to Meta. We suggest at least ${adSpend} a month.` },
    { q: "Do you guarantee leads or sales?", a: "No. Nobody can honestly guarantee sales. We agree clear goals with you, track them, and report on what ran in plain language." },
    { q: "Can you take over our existing website or ad account?", a: "Yes. We first check that you own and can access the site and accounts. Then we explain what to keep, what to fix, and whether a rebuild is the better path." },
    { q: "What is a website security check?", a: "A passive review of your site from the outside, written up in plain English. We only do active testing if you give us written permission first." },
    { q: "What is an AI video creative?", a: "A short video ad for Facebook and Instagram that we create with AI video tools, based on your business. You approve every creative before it runs." },
    { q: "Where are you based?", a: "Secunda, Mpumalanga, South Africa. We work remote-first with clients in South Africa and abroad." },
    { q: "Are your AI agents available now?", a: "No. The AI Receptionist, AI Sales Agent, AI Customer Support Agent, AI Administrative Agent, AI IT Operations Agent, and AI Payment Follow-up Agent are all in development. None of them is ready to deploy." },
    { q: "How do you price an AI agent?", a: "There is a once-off implementation fee, a monthly managed service, and optional outcome-based pricing. All three are quoted per workflow. Request a quote. We do not guarantee savings or revenue." },
    { q: "Does this website run an AI agent on my enquiry?", a: "No. This marketing site does not process your enquiry through a live AI agent. The form opens WhatsApp or your email app, and you choose whether to send it. Nothing is stored on our server." },
  ];
}

export const SERVICE_OPTIONS = [
  "AI agent",
  "One-page website",
  "Multi-page website",
  "Custom web app",
  "Monthly package",
  "Care and maintenance",
  "Google Business Profile",
  "SEO",
  "Ads management",
  "Website security check",
  "Not sure yet",
];

export const AI_PROCESS = [
  { title: "Discover", body: "We map the workflow, the systems it touches, and what a person still has to approve. You get a clear quote." },
  { title: "Engineer", body: "We design the agent, the tools it may use, and the hand-off back to your team." },
  { title: "Deploy", body: "We put it into the workflow with access limited to that job. A sensitive step waits for the approval we agreed." },
  { title: "Optimise", body: "We review what it did, adjust the workflow, and keep a person accountable for the outcome." },
];

export const COMPARISON = [
  { saas: "You log in and do the work yourself.", agent: "An agent carries out the steps you approved." },
  { saas: "You move information between tools.", agent: "The agent follows a path across the systems you connect." },
  { saas: "A dashboard shows what happened after the fact.", agent: "You review what the agent did, including what it handed to a person." },
  { saas: "You license software per seat.", agent: "You pay a once-off implementation fee and a monthly managed service. Request a quote." },
];

export type Agent = {
  slug: string;
  name: string;
  path: string;
  status: "In Development";
  summary: string;
  suited: string;
  does: string[];
  example: string[];
  limit: string;
};

export const AGENTS: Agent[] = [
  {
    slug: "receptionist",
    name: "AI Receptionist",
    path: "/ai-agents/receptionist/",
    status: "In Development",
    summary: "Greets people, answers routine questions from wording you approve, and routes anything unusual to a person.",
    suited: "Front desks that repeat the same hours, directions, and booking questions.",
    does: [
      "Answer routine questions from answers you approve",
      "Point someone to a booking path you already use",
      "Hand unusual or sensitive questions to a person",
    ],
    example: [
      "A visitor asks for opening hours",
      "The agent replies with the hours you approved",
      "A complaint is passed to your team instead of being answered by the agent",
    ],
    limit: "This agent is not available to deploy. It does not answer calls or messages on this website.",
  },
  {
    slug: "sales",
    name: "AI Sales Agent",
    path: "/ai-agents/sales/",
    status: "In Development",
    summary: "Follows up on enquiries, collects the details a person needs, and stops before a commitment you have not approved.",
    suited: "Teams that want a consistent follow-up on new enquiries.",
    does: [
      "Follow up on a new enquiry",
      "Collect the qualifying details you ask for",
      "Draft a next step for a person to send",
    ],
    example: [
      "A new enquiry arrives",
      "The agent prepares a reply and a short list of questions",
      "A person approves the reply before it is sent",
    ],
    limit: "This agent is not available to deploy. It does not send sales messages from this website.",
  },
  {
    slug: "customer-support",
    name: "AI Customer Support Agent",
    path: "/ai-agents/customer-support/",
    status: "In Development",
    summary: "Answers common support questions from a list you approve, and escalates everything else.",
    suited: "Support teams with a set of questions that come up every week.",
    does: [
      "Reply from answers you have approved",
      "Ask for the details needed to understand the issue",
      "Escalate billing, complaints, and anything not on the list",
    ],
    example: [
      "A customer asks a question you have already answered",
      "The agent drafts that approved answer",
      "A billing dispute is handed to a person",
    ],
    limit: "This agent is not available to deploy. It is not a live helpdesk on this website.",
  },
  {
    slug: "administrative",
    name: "AI Administrative Agent",
    path: "/ai-agents/administrative/",
    status: "In Development",
    summary: "Prepares routine admin and holds it for a person to accept before anything is filed or sent.",
    suited: "Teams that spend time rewriting the same updates, notes, and handovers.",
    does: [
      "Draft a summary of a note or an email you provide",
      "Prepare a record for the place you name",
      "Queue a sensitive change for approval",
    ],
    example: [
      "A note comes in from your team",
      "The agent drafts a record in the format you set",
      "A person accepts it before anything is filed",
    ],
    limit: "This agent is not available to deploy. It is not connected to your files from this website.",
  },
  {
    slug: "it-operations",
    name: "AI IT Operations Agent",
    path: "/ai-agents/it-operations/",
    status: "In Development",
    summary: "Watches routine checks and prepares an action a person approves before anything changes.",
    suited: "Teams that want a first look at a failed check before anyone changes a system.",
    does: [
      "Report a failed check in plain language",
      "Draft the next action",
      "Wait for a person before a change is made",
    ],
    example: [
      "A routine check fails",
      "The agent writes what it saw and a proposed next step",
      "A person decides whether to act",
    ],
    limit: "This agent is not available to deploy. It does not monitor or change your systems from this website.",
  },
  {
    slug: "payment-follow-up",
    name: "AI Payment Follow-up Agent",
    path: "/ai-agents/payment-follow-up/",
    status: "In Development",
    summary: "Designed to help businesses follow up on overdue invoices with respectful reminders, without requiring the owner to chase every payment.",
    suited: "Restaurants, service businesses and other teams that invoice customers and want a consistent, respectful follow-up process.",
    does: [
      "Review outstanding invoice information from an approved accounting source",
      "Prepare polite, personalised payment reminders at agreed intervals for human approval",
      "Pause follow-ups when payment is confirmed or contact is not permitted",
      "Refer disputes, uncertain payments and sensitive cases to your team",
    ],
    example: [
      "An invoice becomes overdue and the payment status is checked",
      "The agent prepares a friendly reminder for a person to review",
      "Confirmed payments stop further reminders; disputes go to an authorised person",
    ],
    limit: "This agent is in development and not available to deploy. It does not access invoices, collect money, or send messages from this website. It cannot guarantee payment.",
  },
];

export const SECURITY_TODAY = [
  { title: "HTTPS and security headers", body: "Sites we launch use HTTPS and security headers." },
  { title: "Passive website security check", body: "A review of a site from the outside, written in plain language. We only do active testing if you give us written permission first." },
  { title: "Secure Care", body: "A monthly security scan, malware cleanup, and priority support. Included with Growth and Premium." },
  { title: "Client-side enquiry form", body: "The form runs in your browser. It stores nothing on our server. You send the message yourself on WhatsApp or email, after you tick the POPIA consent box." },
];

export const SECURITY_PLANNED = [
  { title: "Human oversight", body: "A person remains accountable for what an agent does." },
  { title: "Role-based access", body: "An agent only gets the access its job needs." },
  { title: "Data protection", body: "Client data used by an agent is handled under an agreement you accept before any agent work starts." },
  { title: "Agent activity logging", body: "A record of what the agent did, so it can be reviewed." },
  { title: "Approval before sensitive actions", body: "A step that changes money, access, or customer data waits for a person." },
  { title: "Secure integrations", body: "Connections to your systems use credentials you control." },
  { title: "Continuous performance monitoring", body: "Ongoing checks that the agent is doing the job you agreed." },
];

export const TECHNOLOGY_GROUPS: { id: string; title: string; body: string; serviceTitles: string[] }[] = [
  {
    id: "software",
    title: "Custom software and web applications",
    body: "Booking systems, portals, payment pages, and dashboards built around how your business works. This is one offer, quoted per project.",
    serviceTitles: ["Custom web apps"],
  },
  {
    id: "websites",
    title: "Website development",
    body: "A one-page site or a multi-page site, built mobile first, so people can call, message, or book.",
    serviceTitles: ["One-page websites", "Multi-page websites"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    body: "A passive outside review, plus the hosting checks and scans in our care plans. This is not a general security practice.",
    serviceTitles: ["Website security checks"],
  },
  {
    id: "marketing",
    title: "Digital marketing",
    body: "Google Business Profile, Meta ads, and the monthly packages. You approve every ad creative. Ad spend is extra and is paid to Meta.",
    serviceTitles: ["Google Business Profile", "Ads management"],
  },
  {
    id: "seo",
    title: "SEO",
    body: "Search-ready structure, page titles, a sitemap, and Google Search Console. Quoted per site.",
    serviceTitles: ["SEO"],
  },
  {
    id: "care",
    title: "Website management",
    body: "Monthly hosting checks, updates, backups, and small edits. Secure Care adds a monthly security scan.",
    serviceTitles: ["Care and maintenance"],
  },
];
