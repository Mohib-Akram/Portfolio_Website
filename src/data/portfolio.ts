export type SkillLevelLabel =
  | 'Comfortable'
  | 'Working knowledge'
  | 'Foundational'
  | 'Applied in projects';

export interface SkillItem {
  name: string;
  level: SkillLevelLabel;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  isCurrent?: boolean;
  bullets: string[];
  tech: string[];
}

export interface ProjectLink {
  label: string;
  url: string; // Empty string => placeholder (not yet linked)
  kind: 'live' | 'pdf' | 'github' | 'video' | 'linkedin';
}

export interface TeamMember {
  name: string;
  initials: string;
  role?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  tagline?: string;
  event?: string;
  featured?: boolean;
  categories: Array<'Hackathon' | 'AI & Automation' | 'Full-Stack' | 'Mobile' | 'Web'>;
  overview: string;
  features: string[];
  techStack: string[];
  links: ProjectLink[];
  team?: TeamMember[];
  /**
   * PLACEHOLDER: Fill in your exact individual role on the Hisaab.Bot team.
   * Left intentionally blank so nothing is assumed.
   */
  myRole?: string;
  /** Pilot targets only — NOT achieved results */
  pilotGoals?: Array<{ label: string; target: string }>;
  roadmap?: Array<{ phase: string; label: string; detail: string }>;
  visualType?:
    | 'hisaab-bot'
    | 'sales-agent'
    | 'finance-assistant'
    | 'investor-app';
}

export interface AcademicProjectItem {
  id: string;
  title: string;
  stack: string[];
  description: string;
  linkedinUrl: string; // PLACEHOLDER: Replace with your LinkedIn post/project URL
}

export interface HackathonItem {
  id: string;
  event: string;
  badge: string;
  title: string;
  summary: string;
  result?: string;
  communityNote?: string;
  links?: Array<{ label: string; url: string; kind: 'linkedin' | 'instagram' }>;
  resultPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  stage: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight?: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  credentialUrl?: string; // PLACEHOLDER: Optional certificate verification link
}

export const PLACEHOLDERS: {
  myRole: string;
  hackathonResult: string;
  githubUrl: string;
  linkedinUrl: string;
} = {
  /**
   * Fill in your exact contribution/role in the Hisaab.Bot hackathon team.
   */
  myRole: '',
  /**
   * Fill in the DevFest Hackathon 2026 outcome (e.g., "Participant", "Finalist", "Winner").
   * Leave empty to avoid assuming any ranking.
   */
  hackathonResult: '',
  /**
   * GitHub & LinkedIn profile URLs.
   */
  githubUrl: 'https://github.com/Mohib-Akram',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-mohib-akram-6b0b052a0/',
};

