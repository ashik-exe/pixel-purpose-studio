import nordvik from "@/assets/project-nordvik.jpg";
import orbit from "@/assets/project-orbit.jpg";
import kaffa from "@/assets/project-kaffa.jpg";
import lumen from "@/assets/project-lumen.jpg";
import atlas from "@/assets/project-atlas.jpg";
import pulse from "@/assets/project-pulse.jpg";
import verde from "@/assets/project-verde.jpg";
import monolith from "@/assets/project-monolith.jpg";
import ashikurPhoto from "@/assets/ashikur-rahman.png.asset.json";
import mashrafePhoto from "@/assets/mashrafe-molla.png.asset.json";

export const STUDIO = {
  name: "Formant",
  email: "hello@formant.studio",
  phone: "+880 1712 345 678",
  whatsapp: "8801712345678",
  address: "House 42, Road 11, Gulshan 2, Dhaka 1212",
  mapQuery: "Gulshan 2, Dhaka",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
} as const;

export const CLIENTS = [
  "Nordvik",
  "Orbit Pay",
  "Kaffa",
  "Lumen Health",
  "Atlas & Co",
  "Pulse",
  "Verde",
  "Monolith",
  "Hexa Labs",
  "Brightside",
];

export type Tech = { name: string; slug: string };

export type Service = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  stack: Tech[];
  price: string;
};

export const SERVICES: Service[] = [
  {
    id: "web-design",
    number: "01",
    title: "Web Design",
    short: "Interfaces with a point of view.",
    description:
      "Art-directed, conversion-minded websites designed around your brand and the people you sell to.",
    deliverables: ["Sitemap & wireframes", "High-fidelity UI design", "Responsive layouts", "Interactive prototype", "Design system"],
    stack: [
      { name: "Figma", slug: "figma" },
      { name: "Framer", slug: "framer" },
      { name: "Miro", slug: "miro" },
    ],
    price: "$1,800",
  },
  {
    id: "web-development",
    number: "02",
    title: "Web Development",
    short: "Fast, solid, built to scale.",
    description:
      "Pixel-perfect front-ends and reliable back-ends that load in a blink and are easy for your team to update.",
    deliverables: ["Custom front-end build", "CMS integration", "Animations & interactions", "Performance tuning", "QA on every device"],
    stack: [
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind", slug: "tailwindcss" },
      { name: "Node.js", slug: "nodedotjs" },
    ],
    price: "$2,500",
  },
  {
    id: "ecommerce",
    number: "03",
    title: "E-commerce",
    short: "Stores that actually sell.",
    description:
      "Online shops with smooth checkout, clean product pages and the integrations you need to run the business.",
    deliverables: ["Store setup & theme", "Product catalogue", "Payments & shipping", "Inventory sync", "Conversion optimisation"],
    stack: [
      { name: "Shopify", slug: "shopify" },
      { name: "WooCommerce", slug: "woocommerce" },
      { name: "Stripe", slug: "stripe" },
    ],
    price: "$3,200",
  },
  {
    id: "ui-ux",
    number: "04",
    title: "UI/UX Design",
    short: "Products people enjoy using.",
    description:
      "Research-led product design for web apps and dashboards — from user flows to polished, tested interfaces.",
    deliverables: ["User research", "Journey & flow mapping", "Usability testing", "App UI design", "Developer handoff"],
    stack: [
      { name: "Figma", slug: "figma" },
      { name: "Notion", slug: "notion" },
      { name: "Miro", slug: "miro" },
    ],
    price: "$2,200",
  },
  {
    id: "seo",
    number: "05",
    title: "SEO",
    short: "Get found by the right people.",
    description:
      "Technical audits, on-page optimisation and content strategy that grow organic traffic month after month.",
    deliverables: ["Technical SEO audit", "Keyword strategy", "On-page optimisation", "Local SEO", "Monthly reporting"],
    stack: [
      { name: "Search Console", slug: "googlesearchconsole" },
      { name: "Analytics", slug: "googleanalytics" },
      { name: "Semrush", slug: "semrush" },
    ],
    price: "$600/mo",
  },
  {
    id: "hosting",
    number: "06",
    title: "Hosting & Maintenance",
    short: "We keep the lights on.",
    description:
      "Secure, monitored hosting with updates, backups and a team on call when you need a change or a fix.",
    deliverables: ["Managed hosting", "Daily backups", "Security monitoring", "Monthly updates", "Priority support"],
    stack: [
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "Vercel", slug: "vercel" },
      { name: "Docker", slug: "docker" },
    ],
    price: "$149/mo",
  },
  {
    id: "branding",
    number: "07",
    title: "Branding",
    short: "Identities that stick.",
    description:
      "Logos, visual systems and brand guidelines that make you instantly recognisable — online and off.",
    deliverables: ["Brand strategy", "Logo & wordmark", "Colour & type system", "Brand guidelines", "Social media kit"],
    stack: [
      { name: "Figma", slug: "figma" },
      { name: "Blender", slug: "blender" },
      { name: "Framer", slug: "framer" },
    ],
    price: "$1,500",
  },
];

