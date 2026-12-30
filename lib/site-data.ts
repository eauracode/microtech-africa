// Single source of truth for the site's content. Pages render from these arrays.

import type { ImageName } from "@/lib/images";

export const APPLY_URL = "/apply";
/** Commitment fee charged through Bachs when someone applies (NGN, whole naira). */
export const APPLICATION_FEE_NGN = 10000;
export const APPLICATION_FEE_LABEL = `₦${APPLICATION_FEE_NGN.toLocaleString("en-NG")}`;
export const COHORT = "Cohort 7";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/training-tracks", label: "Training Tracks" },
  { href: "/alumni-spotlight", label: "Alumni Spotlight" },
  { href: "/faqs", label: "FAQs" },
  { href: "/scholarship", label: "Scholarship" },
] as const;

export const CONTACT = {
  office: "Lagos, Lagos State, Nigeria",
  phones: ["+234 803 424 3325", "+234 903 631 4770"],
  email: "admin@microtechafrica.com",
};

export const SOCIAL_LINKS = [
  { platform: "Instagram", href: "https://www.instagram.com/microtech.africa/" },
  { platform: "LinkedIn", href: "https://www.linkedin.com/company/microtech-africa/" },
  { platform: "X", href: "https://x.com/microtechafrica" },
  { platform: "Facebook", href: "https://www.facebook.com/share/p/1EisxjVLXF/?mibextid=WC7FNe" },
  { platform: "TikTok", href: "https://www.tiktok.com/@microtech.africa" },
] as const;

// Colour blocks used across the design. Text colour follows the block.
export const INK = "#101A4A";
export const NAVY = "#1B2472";
export const SUN = "#FFC93C";
export const GREEN = "#0C5A06";
export const LIME = "#7BE04F";
const DARK_BLOCKS = new Set([INK, NAVY, GREEN]);
export const textOn = (bg: string) => (DARK_BLOCKS.has(bg) ? "#FFFFFF" : INK);

export type Track = {
  slug: string;
  name: string;
  /** Used in "Apply for …" links where the full name is long. */
  shortName?: string;
  /** Training Tracks page wording. */
  blurb: string;
  /** Home tile wording (only the eight featured on Home). */
  short?: string;
  skills: [string, string, string, string];
  image: ImageName;
  alt: string;
  /** Block colour on the Training Tracks page. */
  color: string;
};

