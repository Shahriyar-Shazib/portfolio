import { NavItem, Skill, Experience, Project, Stat } from '@/types';

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const stats: Stat[] = [
  { label: 'Years Experience', value: '4+', description: 'Building production-grade systems' },
  { label: 'Projects Delivered', value: '20+', description: 'Across diverse industries' },
  { label: 'Technologies', value: '15+', description: 'In daily active use' },
  { label: 'Team Collaborations', value: '3', description: 'Companies worked with' },
];

export const skills: Skill[] = [
  // Backend
  { name: 'Laravel', category: 'backend', level: 95 },
  { name: 'PHP', category: 'backend', level: 92 },
  { name: 'REST APIs', category: 'backend', level: 90 },
  { name: 'Sanctum', category: 'backend', level: 88 },
  // Frontend
  { name: 'React', category: 'frontend', level: 85 },
  { name: 'JavaScript', category: 'frontend', level: 88 },
  { name: 'jQuery', category: 'frontend', level: 80 },
  // Database
  { name: 'MySQL', category: 'database', level: 88 },
  { name: 'MS SQL', category: 'database', level: 78 },
  // DevOps
  { name: 'AWS', category: 'devops', level: 72 },
  { name: 'Linux', category: 'devops', level: 80 },
  // Tools
  { name: 'Git', category: 'tools', level: 92 },
  { name: 'GitHub', category: 'tools', level: 90 },
  { name: 'GitLab', category: 'tools', level: 85 },
];

