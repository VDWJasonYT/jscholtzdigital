import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const errors = [];
const fail = (message) => errors.push(message);

const prices = ["R4,500", "R12,000", "R80,000", "R700", "R1,200", "R4,000", "R2,500", "R7,500", "R9,500", "R8,500", "R18,000", "R38,000", "R15,000", "R3,000"];
const canonicals = {
  "index.html": "https://jscholtzdigital.com/",
  "privacy/index.html": "https://jscholtzdigital.com/privacy/",
  "terms/index.html": "https://jscholtzdigital.com/terms/",
  "payment-terms/index.html": "https://jscholtzdigital.com/payment-terms/",
  "refunds/index.html": "https://jscholtzdigital.com/refunds/",
  "cookies/index.html": "https://jscholtzdigital.com/cookies/",
  "dental-website-design/index.html": "https://jscholtzdigital.com/dental-website-design/",
  "medical-practice-website-design/index.html": "https://jscholtzdigital.com/medical-practice-website-design/",
  "dental-marketing-south-africa/index.html": "https://jscholtzdigital.com/dental-marketing-south-africa/",
  "popia-websites-for-practices/index.html": "https://jscholtzdigital.com/popia-websites-for-practices/",
  "work/modern-dental/index.html": "https://jscholtzdigital.com/work/modern-dental/",
  "ai-agents/index.html": "https://jscholtzdigital.com/ai-agents/",
  "ai-agents/receptionist/index.html": "https://jscholtzdigital.com/ai-agents/receptionist/",
  "ai-agents/sales/index.html": "https://jscholtzdigital.com/ai-agents/sales/",
  "ai-agents/customer-support/index.html": "https://jscholtzdigital.com/ai-agents/customer-support/",
  "ai-agents/administrative/index.html": "https://jscholtzdigital.com/ai-agents/administrative/",
  "ai-agents/it-operations/index.html": "https://jscholtzdigital.com/ai-agents/it-operations/",
  "ai-agents/payment-follow-up/index.html": "https://jscholtzdigital.com/ai-agents/payment-follow-up/",
  "technology-solutions/index.html": "https://jscholtzdigital.com/technology-solutions/",
  "industries/index.html": "https://jscholtzdigital.com/industries/",
};

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else if (/\.(html|js|css)$/.test(name)) acc.push(path);
  }
  return acc;
}

if (!existsSync(dist)) fail("dist/ is missing. Run npm run build first.");

if (errors.length === 0) {
  const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (locs.length < 15) fail(`Sitemap has ${locs.length} URLs, expected at least 15.`);
  for (const loc of locs) {
    const pathname = new URL(loc).pathname;
    const rel = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    if (!existsSync(join(dist, rel))) fail(`Sitemap URL has no file: ${loc}`);
  }

  for (const [rel, canonical] of Object.entries(canonicals)) {
    const file = join(dist, rel);
    if (!existsSync(file)) {
      fail(`Missing page ${rel}`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    if (!html.includes(`href="${canonical}"`)) fail(`Canonical missing in ${rel}: ${canonical}`);
  }

  const home = readFileSync(join(dist, "index.html"), "utf8");
  if (!home.includes("Your Next Employee Is AI.")) fail("Homepage headline missing from fallback.");
  for (const price of prices) {
    if (!home.includes(price)) fail(`Published rand price missing from homepage fallback: ${price}`);
  }

  const agentPages = ["ai-agents/index.html", "ai-agents/receptionist/index.html", "ai-agents/sales/index.html", "ai-agents/customer-support/index.html", "ai-agents/administrative/index.html", "ai-agents/it-operations/index.html", "ai-agents/payment-follow-up/index.html"];
  for (const rel of agentPages) {
    const html = readFileSync(join(dist, rel), "utf8");
    if (!html.includes("In Development")) fail(`${rel} does not say In Development.`);
  }

  const payment = readFileSync(join(dist, "ai-agents/payment-follow-up/index.html"), "utf8");
  if (!payment.includes("AI Payment Follow-up Agent") || !payment.includes("does not access invoices, collect money or send reminders")) fail("Payment follow-up development disclaimer missing.");
  if (!locs.includes("https://jscholtzdigital.com/ai-agents/payment-follow-up/")) fail("Payment follow-up missing from sitemap.");
  const privacy = readFileSync(join(dist, "privacy/index.html"), "utf8");
  if (!privacy.includes("Last updated: 18 December 2026")) fail("Privacy date was not updated.");
  if (!privacy.includes("does not process your personal information through a live AI agent")) fail("Privacy page is missing the live-agent limit.");
  if (!privacy.includes('href="/#portfolio"')) fail("Privacy footer no longer links to /#portfolio.");
  if (!privacy.includes("Information Officer")) fail("Privacy page is missing the Information Officer.");
  if (!privacy.includes("jason@jscholtzdigital.com")) fail("Privacy page is missing the business email.");

  const homeAnalytics = readFileSync(join(dist, "analytics.js"), "utf8");
  if (!homeAnalytics.includes("G-1T6VV9TQPG")) fail("GA4 measurement id missing from analytics.js.");
  if (!home.includes("/analytics.js")) fail("Homepage is missing analytics.js.");
  if (!home.includes("https://www.googletagmanager.com")) fail("Homepage CSP does not allow Google Tag Manager.");
  const vercel = readFileSync(join(root, "vercel.json"), "utf8");
  if (!vercel.includes("https://www.googletagmanager.com")) fail("vercel.json CSP does not allow Google Tag Manager.");
  if (!vercel.includes("https://*.google-analytics.com")) fail("vercel.json CSP does not allow Google Analytics.");

  const popia = readFileSync(join(dist, "popia-websites-for-practices/index.html"), "utf8");
  if (!popia.includes("This is not legal advice.")) fail("POPIA article changed.");
  if (!popia.includes("I agree that JScholtz Digital may use these details only to reply to this enquiry, in line with POPIA.")) fail("POPIA consent sentence changed.");

  const dental = readFileSync(join(dist, "work/modern-dental/index.html"), "utf8");
  if (!dental.includes("I am not going to invent a result.")) fail("Modern Dental case study changed.");

  const redirect = readFileSync(join(dist, "site-check/index.html"), "utf8");
  if (!redirect.includes('url=/#security')) fail("site-check does not redirect to /#security.");

  if (!existsSync(join(dist, "robots.txt"))) fail("robots.txt missing.");
  if (!existsSync(join(dist, "CNAME"))) fail("CNAME missing.");

  let consent = false;
  let honeypot = false;
  let calendly = false;
  for (const file of walk(dist)) {
    const text = readFileSync(file, "utf8");
    if (text.includes("\u2014")) fail(`Em dash in ${file.replace(dist, "")}`);
    if (text.includes("mrjasonscholtz@gmail.com")) fail(`Old Gmail address in ${file.replace(dist, "")}`);
    if (/guaranteed savings/i.test(text)) fail(`Forbidden phrase in ${file.replace(dist, "")}`);
    if (/production-ready/i.test(text)) fail(`production-ready in ${file.replace(dist, "")}`);
    if (/now available/i.test(text)) fail(`now available in ${file.replace(dist, "")}`);
    if (text.includes("I agree that JScholtz Digital may use these details only to reply to this enquiry, in line with POPIA.")) consent = true;
    if (text.includes("jsd_hp")) honeypot = true;
    if (text.includes("https://calendly.com/mrjasonscholtz")) calendly = true;
  }
  if (!consent) fail("Consent sentence missing from the built site.");
  if (!honeypot) fail("Honeypot field missing from the built site.");
  if (!calendly) fail("Calendly URL missing from the built site.");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Site check passed.");