export const TRACKS: Track[] = [
  {
    slug: "full-stack-web-dev",
    name: "Full Stack Web Dev",
    blurb: "Build complete web apps from the page people see to the database behind it, then put them online.",
    short: "Build complete web apps, from the page people see to the database behind it.",
    skills: ["HTML, CSS & JavaScript", "React front ends", "Node.js, APIs & databases", "Git & deployment"],
    image: "track-full-stack",
    alt: "A full stack developer coding at two monitors",
    color: GREEN,
  },
  {
    slug: "ai-web-design-dev",
    name: "AI Web Design/Dev",
    blurb: "Design and build production-grade websites faster by pairing modern web dev with AI tools.",
    skills: ["AI-assisted design & coding", "HTML, CSS & JavaScript", "Responsive design", "Git & deployment"],
    image: "track-ai-web",
    alt: "A web developer coding at two screens",
    color: SUN,
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    blurb: "Turn raw spreadsheets into decisions, with the Excel, SQL and dashboards employers actually ask for.",
    short: "Turn raw spreadsheets into decisions, with the Excel, SQL and dashboards employers ask for.",
    skills: ["Excel & Google Sheets", "SQL", "Power BI / Looker Studio", "Data storytelling"],
    image: "track-data-analytics",
    alt: "A data analyst beside a monitor of charts",
    color: NAVY,
  },
  {
    slug: "data-analysis-sql",
    name: "Data Analysis (SQL)",
    blurb: "Go deep on databases: ask precise questions with SQL and get answers you can trust.",
    short: "Ask precise questions of any database and get answers you can trust.",
    skills: ["Queries, filters & sorting", "Joins & subqueries", "Grouping & window functions", "Cleaning & reporting data"],
    image: "track-sql",
    alt: "A data analyst with a notebook studying database tables",
    color: LIME,
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    blurb: "Plan, run and measure campaigns across social, search and email like a growth marketer.",
    short: "Plan, run and measure campaigns across social, search and email.",
    skills: ["Social media strategy", "SEO basics", "Meta & Google Ads", "Analytics & reporting"],
    image: "track-digital-marketing",
    alt: "A marketer filming with a phone and ring light",
    color: SUN,
  },
  {
    slug: "ai-content-creation",
    name: "AI Content Creation",
    blurb: "Use AI tools to write, design and produce content at a pace solo creators couldn't before.",
    skills: ["Prompt engineering", "AI copywriting", "Image & video generation", "Content systems"],
    image: "track-ai-content",
    alt: "A creator drawing on a tablet",
    color: GREEN,
  },
  {
    slug: "video-editing",
    name: "Video Editing",
    blurb: "Cut, colour and caption videos that hold attention, from short reels to full brand films.",
    short: "Cut, colour and caption videos that hold attention, from reels to brand films.",
    skills: ["Cutting & pacing", "Colour & sound", "Captions & motion text", "Reels, TikTok & YouTube formats"],
    image: "track-video-editing",
    alt: "A video editor in headphones working on a timeline",
    color: LIME,
  },
  {
    slug: "virtual-assistant",
    name: "Virtual Assistant",
    blurb: "Master the tools and workflows remote clients pay for: scheduling, inbox, CRM and support.",
    skills: ["Calendar & inbox management", "CRM tools", "Client communication", "Workflow automation"],
    image: "track-virtual-assistant",
    alt: "A virtual assistant with a headset at her laptop",
    color: NAVY,
  },
  {
    slug: "customer-service-fundamentals",
    name: "Customer Service Fundamentals",
    blurb: "Handle calls, chats and complaints with calm and clarity, and turn upset customers into loyal ones.",
    short: "Handle calls, chats and complaints with calm and clarity.",
    skills: ["Phone, chat & email etiquette", "Handling complaints", "Ticketing tools", "Service metrics"],
    image: "track-customer-service",
    alt: "A customer service agent smiling on a headset call",
    color: GREEN,
  },
  {
    slug: "customer-relationship-management-crm",
    name: "Customer Relationship Management (CRM)",
    shortName: "CRM",
    blurb: "Keep every customer, deal and follow-up in one place so no sale slips away.",
    short: "Keep every customer, deal and follow-up in one place.",
    skills: ["Contacts & pipelines", "HubSpot & Zoho basics", "Follow-up automation", "Sales reports"],
    image: "track-crm",
    alt: "A woman in a cream blazer managing customer cards on her laptop",
    color: SUN,
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    blurb: "Chain AI tools and no-code platforms into automations that save businesses real hours.",
    short: "Chain AI tools and no-code platforms into automations that save real hours.",
    skills: ["No-code automation (Zapier/Make)", "AI agents", "API integrations", "Process design"],
    image: "track-ai-automation",
    alt: "A man mapping a workflow with sticky notes",
    color: NAVY,
  },
  {
    slug: "agentic-ai",
    name: "Agentic AI",
    blurb: "Build autonomous AI agents that plan, use tools and complete real business tasks end to end.",
    skills: ["AI agents & multi-agent systems", "Prompt & context engineering", "Tool & function calling", "Deploying agent workflows"],
    image: "track-agentic-ai",
    alt: "An engineer working on a laptop",
    color: LIME,
  },
  {
    slug: "project-management",
    name: "Project Management",
    blurb: "Run projects the way tech teams do: sprints, backlogs, stakeholders and delivery.",
    skills: ["Agile & Scrum", "Notion / Jira", "Stakeholder communication", "Risk & timeline planning"],
    image: "track-project-management",
    alt: "A project manager in an ankara blazer leading a video meeting",
    color: SUN,
  },
];

export const TRACK_SLUGS = TRACKS.map((t) => t.slug);
export const trackBySlug = (slug: string) => TRACKS.find((t) => t.slug === slug);