export const experiences: Experience[] = [
  {
    company: 'Analyzen Bangladesh Ltd',
    role: 'Software Developer',
    period: '2024 – Present',
    startDate: '2024',
    endDate: null,
    current: true,
    description: [
      'Developing and maintaining scalable web applications using Laravel & React',
      'Architecting RESTful APIs consumed by mobile and web clients',
      'Collaborating with cross-functional teams in an Agile environment',
      'Implementing secure authentication with Laravel Sanctum',
      'Optimizing database queries for high-traffic endpoints',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'AWS', 'Docker', 'Git'],
  },
  {
    company: 'E-Soft BD',
    role: 'Full Stack Developer',
    period: '2024',
    startDate: '2024',
    endDate: '2024',
    description: [
      'Built enterprise-level ERP modules with Laravel backend',
      'Developed dynamic frontends with React and jQuery',
      'Integrated third-party payment gateways and SMS APIs',
      'Maintained CI/CD pipelines on GitLab',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'GitLab', 'jQuery'],
  },
  {
    company: 'GeeksnTechnology Ltd',
    role: 'Junior Software Developer',
    period: '2021 – 2024',
    startDate: '2021',
    endDate: '2024',
    description: [
      'Built SSPPOS — a full-featured Point of Sale system with inventory & reporting',
      'Developed Investors Voice financial analytics platform',
      'Created multiple client portals and admin dashboards',
      'Contributed to code reviews and maintained coding standards',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap'],
  },
];

export const projects: Project[] = [
  {
    id: 'microzen-2',
    title: 'Microzen 2.0',
    description:
      'Modular microfinance ERP with one sign-in across HRM, MIS, finance and inventory.',
    longDescription:
      'Microzen 2.0 is a modular enterprise platform built at Analyzen for microcredit operations \u2014 members, loans, disbursement, collection and compliance, from field officer to executive. Each business domain ships as its own front-end application behind a shared authentication gateway, so one sign-in carries a user across every module with access scoped to their role, permission set and branch. The admin module governs the system itself: organisation setup and organogram, users, roles and permissions, and which modules and features each organisation can reach. HRM, MIS, FIS and IMS sit on top of that foundation, with reporting and dashboard modules in progress.',
    technologies: [
      'Laravel',
      'React 18',
      'Redux Toolkit',
      'React Router',
      'Vite',
      'Bootstrap 5',
      'Formik',
      'Apache',
    ],
    category: 'enterprise',
    featured: true,
    year: '2026',
    status: 'production',
    accent: 'emerald',
    image: '/projects/microzen2.webp',
    highlights: [
      'Single sign-on across every module, with sessions issued by a central gateway',
      'Access scoped per user by role, permission and branch',
      'Admin module: organisations, organogram, users, roles, permissions, modules and features',
      'HRM module: employee management, leave and salary',
      'MIS module: member management, loans and savings',
      'FIS module: financial management',
      'IMS module: inventory management',
      'Reporting and dashboard modules in progress',
    ],
  },
  {
    id: 'newspulse',
    title: 'NewsPulse',
    description:
      'Bilingual Bangladeshi news portal with live market data, weather and prayer times.',
    longDescription:
      'NewsPulse is a full-scale digital news platform serving Bangla and English readers from a single Laravel codebase. Beyond publishing, it bundles the utilities a Bangladeshi news audience actually opens the site for: live Dhaka Stock Exchange indices, division-wise weather, daily prayer timetables and a searchable archive. Content is organised across national, international, politics, economy, sports, entertainment and jobs desks, with dedicated photo, video and blog sections and an editorial dashboard behind it.',
    technologies: ['Laravel', 'PHP 8.4', 'MySQL', 'Vite', 'Tailwind CSS', 'Web Push', 'Vercel'],
    category: 'fullstack',
    featured: true,
    year: '2026',
    status: 'production',
    accent: 'crimson',
    image: '/projects/newspulse.webp',
    live: 'https://newspulse-iota.vercel.app/',
    highlights: [
      'Full Bangla/English localisation with per-language routing and Bengali numerals',
      'Live DSE market widget — DSEX, DS30 and Shariah indices with top gainers and losers',
      'Division-wise weather and Hanafi prayer timetable with geolocation support',
      'Category, archive and full-text search across every published desk',
      'Photo, video and blog sections alongside standard article publishing',
      'Reader accounts, dark mode and Web Push breaking-news notifications',
    ],
  },
  {
    id: 'workhub',
    title: 'WorkHub',
    description:
      'Freelance marketplace prototype connecting clients with vetted talent end to end.',
    longDescription:
      'WorkHub is a working prototype of a two-sided freelance marketplace, modelled on the hire-and-deliver flow of platforms like Upwork. It covers both halves of the market: clients post jobs, compare proposals and hire, while freelancers browse work and build a reviewed profile. The build focuses on the discovery and trust surfaces — category browsing, ranked talent profiles with job-success scoring, and a milestone-based escrow flow where funds are only released on client approval.',
    technologies: ['React 19', 'React Router', 'Vite', 'Tailwind CSS', 'Lucide', 'Vercel'],
    category: 'web',
    featured: true,
    year: '2026',
    status: 'prototype',
    accent: 'emerald',
    image: '/projects/workhub.webp',
    live: 'https://prototype-workhub.vercel.app/',
    highlights: [
      'Dual-sided flows for hiring clients and job-seeking freelancers',
      'Eight talent categories from Development & IT to AI & Data Science',
      'Ranked talent profiles with hourly rate, lifetime earnings and job-success score',
      'Three-step journey: post a job, compare and hire, pay by milestone',
      'Milestone escrow model — payment released only on client approval',
      'Keyword and category search across open jobs and available talent',
    ],
  },
  {
    id: 'driveau',
    title: 'DriveAU',
    description:
      'Australian used-car marketplace prototype with online certified retail and trade-in.',
    longDescription:
      'DriveAU is a prototype for the Australian used-car market that merges two models in one storefront: a classic listings marketplace for dealers and private sellers, and a direct online retail channel for DriveAU Certified stock that buyers can reserve and have delivered. Inventory spans eight states and territories with filtering by make, model, price and location, plus a side-by-side comparison tool and an instant trade-in valuation that can be applied against the purchase.',
    technologies: ['React 18', 'Tailwind CSS', 'Vercel'],
    category: 'web',
    featured: false,
    year: '2026',
    status: 'prototype',
    accent: 'sky',
    image: '/projects/driveau.webp',
    live: 'https://drive-au-prototype.vercel.app/',
    highlights: [
      'Faceted search by make, model, maximum price and state or postcode',
      'Browse by body type across sedan, hatch, SUV, ute, wagon, van, 4WD and coupe',
      'DriveAU Certified channel — buy online with delivery or hub pickup',
      'Side-by-side vehicle comparison from any listing card',
      'Instant trade-in valuation applied against the purchase price',
      'Dual selling paths: private listing or an instant offer from DriveAU',
    ],
  },
  {
    id: 'ssppos',
    status: 'production',
    accent: 'amber',
    title: 'SSPPOS',
    description: 'A comprehensive Point of Sale system with inventory management and reporting.',
    longDescription:
      'SSPPOS is a feature-rich, production-grade Point of Sale system built for retail environments. It handles real-time inventory tracking, multi-branch support, sales analytics, purchase management, and detailed financial reporting. The system supports role-based access control and integrates with receipt printers.',
    technologies: ['Laravel', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap'],
    category: 'enterprise',
    featured: true,
    highlights: [
      'Real-time inventory tracking across multiple branches',
      'Detailed sales & profit/loss reporting',
      'Role-based access control (Admin, Manager, Cashier)',
      'Barcode scanner integration',
      'Daily/Monthly/Yearly analytics dashboard',
    ],
  },
  {
    id: 'investors-voice',
    status: 'production',
    accent: 'indigo',
    title: 'Investors Voice',
    description: 'Financial analytics platform aggregating stock market insights for investors.',
    longDescription:
      'Investors Voice is a financial analytics platform that aggregates stock market data, news, and insights for retail and institutional investors in Bangladesh. The platform provides real-time portfolio tracking, news feeds, and custom alerts.',
    technologies: ['Laravel', 'React', 'MySQL', 'REST API', 'AWS'],
    category: 'fullstack',
    featured: true,
    highlights: [
      'Real-time stock data aggregation via third-party APIs',
      'Personalized news feed and alerts',
      'Portfolio performance tracking',
      'Responsive mobile-first design',
    ],
  },
  {
    id: 'brookfield-search',
    status: 'production',
    accent: 'violet',
    title: 'Brookfield Search',
    description: 'A recruitment and talent acquisition platform for modern HR teams.',
    longDescription:
      'Brookfield Search is a full-featured recruitment platform that streamlines the hiring pipeline from job posting to candidate selection. Features include applicant tracking, interview scheduling, and automated email notifications.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    category: 'web',
    featured: true,
    highlights: [
      'Complete Applicant Tracking System (ATS)',
      'Automated email communication pipeline',
      'Interview scheduling and calendar integration',
      'Admin analytics for recruitment KPIs',
    ],
  },
  {
    id: 'central-aviation',
    status: 'production',
    accent: 'sky',
    title: 'Central Aviation',
    description: 'Aviation management portal for flight operations and scheduling.',
    longDescription:
      'A web-based aviation management system designed to streamline flight operations, crew scheduling, maintenance logs, and compliance tracking. The system features a real-time dashboard for operations managers.',
    technologies: ['Laravel', 'MySQL', 'React', 'REST API'],
    category: 'enterprise',
    featured: false,
    highlights: [
      'Flight operations management dashboard',
      'Crew scheduling & availability tracking',
      'Maintenance log with compliance alerts',
      'Role-based crew access portal',
    ],
  },
  {
    id: 'raifa-mini-mart',
    status: 'production',
    accent: 'emerald',
    title: 'Raifa Mini Mart',
    description: 'E-commerce and inventory management system for retail mini mart.',
    longDescription:
      'Raifa Mini Mart is a complete retail management solution combining e-commerce capabilities with robust inventory management, supplier management, and customer loyalty programs.',
    technologies: ['Laravel', 'MySQL', 'JavaScript', 'Bootstrap'],
    category: 'web',
    featured: false,
    highlights: [
      'Product catalog with category management',
      'Online ordering with delivery tracking',
      'Supplier and purchase order management',
      'Customer loyalty & rewards system',
    ],
  },
];

export const systemsBuilt = [
  {
    title: 'News & Media Platforms',
    description: 'Bilingual publishing with live market, weather and push feeds',
    icon: 'Newspaper',
  },
  {
    title: 'Marketplace Platforms',
    description: 'Two-sided marketplaces with search, profiles and escrow payments',
    icon: 'Handshake',
  },
  {
    title: 'Point of Sale Systems',
    description: 'Built multi-branch POS with inventory, billing, and reporting',
    icon: 'ShoppingCart',
  },
  {
    title: 'Financial Analytics Platforms',
    description: 'Aggregated stock data with portfolio tracking dashboards',
    icon: 'TrendingUp',
  },
  {
    title: 'Recruitment Platforms',
    description: 'End-to-end ATS with scheduling and pipeline management',
    icon: 'Users',
  },
  {
    title: 'Aviation Management',
    description: 'Flight ops, crew scheduling, and maintenance tracking',
    icon: 'Plane',
  },
  {
    title: 'RESTful API Systems',
    description: 'Scalable APIs with Sanctum auth powering mobile & web apps',
    icon: 'Zap',
  },
  {
    title: 'E-commerce Solutions',
    description: 'Full-stack retail systems with inventory and payments',
    icon: 'Store',
  },
];
