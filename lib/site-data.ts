export const APPLY_FORM_URL = "https://forms.gle/vvozFxYGfnJUWL9k6";

export const NAV_LINKS = [
  { href: "/", label: "About" },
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
  { platform: "X", href: "https://x.com/microtechafrica/status/2003726696135164026?s=46" },
  { platform: "Facebook", href: "https://www.facebook.com/share/p/1EisxjVLXF/?mibextid=WC7FNe" },
  { platform: "TikTok", href: "https://www.tiktok.com/@microtech.africa?_r=1&_t=ZS-93FuudcI5TA" },
] as const;

export type Track = {
  slug: string;
  name: string;
  icon: "chart" | "headset" | "megaphone" | "sparkles" | "code" | "bot" | "brain" | "kanban";
  blurb: string;
  skills: string[];
};

export const TRACKS: Track[] = [
  {
    slug: "data-analytics",
    name: "Data Analytics",
    icon: "chart",
    blurb: "Turn raw spreadsheets into decisions — Excel, SQL and dashboards employers actually ask for.",
    skills: ["Excel & Google Sheets", "SQL", "Power BI / Looker Studio", "Data storytelling"],
  },
  {
    slug: "virtual-assistant",
    name: "Virtual Assistant",
    icon: "headset",
    blurb: "Master the tools and workflows remote clients pay for: scheduling, inbox, CRM and support.",
    skills: ["Calendar & inbox management", "CRM tools", "Client communication", "Workflow automation"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    icon: "megaphone",
    blurb: "Plan, run and measure campaigns across social, search and email like a growth marketer.",
    skills: ["Social media strategy", "SEO basics", "Meta & Google Ads", "Analytics & reporting"],
  },
  {
    slug: "ai-content-creation",
    name: "AI Content Creation",
    icon: "sparkles",
    blurb: "Use AI tools to write, design and produce content at a pace solo creators couldn't before.",
    skills: ["Prompt engineering", "AI copywriting", "Image & video generation", "Content systems"],
  },
  {
    slug: "ai-web-design-dev",
    name: "AI Web Design/Dev",
    icon: "code",
    blurb: "Design and build production-grade websites faster by pairing modern web dev with AI tools.",
    skills: ["AI-assisted design & coding", "HTML, CSS & JavaScript", "Responsive design", "Git & deployment"],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    icon: "bot",
    blurb: "Chain AI tools and no-code platforms into automations that save businesses real hours.",
    skills: ["No-code automation (Zapier/Make)", "AI agents", "API integrations", "Process design"],
  },
  {
    slug: "agentic-ai",
    name: "Agentic AI",
    icon: "brain",
    blurb: "Build autonomous AI agents that plan, use tools and complete real business tasks end to end.",
    skills: ["AI agents & multi-agent systems", "Prompt & context engineering", "Tool & function calling", "Deploying agent workflows"],
  },
  {
    slug: "project-management",
    name: "Project Management",
    icon: "kanban",
    blurb: "Run projects the way tech teams do — sprints, backlogs, stakeholders and delivery.",
    skills: ["Agile & Scrum", "Notion / Jira", "Stakeholder communication", "Risk & timeline planning"],
  },
];

export const SCHOLARSHIP_COURSES = [
  "Data Analysis",
  "Virtual Assistant",
  "Digital Marketing",
  "Project Management",
  "AI Content Creation",
  "AI Automation",
  "AI Web Development",
  "Agentic AI Automation",
];

export const SCHOLARSHIP_BENEFITS = [
  "Live classes with industry experts",
  "Hands-on practical training, no theory overload",
  "Portfolio projects that actually help you get hired",
  "CV and LinkedIn optimization",
  "Freelancing guide — Upwork, Fiverr and more",
  "Recognized certification",
  "A solid, lifetime support community",
];

export const STATS = [
  { value: "3,000+", label: "Students trained" },
  { value: "4.89", label: "Average course rating" },
  { value: "6", label: "Weeks per cohort" },
  { value: "90%", label: "Scholarship coverage available" },
];

export const GAINS = [
  {
    title: "6-Week Intensive, Beginner-Friendly Bootcamp",
    description:
      "Structured, practical and easy to follow — even if you're starting from zero. We break complex tech concepts into simple, actionable steps.",
  },
  {
    title: "Multiple Tech Courses to Choose From",
    description:
      "Whether you're interested in AI, automation, design, data or another digital skill, there's a track tailored for you.",
  },
  {
    title: "Project-Based Learning That Builds Your Portfolio",
    description:
      "You don't just watch tutorials, you build real projects. Every course includes hands-on assignments and a capstone that reflects real-world work.",
  },
];

export const FAQS = [
  {
    question: "Do I need prior experience or a technical background to join?",
    answer:
      "No prior experience is required. Our bootcamp is designed for absolute beginners and career changers — recent graduates, career switchers, and anyone with dedication, a computer and internet access.",
  },
  {
    question: "What are the class schedules and how are sessions conducted?",
    answer:
      "The bootcamp runs six weeks with flexible, live online classes via Google Meet or Zoom, held on weekday evenings for 2–3 hours per session. Sessions include interactive workshops, practical exercises and mentorship, and recordings are available for review.",
  },
  {
    question: "What digital skills will I learn during the 6-week bootcamp?",
    answer:
      "Choose from Data Analytics, Virtual Assistant, Digital Marketing, AI Content Creation, AI Web Design/Dev, AI Automation, Agentic AI and Project Management. Each track includes hands-on projects and certification.",
  },
  {
    question: "What kind of support do I get after graduation?",
    answer:
      "Graduates get one month of post-program mentorship, lifetime access to the alumni network, portfolio development support, and guidance on landing your first clients or role.",
  },
  {
    question: "Will I receive a certificate upon completion, and is it recognized by employers?",
    answer:
      "Yes — every graduate receives a MicroTech Hub Africa Digital Skills Certificate for their track, endorsed by the Lagos State Ministry of Science and Technology, plus a digital portfolio to show employers.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "I didn't just learn skills, I built confidence, community and clarity. Six weeks in, I had a portfolio I was proud to show clients.",
    name: "Cohort 6 Graduate",
    track: "Digital Marketing Track",
  },
  {
    quote:
      "The mentorship didn't stop at graduation. I landed my first freelance data project a month after the bootcamp ended.",
    name: "Cohort 5 Graduate",
    track: "Data Analytics Track",
  },
  {
    quote:
      "From zero code to a working portfolio site in six weeks. The projects were hard, but that's exactly why they worked.",
    name: "Cohort 6 Graduate",
    track: "AI Web Design/Dev Track",
  },
];