/** The eight tracks featured on Home, in the design's order, colours and crops. */
export const HOME_TRACKS: { slug: string; bg: string; pos: string; imageFirst: boolean }[] = [
  { slug: "full-stack-web-dev", bg: GREEN, pos: "76% 50%", imageFirst: false },
  { slug: "data-analytics", bg: SUN, pos: "78% 50%", imageFirst: false },
  { slug: "video-editing", bg: LIME, pos: "74% 50%", imageFirst: true },
  { slug: "customer-service-fundamentals", bg: NAVY, pos: "58% 50%", imageFirst: true },
  { slug: "ai-automation", bg: SUN, pos: "80% 50%", imageFirst: false },
  { slug: "customer-relationship-management-crm", bg: GREEN, pos: "78% 50%", imageFirst: false },
  { slug: "data-analysis-sql", bg: NAVY, pos: "72% 50%", imageFirst: true },
  { slug: "digital-marketing", bg: LIME, pos: "62% 50%", imageFirst: true },
];

export const STATS = [
  { value: "3,000+", label: "Students trained" },
  { value: "4.89", label: "Average course rating" },
];

export const ABOUT = [
  { title: "Mission", text: "Bridge the gap through practical training, power-packed live classes and, above all, scholarships." },
  { title: "Values", text: "Accessibility, affordability and community empowerment. Learning, earning, consistency and collaboration." },
  { title: "Goal", text: "Train and inspire over 10,000 young Africans in the next five years, without money standing in the way." },
];

export const ROADMAP = [
  { title: "Learn the skill", home: "Live, structured lessons from zero to job-ready basics.", tracks: "Live, structured lessons that take you from zero to job-ready basics." },
  { title: "Build your portfolio", home: "Hands-on projects and a capstone you can show employers.", tracks: "Hands-on projects and a capstone you can show real clients and employers." },
  { title: "Craft a professional CV", home: "Translate your new skills into a CV that stands out.", tracks: "We help you translate your new skills into a CV that stands out." },
  { title: "Land the role", home: "Step into the digital workforce with placement support.", tracks: "Step confidently into the digital workforce with placement support." },
];

export const SIX_WEEKS = [
  { week: "Week 1", focus: "Foundations and tool setup" },
  { week: "Week 2", focus: "Core skills, live practice" },
  { week: "Week 3", focus: "First guided project" },
  { week: "Week 4", focus: "Working like a professional" },
  { week: "Week 5", focus: "Capstone build" },
  { week: "Week 6", focus: "Portfolio, CV and showcase" },
];

export const TUTORS: { name: string; role: string; image: ImageName; alt: string; pos: string; bg: string }[] = [
  { name: "Tunde Bakare", role: "Data Analytics tutor", image: "instructor", alt: "A Nigerian man in a white kaftan and glasses", pos: "48% 40%", bg: SUN },
  { name: "Ngozi Eze", role: "Project Management tutor", image: "track-project-management", alt: "A Nigerian woman in an ankara blazer", pos: "66% 40%", bg: GREEN },
  { name: "Ibrahim Sani", role: "AI Web Design/Dev tutor", image: "track-ai-web", alt: "A Nigerian man in glasses at his desk", pos: "72% 40%", bg: LIME },
  { name: "Ebiere Dappa", role: "AI Content Creation tutor", image: "track-ai-content", alt: "A Nigerian woman with curly hair at her desk", pos: "64% 40%", bg: INK },
];

export const SCHOLARSHIP_PRIZES = [
  { title: "90% off", text: "for 500 special applicants", bg: SUN },
  { title: "A free laptop", text: "your chance to win one", bg: NAVY },
  { title: "Cash prizes", text: "for top performers", bg: GREEN },
];

export const SCHOLARSHIP_BENEFITS = [
  "Live classes with industry experts",
  "Hands-on practical training, no theory overload",
  "Portfolio projects that actually help you get hired",
  "CV and LinkedIn optimization",
  "Freelancing guide: Upwork, Fiverr and more",
  "Recognized certification",
  "A solid, lifetime support community",
];

export const KEY_DATES = [
  { date: "29 Jan", what: "Applications close", note: "Friday, 2027" },
  { date: "5 Feb", what: "Scholarship results by email", note: "Friday, 2027" },
  { date: "13 Feb", what: "Online orientation", note: "Saturday, 2027" },
  { date: "15 Feb", what: "Live classes begin", note: "Monday, 2027" },
];

export const TESTIMONIALS = [
  {
    quote: "I didn't just learn skills, I built confidence, community and clarity. Six weeks in, I had a portfolio I was proud to show clients.",
    name: "Cohort 6 Graduate",
    track: "Digital Marketing Track",
  },
  {
    quote: "The mentorship didn't stop at graduation. I landed my first freelance data project a month after the bootcamp ended.",
    name: "Cohort 5 Graduate",
    track: "Data Analytics Track",
  },
  {
    quote: "From zero code to a working portfolio site in six weeks. The projects were hard, but that's exactly why they worked.",
    name: "Cohort 6 Graduate",
    track: "AI Web Design/Dev Track",
  },
];

