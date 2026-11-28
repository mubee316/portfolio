// Everything on the site comes from this file. Edit here, not in the components.

// Change this one line when the .dev domain is live.
export const siteUrl = "https://mubarak-olalekan.vercel.app";

export const profile = {
  name: "Mubarak Olalekan",
  role: "Software Engineer",
  email: "mubarakolalekan316@gmail.com",
  phone: "+234 904 622 0634",
  phoneHref: "tel:+2349046220634",
  whatsapp: "https://wa.me/2349046220634",
  github: "https://github.com/mubee316",
  linkedin: "https://www.linkedin.com/in/mubarak-olalekan",
  resume: "/Mubarak_Olalekan_CV.pdf",
  location: "Nigeria (WAT, UTC+1). Remote worldwide.",
  headline:
    "I build the parts of a web product where people sign in, pay, and trust you with their data.",
  intro:
    "Software engineer focused on the frontend, working in React, Next.js and TypeScript. I've shipped Paystack and Interswitch payments, authentication flows and production security fixes across media, fintech and marketplace products.",
  status:
    "Currently building CheckEdgar's admin panel and public site. Open to remote frontend roles.",
};

export type Project = {
  name: string;
  kind: string;
  years: string;
  url?: string;
  urlLabel?: string;
  summary: string;
  built: string[];
  stack: string[];
  // Optional: drop a 1600x1000 screenshot in /public/work and set the path here.
  image?: string;
};

export const projects: Project[] = [
  {
    name: "CheckEdgar",
    kind: "Digital media and events platform",
    years: "2026 – now",
    url: "https://checkedgar.com",
    urlLabel: "checkedgar.com",
    summary:
      "A Nigerian media platform with editorial, entertainment and serial content, plus live events. I own the frontend: the admin panel the team publishes from and the public site readers use.",
    built: [
      "Admin panel in Vite and React with four content editors (Editorial, Entertainment, Serial, Community) and analytics dashboards.",
      "Ticketing for a live comedy show: a 35-seat map, Paystack checkout and door check-in for staff.",
      "Rebuilt the editorial reader template, raising its Lighthouse performance score from 43 to 62.",
    ],
    stack: ["React", "Vite", "Next.js", "Paystack"],
  },
  {
    name: "WorkLink",
    kind: "Marketplace for skilled artisans",
    years: "2026",
    url: "https://work-link-three.vercel.app",
    urlLabel: "Live demo",
    summary:
      "Connects customers with verified artisans in Nigeria. I built it end to end, frontend and backend.",
    built: [
      "Multi-step artisan onboarding with NIN verification.",
      "Interswitch Web Checkout for customer payments and the Single Transfer API for artisan payouts.",
      "Real-time chat between customers and artisans over WebSockets.",
      "Artisan search and matching powered by the Anthropic API.",
    ],
    stack: ["React", "Node.js", "Express", "Firestore", "Interswitch", "Anthropic API"],
  },
  {
    name: "VibesMeet",
    kind: "Social media app",
    years: "2024 – 2026",
    url: "https://vibesmeet.com",
    urlLabel: "vibesmeet.com",
    summary:
      "A production social app. I joined as an intern and moved to full time on the frontend team.",
    built: [
      "Home feed, stories and social interactions.",
      "A PIN-based second step at sign-in, alongside standard credentials.",
    ],
    stack: ["React", "Redux", "Chakra UI"],
  },
  {
    name: "Alafia",
    kind: "AI health companion",
    years: "2026",
    url: "https://alafia-xi.vercel.app",
    urlLabel: "Live demo",
    summary:
      "A health app for patients and practitioners: ask health questions, check symptoms, look up medicines and message a consultant. It gives general health information, not medical advice.",
    built: [
      "An AI health assistant and a symptom checker that returns a structured triage with suggested next steps, built on the Anthropic API.",
      "Medicine search covering uses, dosage, side effects and interaction warnings.",
      "A directory of verified consultants by specialty, with real-time messaging and a dashboard for appointments and history.",
    ],
    stack: ["Next.js", "Anthropic API", "Real-time messaging"],
  },

];

export type Role = {
  company: string;
  title: string;
  dates: string;
  current?: boolean;
  summary: string;
};

export const experience: Role[] = [
  {
    company: "CheckEdgar",
    title: "Frontend Developer, contract",
    dates: "Aug 2026 – Present",
    current: true,
    summary:
      "Frontend for a media and events platform: the React admin panel, the Next.js public site, reader sign-in wired to the backend API, and event ticketing with Paystack.",
  },
  {
    company: "Crystalveey",
    title: "Frontend Developer, contract",
    dates: "Nov 2025 – Jul 2026",
    summary:
      "Sole frontend engineer on six production sites (travel booking, e-commerce, charity) on Next.js, Firebase and Vercel. Cleaned leaked credentials out of git history, tightened Firestore and Storage rules, patched CVE-2025-29927, and handed over with full documentation.",
  },
  {
    company: "Chanor",
    title: "Frontend Developer, contract",
    dates: "Oct 2025 – Dec 2025",
    summary:
      "Web and React Native frontends for a voice-first banking app, pre-launch. Built the homepage and part of the voice AI integration.",
  },
  {
    company: "VibesMeet",
    title: "Frontend Developer",
    dates: "Dec 2024 – Mar 2026",
    summary:
      "Started as an intern, moved to full time. Built the feed, stories and social features, and a PIN-based second step at sign-in.",
  },
];

export const education = [
  "B.Tech Cyber Security, LAUTECH (in progress, 2027)",
  "ISC2 Certified in Cybersecurity (CC)",
  "Diploma in Frontend Development, AltSchool Africa (2023)",
];

export const skills: { group: string; items: string }[] = [
  { group: "Frontend", items: "TypeScript, React, Next.js, React Native, Tailwind CSS, Redux Toolkit" },
  { group: "Backend", items: "Node.js, Express, REST APIs, Firebase (Auth, Firestore, Storage)" },
  { group: "Payments and AI", items: "Paystack, Interswitch, Anthropic API" },
  { group: "Security", items: "Auth flows, Firestore rules, secret rotation, dependency patching" },
];

export const faq: { q: string; a: string }[] = [
  {
    q: "Where are you based?",
    a: "Nigeria, on West Africa Time (UTC+1). I work remotely with teams in any time zone and overlap well with UK and European hours.",
  },
  {
    q: "What do you work on?",
    a: "The frontend of web products: React and Next.js apps, dashboards, payment flows and sign-in. I'm comfortable on Node.js, Express and Firebase when a feature needs the backend too.",
  },
  {
    q: "Are you available?",
    a: "Yes. I'm open to full-time remote roles and contract work, and I can start immediately.",
  },
  {
    q: "How do we start?",
    a: "Send me an email with what you're building and where you need help.",
  },
];

export const note = {
  slug: "cleaning-up-six-production-sites",
  title: "Cleaning up six production sites I inherited",
  date: "2026",
  summary:
    "Leaked keys in git history, open database rules and a known Next.js auth bypass. What I fixed first, and why the order mattered.",
};