export const PORTFOLIO = {
  meta: {
    name: 'Muhammad Mohib Akram',
    initials: 'MMA',
    title: 'Computer Science Student • Software Engineer Intern',
    location: 'Karachi, Pakistan',
    educationShort: 'BS Computer Science, SSUET (Expected 2027)',
    email: 'muhammadmohibakram@gmail.com',
    phone: '0314-6594144',
    phoneHref: 'tel:+923146594144',
    cvPath: '/Muhammad_Mohib_Akram_CV.pdf',
    profilePhoto: '/profile.jpg',
    githubUrl: PLACEHOLDERS.githubUrl,
    linkedinUrl: PLACEHOLDERS.linkedinUrl,
    tagline: 'Building practical backend systems, web apps, and AI-assisted tools.',
    languagesSpoken: [
      { name: 'Urdu', proficiency: 'Fluent' },
      { name: 'English', proficiency: 'Professional Working' },
    ],
  },

  hero: {
    typingSequence: [
      'Computer Science Student',
      1800,
      'Software Engineer Intern',
      1800,
      'Backend & Web Developer',
      1800,
      'NestJS • Flutter',
      1800,
      'Hackathon Builder',
      1800,
    ] as Array<string | number>,
    subline: 'Karachi, Pakistan • BS Computer Science, SSUET (Expected 2027)',
    pillText: 'DevFest Hackathon 2026 • Built Hisaab.Bot',
    floatingChips: [
      { label: 'NestJS', position: 'top-4 -left-4 sm:-left-10' },
      { label: 'Flutter', position: 'top-16 -right-4 sm:-right-12' },
      { label: 'Python', position: 'bottom-20 -left-5 sm:-left-12' },
      { label: 'MySQL', position: 'bottom-6 -right-2 sm:-right-8' },
      { label: 'Node.js', position: '-bottom-4 left-1/2 -translate-x-1/2' },
    ],
  },

  about: {
    paragraphs: [
      'I am a seventh-semester Computer Science student at Sir Syed University of Engineering & Technology (SSUET) with a 3.86 CGPA and hands-on internship experience across software engineering, web development, and data science.',
      'Currently, I work as a Software Engineer Intern at Qist Bazaar (NASTP), contributing to a NestJS-based Human Resource Management System (HRMS) inside a production codebase. I have a solid foundation in backend and web development, working knowledge of Flutter, and a foundational understanding of AI, machine learning, and data science.',
      'I enjoy turning real-world problems into working software. Beyond coursework and internships, I stay active in coding workshops, tech events, and the Computer Science Society — and recently built Hisaab.Bot with a six-person team at the DevFest Hackathon 2026.',
    ],
    stats: [
      { label: 'CGPA', value: 3.86, decimals: 2, suffix: '' },
      { label: 'Semester', value: 7, decimals: 0, suffix: 'th' },
      { label: 'Internships', value: 3, decimals: 0, suffix: '' },
      { label: 'Major Projects', value: 4, decimals: 0, suffix: '' },
      { label: 'Hackathons', value: 2, decimals: 0, suffix: '' },
    ],
    editorObject: `{
  role: "Software Engineer Intern",
  location: "Karachi, Pakistan",
  focus: ["Backend", "Web Dev", "Flutter"],
  currently: "NestJS HRMS @ Qist Bazaar",
  education: "BS CS, SSUET (7th Sem, CGPA 3.86)",
  recentBuild: "Hisaab.Bot (DevFest 2026)"
}`,
  },

  skills: {
    languages: [
      { name: 'Python', level: 'Comfortable' },
      { name: 'C#', level: 'Working knowledge' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'PHP', level: 'Working knowledge' },
      { name: 'Dart', level: 'Working knowledge' },
    ] as SkillItem[],
    backend: [
      { name: 'NestJS', level: 'Comfortable', note: 'Used in production HRMS internship' },
      { name: 'Node.js', level: 'Comfortable', note: 'APIs, webhooks & cron workers' },
      { name: 'Express', level: 'Comfortable', note: 'REST services & middleware' },
      { name: 'REST APIs', level: 'Comfortable', note: 'Auth, CRUD & integrations' },
    ] as SkillItem[],
    frontendMobile: [
      { name: 'HTML', level: 'Comfortable', note: 'Semantic structure & accessibility' },
      { name: 'CSS', level: 'Comfortable', note: 'Responsive layouts & modern styling' },
      { name: 'Bootstrap', level: 'Working knowledge', note: 'Rapid grid-based UI building' },
      { name: 'React', level: 'Working knowledge', note: 'Component-driven web apps with Vite' },
      { name: 'Flutter', level: 'Working knowledge', note: 'Mobile UI, navigation & state mgmt' },
    ] as SkillItem[],
    databases: [
      { name: 'MySQL', level: 'Comfortable', note: 'Relational schemas & SQL queries' },
      { name: 'MySQL Workbench', level: 'Working knowledge', note: 'Modelling & query inspection' },
      { name: 'Supabase / Postgres', level: 'Working knowledge', note: 'Used in full-stack & bot projects' },
      { name: 'Firestore', level: 'Working knowledge', note: 'Document storage with Cloud Functions' },
    ] as SkillItem[],
    aiData: [
      { name: 'LLM APIs', level: 'Applied in projects', note: 'Structured extraction & WhatsApp bots' },
      { name: 'AI Basics', level: 'Foundational', note: 'Core concepts & prompt workflows' },
      { name: 'Machine Learning', level: 'Foundational', note: 'Introductory concepts & coursework' },
      { name: 'Data Science', level: 'Foundational', note: 'Basic Python analysis & handling' },
    ] as SkillItem[],
    tools: [
      { name: 'Git', level: 'Comfortable', note: 'Branching, commits & collaboration' },
      { name: 'GitHub', level: 'Comfortable', note: 'Code hosting & pull requests' },
      { name: 'VS Code', level: 'Comfortable', note: 'Daily development environment' },
    ] as SkillItem[],
    other: [
      { name: 'Adobe Photoshop', level: 'Working knowledge', note: 'Graphics & image editing' },
      { name: 'Microsoft Office', level: 'Comfortable', note: 'Docs, sheets & presentations' },
    ] as SkillItem[],
    softSkills: ['Problem Solving', 'Communication', 'Teamwork'],
  },

  experience: [
    {
      id: 'qist-bazaar',
      role: 'Software Engineer Intern',
      company: 'Qist Bazaar (NASTP)',
      location: 'Karachi',
      period: 'Present',
      isCurrent: true,
      bullets: [
        "Working on the company's Human Resource Management System (HRMS), built on NestJS.",
        'Contributing to backend development in a production codebase, collaborating with the team on features and code quality.',
      ],
      tech: ['NestJS', 'TypeScript', 'Node.js', 'REST APIs', 'Git'],
    },
    {
      id: '10pearls',
      role: 'Data Science Intern',
      company: '10Pearls',
      period: 'Internship Program',
      bullets: [
        'Worked on data science tasks as part of an industry internship program.',
        'Used Python for basic data analysis and data handling tasks.',
      ],
      tech: ['Python', 'Data Analysis', 'Data Handling'],
    },
    {
      id: 'digitech-infra',
      role: 'Web Development Intern',
      company: 'Digitech Infra',
      period: 'Internship Program',
      bullets: [
        'Built and maintained web application features using modern web technologies.',
        'Worked across frontend and backend components under team guidance.',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'hisaab-bot',
      title: 'Hisaab.Bot',
      subtitle: 'WhatsApp Finance Assistant',
      tagline: 'Aap ka paisa, aap ki zubaan mein. (Your money, in your language.)',
      event: 'DevFest Hackathon 2026 (GDG)',
      featured: true,
      categories: ['Hackathon', 'AI & Automation', 'Full-Stack'],
      myRole: PLACEHOLDERS.myRole,
      team: [
        { name: 'Taha Haider Khan (Team Lead)', initials: 'TH', role: 'Team Lead' },
        { name: 'Abdul Haseeb Qazi', initials: 'AH' },
        { name: 'Muhammad Mohib', initials: 'MM' },
        { name: 'Muhammad Wahaj Khan', initials: 'MW' },
        { name: 'Sumeet', initials: 'S' },
        { name: 'Syed Hassan Ahmed', initials: 'SH' },
      ],
      overview:
        'A personal finance assistant that lives inside WhatsApp. Built with a team of six at DevFest Hackathon 2026, it reads bank alerts automatically, understands Roman Urdu text, voice notes and receipt photos, remembers who paid whom, flags unrecognised transactions, and helps users work toward a savings target.',
      features: [
        'Auto-detection of transactions: checks Gmail every 5 minutes, picks out bank alert emails, and saves each debit and credit (amount, type, date, bank, other party). Google sign-in, read-only access, no passwords stored, duplicate-safe.',
        'Person-to-Person (P2P) tracking: asks once who a payee is (Rider, Dost, Customer, Family, Bill) and remembers them afterwards; answers questions like "Kis ne paise bheje?" and "Water bill diya?".',
        'Unknown payee alerts for first-time names, unusual amounts, or late-night debits.',
        'Text, voice note, or receipt photo logging powered by Groq (LLM, Vision OCR, and Whisper).',
        '25% savings target that can be adjusted with a single message.',
        'Exact totals: AI only reads and parses messages — every total comes from a database query so numbers are never guessed.',
        'Weekly summary and a monthly two-page PDF money report sent on WhatsApp when the user replies "report".',
      ],
      techStack: [
        'Node.js',
        'Express',
        'WhatsApp Cloud API',
        'Groq (LLM, Vision, Whisper)',
        'Supabase Postgres',
        'Gmail API (OAuth)',
        'node-cron',
      ],
      pilotGoals: [
        { label: 'Amount accuracy', target: '97%+' },
        { label: 'Capture rate', target: '70%+' },
        { label: 'Logging time', target: '< 10 s' },
      ],
      roadmap: [
        { phase: '01', label: 'Pilot', detail: 'Real-world testing with everyday alerts' },
        { phase: '02', label: 'Multi-bank ledger', detail: 'Unified view across local bank alerts' },
        { phase: '03', label: 'Reports & tax', detail: 'Richer summaries & tax-ready exports' },
        { phase: '04', label: 'Business & open banking', detail: 'Merchant tracking & bank APIs' },
      ],
      links: [
        { label: 'Live Site', url: 'https://hisaabbot.netlify.app/', kind: 'live' },
        {
          label: 'Sample PDF Report',
          url: 'https://hisaabbot.netlify.app/assets/Hisaab_Bot_Money_Report_Nov_2026.pdf',
          kind: 'pdf',
        },
        { label: 'GitHub', url: '', kind: 'github' }, // PLACEHOLDER
        { label: 'Demo Video', url: '', kind: 'video' }, // PLACEHOLDER
        { label: 'LinkedIn Post', url: '', kind: 'linkedin' }, // PLACEHOLDER
      ],
      visualType: 'hisaab-bot',
    },
    {
      id: 'whatsapp-sales-agent',
      title: 'WhatsApp AI Sales Agent',
      subtitle: 'Automated Customer Query & Negotiation Bot',
      categories: ['AI & Automation', 'Full-Stack'],
      overview:
        'A WhatsApp bot that answers customer queries — availability, prices, timings, location, and product photos — using live inventory data stored in Supabase, paired with controlled price-negotiation logic and a web portal for managing inventory.',
      features: [
        'Live inventory lookup from Supabase for availability, prices, timings, location, and photos.',
        'Controlled price-negotiation rules to respond consistently within allowed bounds.',
        'Companion web portal for updating and managing inventory records.',
      ],
      techStack: ['LLM API', 'Supabase', 'WhatsApp API'],
      links: [
        { label: 'GitHub', url: '', kind: 'github' }, // PLACEHOLDER
        { label: 'Demo Video', url: '', kind: 'video' }, // PLACEHOLDER
      ],
      visualType: 'sales-agent',
    },
    {
      id: 'ai-finance-assistant',
      title: 'AI WhatsApp Personal Finance Assistant',
      subtitle: 'Automated Gmail Bank Alert & Expense Tracker',
      categories: ['AI & Automation', 'Full-Stack'],
      overview:
        'A multi-user WhatsApp assistant that detects bank transactions from Gmail alerts, accepts manual expense entries in both Roman Urdu and English, categorizes spending with an LLM, and generates monthly and category-wise summaries.',
      features: [
        'Gmail bank transaction detection via Google OAuth 2.0 with duplicate-email protection.',
        'Manual expense entry in Roman Urdu and English with LLM categorization.',
        'Multi-user, multi-bank support with monthly and category-wise summaries.',
      ],
      techStack: [
        'Firebase Cloud Functions',
        'Firestore',
        'WhatsApp Cloud API',
        'Gmail API',
        'Google OAuth 2.0',
        'LLM API',
      ],
      links: [
        { label: 'GitHub', url: '', kind: 'github' }, // PLACEHOLDER
        { label: 'LinkedIn Post', url: '', kind: 'linkedin' }, // PLACEHOLDER
      ],
      visualType: 'finance-assistant',
    },
    {
      id: 'investor-inventory-app',
      title: 'Investor & Inventory Management Web App',
      subtitle: 'Full-Stack Operations & Read-Only Investor Portal',
      categories: ['Full-Stack', 'Web'],
      overview:
        'A full-stack web application built from scratch covering investor fund tracking, profit-split calculation, supplier credit, and customer receivables, complete with a read-only investor portal deployed on Vercel and Render.',
      features: [
        'Investor fund tracking with automated profit-split calculations.',
        'Supplier credit and customer receivables management.',
        'Dedicated read-only investor portal for transparent visibility.',
        'Frontend deployed on Vercel and backend API hosted on Render.',
      ],
      techStack: ['React (Vite)', 'Node.js', 'Express', 'Supabase', 'Vercel', 'Render'],
      links: [
        { label: 'Live Demo', url: '', kind: 'live' }, // PLACEHOLDER
        { label: 'GitHub', url: '', kind: 'github' }, // PLACEHOLDER
      ],
      visualType: 'investor-app',
    },
  ] as ProjectItem[],

  academicProjects: [
    {
      id: 'movie-booking',
      title: 'Concurrent Online Movie Ticket Booking System',
      stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      description:
        'Ticket booking website backed by PHP and MySQL supporting booking flows, data insertion, and structured retrieval.',
      linkedinUrl: '', // PLACEHOLDER: Add your LinkedIn post URL
    },
    {
      id: 'perfume-store',
      title: 'Perfume Store App',
      stack: ['Flutter', 'Dart'],
      description:
        'Responsive e-commerce style mobile app built with Material Design, a custom sidebar, navigation flows, and dark mode.',
      linkedinUrl: '', // PLACEHOLDER: Add your LinkedIn post URL
    },
  ] as AcademicProjectItem[],

  hackathon: {
    event: 'DevFest Hackathon 2026 (GDG)',
    project: 'Hisaab.Bot',
    summary: 'Built Hisaab.Bot with a team of six at DevFest Hackathon 2026 (GDG).',
    /**
     * Leave empty until you fill in your exact result in PLACEHOLDERS.hackathonResult
     */
    result: PLACEHOLDERS.hackathonResult,
    communityNote: 'Active in coding workshops, tech events, and the Computer Science Society.',
  },

  hackathons: [
    {
      id: 'bahria-agentic-ai',
      event: 'Bahria University • Agentic AI Hackathon',
      badge: 'Runner-Up',
      title: 'Runner-Up among 31 teams',
      summary:
        'Competed in an Agentic AI Hackathon at Bahria and finished as Runner-Up out of 31 teams.',
      result: 'Runner-Up (31 teams)',
      links: [
        {
          label: 'LinkedIn Post',
          url: 'https://lnkd.in/p/eh5_RjmC',
          kind: 'linkedin',
        },
        {
          label: 'Instagram Post',
          url: 'https://www.instagram.com/p/DgYG-r4gGQ7/?img_index=1',
          kind: 'instagram',
        },
      ],
    },
    {
      id: 'devfest-2026',
      event: 'DevFest Hackathon 2026 (GDG)',
      badge: 'GDG • 2026',
      title: 'Built Hisaab.Bot with a team of six',
      summary: 'Built Hisaab.Bot with a team of six at DevFest Hackathon 2026 (GDG).',
      result: PLACEHOLDERS.hackathonResult,
      resultPlaceholder: true,
      communityNote: 'Active in coding workshops, tech events, and the Computer Science Society.',
    },
  ] as HackathonItem[],

  education: [
    {
      id: 'intermediate',
      stage: 'Foundation',
      degree: 'Intermediate (Pre-Engineering)',
      institution: 'Adamjee Government Science College',
      location: 'Karachi',
      period: '2021 – 2023',
      details: 'Completed Pre-Engineering studies building core analytical and mathematics foundations.',
    },
    {
      id: 'bscs',
      stage: 'Undergraduate',
      degree: 'BS Computer Science',
      institution: 'Sir Syed University of Engineering & Technology (SSUET)',
      location: 'Karachi',
      period: '2023 – 2027 (Expected)',
      highlight: 'Currently 7th Semester • CGPA: 3.86',
      details: 'Focusing on software engineering, backend architecture, databases, web & mobile development.',
    },
    {
      id: 'graduation',
      stage: 'Milestone',
      degree: 'Graduation 2027',
      institution: 'SSUET, Karachi',
      location: 'Karachi',
      period: 'Expected 2027',
      details: 'Targeting software engineering roles building reliable backend and full-stack systems.',
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'ned-flutter',
      title: 'Mobile App Development with Flutter & Dart',
      issuer: 'NED Academy',
      date: 'July 2025',
      description:
        'Hands-on training covering multiple UI screens, navigation, state management, and capstone projects in Flutter.',
      skills: ['Flutter', 'Dart', 'UI Screens', 'Navigation', 'State Management', 'Capstone Projects'],
      credentialUrl: '', // PLACEHOLDER: Optional verification link
    },
  ] as CertificationItem[],
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Hackathon' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