export const ALUMNI_PROJECTS: { title: string; text: string; who: string; track: string; image: ImageName; alt: string; pos: string; bg: string }[] = [
  {
    title: "Shop sales dashboard",
    text: "Weekly sales, stock and profit for a neighbourhood store, built in Power BI.",
    who: "Amina Yusuf",
    track: "Data Analytics",
    image: "track-data-analytics",
    alt: "A data analyst beside a monitor of charts",
    pos: "78% 50%",
    bg: SUN,
  },
  {
    title: "Launch campaign for a skincare brand",
    text: "A two-week content plan, ad set and results report.",
    who: "Chidi Okafor",
    track: "Digital Marketing",
    image: "track-digital-marketing",
    alt: "A marketer filming with a phone and ring light",
    pos: "62% 50%",
    bg: NAVY,
  },
  {
    title: "Automatic order replies",
    text: "A no-code flow that logs orders and answers customers.",
    who: "Femi Adeyemi",
    track: "AI Automation",
    image: "track-ai-automation",
    alt: "A man mapping a workflow with sticky notes",
    pos: "80% 50%",
    bg: LIME,
  },
];

export type Faq = { question: string; answer: string; hidden?: boolean };

/**
 * Fee shown in the "How much does it cost" FAQ. Leave null until the client confirms the
 * full and scholarship prices: the question stays hidden so no placeholder amount goes live.
 */
export const BOOTCAMP_FEES = null as { full: string; withScholarship: string } | null;

export const FAQS: Faq[] = [
  {
    question: "Do I need prior experience or a technical background to join?",
    answer:
      "No prior experience is required. Our bootcamp is designed for absolute beginners and career changers: recent graduates, career switchers, and anyone with dedication, a computer and internet access.",
  },
  {
    question: "What are the class schedules and how are sessions conducted?",
    answer:
      "The bootcamp runs six weeks with flexible, live online classes via Google Meet or Zoom, held on weekday evenings for 2–3 hours per session. Sessions include interactive workshops, practical exercises and mentorship, and recordings are available for review.",
  },
  {
    question: "What digital skills will I learn during the 6-week bootcamp?",
    answer: `Choose from ${TRACKS.slice(0, -1).map((t) => t.name).join(", ")} and ${TRACKS[TRACKS.length - 1].name}. Each track includes hands-on projects and certification.`,
  },
  {
    question: "What kind of support do I get after graduation?",
    answer:
      "Graduates get one month of post-program mentorship, lifetime access to the alumni network, portfolio development support, and guidance on landing your first clients or role.",
  },
  {
    question: "Will I receive a certificate upon completion, and is it recognized by employers?",
    answer:
      "Yes. Every graduate receives a MicroTech Hub Africa Digital Skills Certificate for their track, endorsed by the Lagos State Ministry of Science and Technology, plus a digital portfolio to show employers.",
  },
  {
    question: "How much does the bootcamp cost after the scholarship?",
    answer: BOOTCAMP_FEES
      ? `The full fee is ${BOOTCAMP_FEES.full}. With a 90% scholarship you pay ${BOOTCAMP_FEES.withScholarship}, which covers live classes, recordings, mentorship and your certificate.`
      : "",
    hidden: !BOOTCAMP_FEES,
  },
  {
    question: "What do I need to join a class?",
    answer:
      "A laptop, a steady internet connection and earphones. You can follow a live session from your phone, but you will need a laptop for projects.",
  },
  {
    question: "What happens if I miss a class?",
    answer: "Watch the recording, complete the exercise, and bring your questions to the next mentorship session.",
  },
];

export const VISIBLE_FAQS = FAQS.filter((f) => !f.hidden);

export const AGE_BANDS = [
  { value: "under-18", label: "Under 18" },
  { value: "18-24", label: "18–24" },
  { value: "25-34", label: "25–34" },
  { value: "35-plus", label: "35 and over" },
] as const;

export const LAPTOP_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "can-cope", label: "I can cope" },
] as const;
