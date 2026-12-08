/**
 * Single source of truth for portfolio content, taken from Gerald's résumé.
 * Edit here; every page reads from this file.
 */

export const profile = {
  name: "Gerald Hero C. Hug",
  shortName: "Gerald Hug",
  role: "Customer Service & Quality Control",
  location: "Angeles City, Pampanga, Philippines",
  email: "geraldhug92@gmail.com",
  phoneDisplay: "0920 567 9254",
  phoneHref: "+639205679254",
  intro:
    "I’m Gerald, a customer service representative and former quality control analyst from Angeles City. Since 2015 I’ve helped customers get clear answers, audited work before it reached the public, and kept teams trained and on schedule.",
  summary: [
    "I’m a customer experience professional who has worked across the whole floor: answering customers on the phone, chat and email, auditing products and ads as a quality control analyst, and leading a team as a team leader.",
    "I’m motivated, quick to learn, and at my best in fast-paced environments. I care about getting the details right, contributing to my team, and giving every customer service they’re glad they received. I’m always building new skills, from design tools like Canva and Photoshop to keeping up with AI.",
  ],
} as const;

export type Role = {
  company: string;
  title: string;
  tag: string;
  period: string;
  current?: boolean;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: "Tata Consultancy Services",
    title: "Call Center Customer Service Representative",
    tag: "CSR",
    period: "Apr 2025 — Present",
    current: true,
    highlights: [
      "Handle high-volume inbound calls, chats, and email inquiries from current and prospective subscribers with professionalism and patience.",
      "Follow company compliance guidelines, data privacy regulations, and quality assurance standards on every interaction.",
      "Present promotional offers, bundle discounts, and value-added services clearly and persuasively.",
    ],
  },
  {
    company: "Majorel Inc.",
    title: "Quality Control Analyst",
    tag: "QC",
    period: "Jul 2018 — Apr 2025",
    highlights: [
      "Ensured the quality and safety of products by running tests, identifying defects, and reporting errors.",
      "Audited products and processes to find areas for improvement before goods reached consumers.",
      "Reviewed social media ads and provided quality control for a technology client.",
    ],
  },
  {
    company: "iQor Philippines, Inc.",
    title: "Call Center Customer Service Representative",
    tag: "CSR",
    period: "Aug 2017 — Mar 2018",
    highlights: [
      "Assisted an average of 550 clients each week in a fast-paced, high-volume environment.",
      "Consistently met performance benchmarks for speed, accuracy, and average handle time (AHT).",
      "Supported customers by providing information, answering questions, resolving issues, and selling the company’s services over the phone.",
    ],
  },
  {
    company: "247 Business Services Inc.",
    title: "Team Leader / Team Manager",
    tag: "TL",
    period: "Apr 2015 — 2016",
    highlights: [
      "Mentored and guided employees so everyone was trained in product knowledge and capable of their assigned duties.",
      "Set goals for the team and tracked progress against them.",
      "Prepared and managed work schedules to ensure sufficient coverage.",
    ],
  },
];

export const strengths = [
  {
    label: "01 / On the line",
    title: "Customer support",
    body: "Phone, chat, and email support at Tata Consultancy Services and iQor, including about 550 clients a week while meeting speed, accuracy, and AHT targets.",
  },
  {
    label: "02 / In the audit",
    title: "Quality control",
    body: "Almost seven years at Majorel testing products, reporting defects, auditing processes, and reviewing social media ads for a technology client.",
  },
  {
    label: "03 / With the team",
    title: "Team leadership",
    body: "As a team leader at 247 Business Services: training people in product knowledge, setting goals, tracking progress, and building schedules.",
  },
];

export const education = [
  {
    title: "Computer Hardware Servicing NC II",
    school: "AMA Computer Learning Center",
    year: "May 2012",
    body: "Installing, configuring and maintaining computer systems and networks, with hands-on diagnosis and troubleshooting.",
  },
  {
    title: "Computer Science",
    school: "Asian Institute of Computer Studies",
    year: "2010 — 2012",
    body: "Computing concepts and theory, algorithmic foundations, and designing software to solve computing problems.",
  },
];

export const skillGroups = [
  {
    title: "Customer experience",
    items: ["Customer service", "Problem solving", "Attention to detail", "Organization & time management", "English, spoken and written"],
  },
  {
    title: "Tools & software",
    items: ["Office suite", "Data entry", "Canva", "Adobe Photoshop", "Video editing"],
  },
  {
    title: "Technical",
    items: ["Basic web development", "Computer hardware servicing", "AI tools"],
  },
];
