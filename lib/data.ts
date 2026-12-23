import { NavItem, Skill, Experience, Project, Stat } from '@/types';

export const contact = {
  email: 'shazib.shahriyar@gmail.com',
  phone: '+8801956424568',
  location: 'Gazipur, Dhaka, Bangladesh',
  resume: '/resume.pdf',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Shahriyar-Shazib' },
  { label: 'GitLab', href: 'https://gitlab.com/Shahriyar-Shazib-0' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shahriyar-shazib-b8aa55163/' },
];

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
    role: 'Web Application Developer',
    period: 'Dec 2024 \u2013 Present',
    startDate: '2024-12',
    endDate: null,
    current: true,
    description: [
      'Developing Microzen 2, an in-house SaaS micro-finance platform with Admin, HRM, MIS and IMS modules',
      'Building the backend with Laravel and the front end with React, on MySQL',
      'Architecting RESTful APIs consumed by mobile and web clients',
      'Implementing secure authentication with Laravel Sanctum',
      'Collaborating with cross-functional teams in an Agile environment',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'AWS', 'Docker', 'Git'],
  },
  {
    company: 'Saffron Corporation Ltd',
    role: 'Web Application Developer',
    period: 'Aug 2024 \u2013 Dec 2024',
    startDate: '2024-08',
    endDate: '2024-12',
    description: [
      'Developed an in-house vehicle management system from the ground up using Laravel',
      'Worked with Laravel, MySQL and Git throughout the project lifecycle',
    ],
    technologies: ['Laravel', 'MySQL', 'Git'],
  },
  {
    company: 'Geeksntechnology Ltd',
    role: 'Web Application Developer',
    period: 'Oct 2021 \u2013 Jul 2024',
    startDate: '2021-10',
    endDate: '2024-07',
    description: [
      'Built SSPPOS, a point of sale system with inventory and reporting, for a US technology retailer',
      'Maintained the ORMS passport management system built in Laravel',
      'Built a job portal (brookfieldsearch.co.uk) and a tour management system (centralaviation.org)',
      'Worked extensively with React, Laravel, cPanel, MySQL and Git',
    ],
    technologies: ['React', 'Laravel', 'PHP', 'MySQL', 'cPanel', 'jQuery', 'Git'],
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
    id: 'dokandesk',
    title: 'DokanDesk',
    description:
      'Bangla order pages for Facebook sellers — cash on delivery, zone-based shipping and abandoned-order recovery.',
    longDescription:
      'DokanDesk gives a Facebook seller the one thing a Facebook page cannot do on its own: take an order properly. Each product gets its own Bangla landing page — hero, trust blocks, FAQ and a single-screen order form — shaped around how F-commerce in Bangladesh actually sells, with no account, no cart and no online payment, just a name, a phone number and an address. The form prices the order as the buyer fills it in, so the pack size, the delivery charge for their zone and the final total are all on screen before they commit. Half-finished entries are held against a lead key, which turns the usual silent drop-off into a callback list the seller can work through.',
    technologies: ['Laravel', 'PHP 8.4', 'Alpine.js', 'Tailwind CSS', 'Vite', 'Meta Pixel'],
    category: 'fullstack',
    featured: true,
    year: '2026',
    status: 'prototype',
    accent: 'amber',
    image: '/projects/dokandesk.webp',
    live: 'https://fcommerce-sooty.vercel.app/',
    highlights: [
      'Bangla-first pages with self-hosted Hind Siliguri webfonts',
      'Order total recalculated live from pack size and delivery zone',
      'Zone-based delivery charges, inside Dhaka and outside',
      'Cash on delivery, with the parcel opened before any money changes hands',
      'Abandoned-order capture through a lead key and form-open timestamp',
      'Meta Pixel wired in for Facebook ad conversion tracking',
      'Honeypot field and Laravel CSRF protecting the public order form',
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
    title: 'SSPPOS',
    description:
      'In-house point of sale system for a US technology retailer.',
    longDescription:
      'SSPPOS is an in-house point-of-sale solution built and maintained for Smartphone Depot Inc., a US-based technology retailer. A React front end backed by a Laravel API handles sales, inventory and reporting, with Redux and Redux-Saga managing client state and side effects, and Laravel Sanctum securing the API.',
    technologies: [
      'React',
      'Laravel',
      'Redux',
      'Redux-Saga',
      'Axios',
      'Sanctum API',
      'cPanel',
      'Postman',
      'Git',
    ],
    category: 'enterprise',
    featured: true,
    year: '2022',
    status: 'production',
    accent: 'amber',
    highlights: [
      'Real-time inventory tracking across multiple branches',
      'Sales and profit/loss reporting',
      'Role-based access control (Admin, Manager, Cashier)',
      'Token-authenticated REST API secured with Laravel Sanctum',
      'Redux-Saga for asynchronous side effects',
    ],
  },
  {
    id: 'central-recruitment',
    title: 'Central Recruitment',
    description:
      'Overseas recruitment agency site with an ORMS passport management system behind it.',
    longDescription:
      'Central Recruitment Agency Ltd is a government-licensed overseas recruitment agency. The public site covers talent acquisition, global mobility, consulting and managed solutions, with job search for candidates and separate user and back-office logins. Behind it runs ORMS, the passport management system that handles applicant documents through the recruitment pipeline \u2014 originally built on PHP 5 and Laravel 8, which I migrated to PHP 8.3 and Laravel 12 while preserving the business logic, and which I continue to own through bug fixes, feature work and version upgrades.',
    technologies: ['Laravel 12', 'PHP 8.3', 'MySQL', 'JavaScript', 'jQuery', 'Git'],
    category: 'enterprise',
    featured: true,
    year: '2023 \u2014 present',
    status: 'production',
    accent: 'emerald',
    image: '/projects/centralrecruitment.webp',
    live: 'https://centralrecruitment.net/',
    highlights: [
      'Ongoing maintenance and lifecycle ownership of a live recruitment platform',
      'Led migration from PHP 5 / Laravel 8 to PHP 8.3 / Laravel 12 with business logic intact',
      'ORMS passport management across the applicant document pipeline',
      'Separate candidate, client and back-office access paths',
      'Job search and vacancy registration for candidates and employers',
      'Continuous bug fixes, feature updates and version upgrades',
    ],
  },
  {
    id: 'brookfield-search',
    title: 'Brookfield Group',
    description:
      'Job listing platform for a UK construction recruitment specialist.',
    longDescription:
      'Brookfield Group is a job listing site built with Laravel for a UK recruitment firm specialising in construction. Candidates search vacancies by job title, keyword and sector and upload a CV; employers register vacancies from the same platform. Trending sectors cover mechanical, electrical, civils and new build.',
    technologies: ['Laravel', 'cPanel', 'MySQL', 'JavaScript', 'jQuery', 'Git'],
    category: 'web',
    featured: false,
    year: '2023',
    status: 'production',
    accent: 'sky',
    image: '/projects/brookfield.webp',
    live: 'https://brookfieldsearch.co.uk/',
    highlights: [
      'Vacancy search by job title, keyword and sector',
      'CV upload for candidates',
      'Vacancy registration for employers',
      'Sector-based browsing across construction disciplines',
    ],
  },
  {
    id: 'central-aviation',
    title: 'Central Aviation',
    description:
      'Tourism agency platform for tour bookings and Hajj/Umrah reservations.',
    longDescription:
      'Central Aviation is a tourism agency web application covering the full booking journey: visitors browse tour packages by type and destination, apply online, and the agency manages bookings and packages from the back office. Alongside general travel it handles Hajj and Umrah reservations, which carry their own pilgrimage-specific requirements and scheduling.',
    technologies: ['Laravel', 'jQuery', 'JavaScript', 'MySQL', 'cPanel', 'Git'],
    category: 'web',
    featured: false,
    year: '2023',
    status: 'production',
    accent: 'emerald',
    image: '/projects/centralaviation.webp',
    live: 'https://centralaviation.org/',
    highlights: [
      'Tour package browsing by tour type and destination country',
      'Online booking applications for tours and travel',
      'Hajj and Umrah reservation handling',
      'Back-office management of bookings and packages',
      'Destination and blog content sections',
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
    title: 'Micro-finance & Financial Systems',
    description: 'Loans, savings, accounting and live market data dashboards',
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