export const PROCESS = [
  { step: "01", title: "Discover", text: "Workshops, research and a clear brief. We learn your business, users and goals before a single pixel moves." },
  { step: "02", title: "Design", text: "Moodboards, wireframes and high-fidelity UI. You review every milestone in a clickable prototype." },
  { step: "03", title: "Develop", text: "Clean, fast code with a CMS your team will love. Tested on every screen size and browser." },
  { step: "04", title: "Launch", text: "Go-live, analytics, training and handover — then we stay on to keep improving what we shipped." },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const SERVICE_FAQS = [
  { q: "Can I hire you for just one service?", a: "Yes. Many clients start with a single service — like a redesign or an SEO audit — and add more later. Every service has its own fixed quote." },
  { q: "Do you build on WordPress, Shopify or custom code?", a: "Whatever fits the job. Marketing sites are usually built with React or Framer, stores on Shopify or WooCommerce, and web apps with custom code." },
  { q: "Is SEO included with a new website?", a: "Every site ships with technical SEO basics: fast load times, clean structure and meta tags. Ongoing keyword and content work is our monthly SEO service." },
  { q: "What does Hosting & Maintenance cover?", a: "Managed hosting, daily backups, security monitoring, monthly updates and a set number of content changes — with priority support when you need it." },
  { q: "Do I own the design files and code?", a: "Completely. Once the final invoice is paid, all designs, code and accounts are transferred to you." },
  { q: "Can you redesign my existing website?", a: "Yes. We start with an audit of what works and what doesn't, keep your SEO value, and move your content over to the new site." },
];

export const FAQS = [
  { q: "How long does a typical website take?", a: "Most marketing websites take 4–8 weeks from kickoff to launch. E-commerce and custom web apps usually take 8–14 weeks depending on scope." },
  { q: "How much does a website cost?", a: "Projects start at $1,800 for a focused marketing site. After a short discovery call we send a fixed quote, so there are no surprises." },
  { q: "Will I be able to update the site myself?", a: "Yes. Every site comes with an easy-to-use CMS and a recorded walkthrough so your team can edit text, images and pages without code." },
  { q: "Do you work with clients outside Bangladesh?", a: "Absolutely — over 60% of our clients are in the UK, US, EU and the Middle East. We work async-friendly hours with weekly calls." },
  { q: "What happens after launch?", a: "You can choose a Hosting & Maintenance plan, or we hand over everything. Either way, you get 30 days of free post-launch support." },
  { q: "What do you need from me to get started?", a: "A short brief, any brand assets you already have, and a 30-minute discovery call. We'll guide you through the rest." },
];

export type Category = "Web Design" | "E-commerce" | "Web App" | "Branding";
export const CATEGORIES: ("All" | Category)[] = ["All", "Web Design", "E-commerce", "Web App", "Branding"];

export type Project = {
  id: string;
  title: string;
  client: string;
  category: Category;
  year: string;
  image: string;
  tall?: boolean;
  tagline: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  services: string[];
  link: string;
};

export const PROJECTS: Project[] = [
  {
    id: "nordvik",
    title: "Nordvik",
    client: "Nordvik Furniture",
    category: "E-commerce",
    year: "2026",
    image: nordvik,
    tagline: "A calm, tactile store for Scandinavian furniture.",
    challenge: "Nordvik's old store felt like a catalogue — slow, cluttered and with a 78% mobile bounce rate. Their beautiful products were getting lost.",
    solution: "We rebuilt the store on headless Shopify with editorial product stories, room-based shopping and a three-tap checkout designed mobile-first.",
    results: [
      { value: "+142%", label: "Online revenue" },
      { value: "1.1s", label: "Load time" },
      { value: "-38%", label: "Bounce rate" },
    ],
    services: ["E-commerce", "Web Design", "Development"],
    link: "https://example.com",
  },
  {
    id: "orbit",
    title: "Orbit Pay",
    client: "Orbit Financial",
    category: "Web App",
    year: "2026",
    image: orbit,
    tall: true,
    tagline: "A banking dashboard that makes money feel simple.",
    challenge: "Orbit's SME customers found the dashboard overwhelming. Support tickets about 'where is X' made up 40% of all requests.",
    solution: "We ran 24 user interviews, rebuilt the information architecture and designed a modular dashboard with smart summaries and a command bar.",
    results: [
      { value: "-52%", label: "Support tickets" },
      { value: "4.8★", label: "App rating" },
      { value: "+31%", label: "Daily active users" },
    ],
    services: ["UI/UX", "Web App", "Design System"],
    link: "https://example.com",
  },
  {
    id: "kaffa",
    title: "Kaffa Roasters",
    client: "Kaffa Coffee Co.",
    category: "Branding",
    year: "2025",
    image: kaffa,
    tagline: "From farm to cup — a brand and store with soul.",
    challenge: "A specialty roaster with great beans but no story. Subscriptions were flat and the brand looked like every other café.",
    solution: "A new identity rooted in origin stories, packaging that photographs beautifully, and a subscription-first website with flexible plans.",
    results: [
      { value: "3.4×", label: "Subscriptions" },
      { value: "+86%", label: "Repeat orders" },
      { value: "12k", label: "New followers" },
    ],
    services: ["Branding", "E-commerce", "Packaging"],
    link: "https://example.com",
  },
  {
    id: "lumen",
    title: "Lumen Health",
    client: "Lumen Telehealth",
    category: "Web App",
    year: "2025",
    image: lumen,
    tall: true,
    tagline: "Video consultations that feel human.",
    challenge: "Patients were dropping off before their first appointment because booking took 9 steps and felt clinical.",
    solution: "A warm, accessible booking flow in 3 steps, a calming visual language and a patient portal with clear next actions.",
    results: [
      { value: "-67%", label: "Booking drop-off" },
      { value: "AA", label: "WCAG compliant" },
      { value: "+2.1×", label: "Appointments" },
    ],
    services: ["UI/UX", "Development"],
    link: "https://example.com",
  },
  {
    id: "atlas",
    title: "Atlas Architects",
    client: "Atlas & Co",
    category: "Web Design",
    year: "2025",
    image: atlas,
    tagline: "A portfolio as bold as the buildings.",
    challenge: "An award-winning firm with a template website that didn't reflect the scale and ambition of their work.",
    solution: "A cinematic, image-led site with full-bleed project stories, smooth page transitions and an easy CMS for new projects.",
    results: [
      { value: "+190%", label: "Time on site" },
      { value: "2", label: "Design awards" },
      { value: "+64%", label: "RFP inquiries" },
    ],
    services: ["Web Design", "Development", "CMS"],
    link: "https://example.com",
  },
  {
    id: "pulse",
    title: "Pulse Fitness",
    client: "Pulse Gyms",
    category: "Web App",
    year: "2024",
    image: pulse,
    tagline: "High-energy class booking for 14 gyms.",
    challenge: "Members booked classes through three different tools. Front-desk staff spent hours a day fixing double bookings.",
    solution: "One booking platform for web and mobile with live class capacity, waitlists and a streak-based rewards system.",
    results: [
      { value: "98%", label: "Online bookings" },
      { value: "-11h", label: "Admin per week" },
      { value: "+27%", label: "Retention" },
    ],
    services: ["Web App", "UI/UX"],
    link: "https://example.com",
  },
  {
    id: "verde",
    title: "Verde Organics",
    client: "Verde Skincare",
    category: "Branding",
    year: "2024",
    image: verde,
    tall: true,
    tagline: "Quiet luxury for clean skincare.",
    challenge: "A new skincare line launching into a crowded market needed to look premium from day one — on a startup budget.",
    solution: "A refined identity with an embossed leaf mark, deep-green palette and a launch site that sold out the first batch in 9 days.",
    results: [
      { value: "9 days", label: "First batch sold out" },
      { value: "4.2%", label: "Conversion rate" },
      { value: "+5k", label: "Waitlist sign-ups" },
    ],
    services: ["Branding", "Web Design", "E-commerce"],
    link: "https://example.com",
  },
  {
    id: "monolith",
    title: "Monolith Records",
    client: "Monolith Music",
    category: "Web Design",
    year: "2024",
    image: monolith,
    tagline: "An experimental home for an independent label.",
    challenge: "The label wanted a site as unconventional as its artists — but still fast and easy to update with every release.",
    solution: "A typographic, collage-style site with an audio player that keeps playing between pages and a release CMS.",
    results: [
      { value: "SOTD", label: "Awwwards honour" },
      { value: "+240%", label: "Merch sales" },
      { value: "0.9s", label: "First paint" },
    ],
    services: ["Web Design", "Development"],
    link: "https://example.com",
  },
];

export const STATS = [
  { value: 240, suffix: "+", label: "Projects delivered" },
  { value: 120, suffix: "+", label: "Happy clients" },
  { value: 8, suffix: "", label: "Years in the game" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export const TESTIMONIALS = [
  { quote: "Formant didn't just redesign our store — they rethought how we sell. Revenue more than doubled in four months.", name: "Ingrid Solberg", role: "Founder, Nordvik" },
  { quote: "The most organised agency we've worked with. Weekly demos, zero surprises, and a product our customers actually love.", name: "Daniel Okafor", role: "CPO, Orbit Pay" },
  { quote: "They understood our brand better than we did. The new identity feels like us, just sharper.", name: "Tasnim Rahman", role: "Co-founder, Kaffa" },
  { quote: "Fast, thoughtful and genuinely creative. Our site went from embarrassing to award-winning.", name: "Marco Bellini", role: "Partner, Atlas & Co" },
  { quote: "Two years of maintenance and not one hour of downtime. They feel like our in-house team.", name: "Priya Nair", role: "Head of Digital, Pulse" },
  { quote: "We launched in six weeks and sold out our first batch in nine days. Enough said.", name: "Léa Martin", role: "CEO, Verde Organics" },
];

export type Founder = {
  name: string;
  role: string;
  focus: string;
  image: string;
  bio: string;
  skills: string[];
  links: { label: string; href: string }[];
};

export const FOUNDERS: Founder[] = [
  {
    name: "Ashikur Rahman",
    role: "Co-Founder",
    focus: "Engineering Systems & Performance",
    image: ashikurPhoto.url,
    bio: "Owns the engineering layer: TypeScript architecture, edge delivery and performance budgets measured on real devices.",
    skills: ["React 19 & TypeScript", "Performance testing", "API integrations", "Core Web Vitals"],
    links: [
      { label: "Portfolio", href: "https://example.com" },
      { label: "GitHub", href: "https://github.com" },
      { label: "WhatsApp", href: "https://wa.me/8801712345678" },
    ],
  },
  {
    name: "Mashrafe Molla",
    role: "Co-Founder",
    focus: "UI Direction & Frontend Architecture",
    image: mashrafePhoto.url,
    bio: "Shapes the interface language: type hierarchy, editorial spacing and the interaction details that make a page feel considered.",
    skills: ["Design systems", "Editorial layout", "Motion design", "Brand craft"],
    links: [
      { label: "Portfolio", href: "https://example.com" },
      { label: "GitHub", href: "https://github.com" },
      { label: "WhatsApp", href: "https://wa.me/8801712345678" },
    ],
  },
];

export const INDUSTRIES = [
  { icon: "rocket", title: "Startups", text: "From first pitch deck to launch-day website — fast, lean and investor-ready." },
  { icon: "cloud", title: "SaaS", text: "Marketing sites, onboarding flows and dashboards that turn trials into customers." },
  { icon: "bag", title: "E-commerce", text: "Online stores with clean product pages and checkouts that convert." },
  { icon: "building", title: "Enterprise brands", text: "Design systems and multi-site builds that scale across teams and markets." },
  { icon: "heart", title: "Health & Wellness", text: "Calm, accessible experiences that build trust from the first click." },
  { icon: "coffee", title: "Hospitality & Lifestyle", text: "Image-led sites for cafés, hotels and brands people want to visit." },
] as const;

export const VALUES = [
  { title: "Craft over templates", text: "Every project is designed from a blank canvas, for your business only." },
  { title: "Radical clarity", text: "Fixed quotes, weekly updates and plain-language reports. No jargon, no surprises." },
  { title: "Performance first", text: "Beautiful is not enough. Our sites load fast, rank well and convert." },
  { title: "Partners, not vendors", text: "We stay long after launch — most clients have been with us for years." },
];

export const BUDGET_MIN = 1000;
export const BUDGET_MAX = 50000;
export const TIMELINES = ["ASAP (< 1 month)", "1–2 months", "3–6 months", "Flexible"];
