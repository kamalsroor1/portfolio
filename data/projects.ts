export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'backend' | 'fullstack' | 'frontend' | 'saas';
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  results: string[];
  stack: string[];
  image: string;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  /** Kamal's role on the project. Only set when a source confirms it. */
  role?: string;
  /** Employer or freelance context and market, e.g. "Ibtikarat · Saudi client". */
  context?: string;
  /** When the work happened. */
  period?: string;
  /** Team size or shape. */
  team?: string;
  /** What was hard, in plain sentences. */
  challenges?: string[];
  /** Key technical decisions and the reason for each. */
  decisions?: { choice: string; why: string }[];
}

export const projects: Project[] = [
  {
    id: '24',
    slug: 'erp-copilot',
    title: 'ERP Copilot (in progress)',
    category: 'saas',
    shortDescription: 'In progress: an Arabic and English copilot for the Ibraa retail ERP. An MCP server exposes read-only ERP tools and an agent answers through them.',
    fullDescription: 'An AI copilot for Ibraa, a multi-tenant retail ERP. Owners and managers ask about sales, stock and money in Arabic or English and get answers from live ERP data. Week 1 of a 4-week plan is built; the rest is on the roadmap below.',
    problem: 'Shop owners want quick answers from their own data (what sold most, what is running low, who owes money) without opening several reports, and without an AI ever getting more access than it needs.',
    solution: 'A TypeScript MCP server exposes read-only, response-shaped ERP tools (sales summary, top items, sales by category, low stock, item search, customer aging) over the ERP REST API. It logs in as a dedicated low-privilege agent user and only sends GET requests; tenant and store isolation stay enforced by the ERP. A CLI agent (AI SDK + Gemini) answers through those tools. An experimental assistant inside Ibraa adds follow-up suggestions and voice questions: the recording becomes text the user reviews before sending, and the audio is not stored.',
    results: [
      'First run on a demo tenant: all 10 sample questions answered, every figure checked against the ERP API (no real shop data)',
      'Speech-to-text comparison on 5 real Egyptian-Arabic recordings: Gemini Flash-Lite 5% character error and 94% of key words vs. Whisper large-v3-turbo 36% / 19% on local CPU',
      'Roadmap: RAG over shop documents (pgvector), human-approved write actions, an eval suite, tracing and cost per question, a React UI',
    ],
    stack: ['TypeScript', 'MCP', 'AI SDK', 'Gemini', 'Laravel API', 'Multi-tenancy', 'Speech-to-text'],
    image: '/images/myimage.png',
    featured: true,
    year: '2026',
    role: 'Designer and developer (self-built)',
    context: 'Own product · Ibraa multi-tenant retail ERP and POS (ibraa.app)',
    period: '2026, in progress (week 1 of a 4-week plan built)',
    challenges: [
      'Give an AI useful answers from live shop data without giving it more access than a report viewer has.',
      'Understand Egyptian-Arabic voice questions well enough to trust the transcript.',
      'Keep tenant and store isolation intact when a model is the one asking.',
    ],
    decisions: [
      { choice: 'Read-only tools that only send GET requests', why: 'The agent logs in as a dedicated low-privilege user, so the ERP still enforces tenant and store isolation and the model cannot change data.' },
      { choice: 'Response-shaped tools instead of raw API access', why: 'Each tool (sales summary, top items, low stock, customer aging) returns only the fields a question needs.' },
      { choice: 'Gemini Flash-Lite for speech-to-text', why: 'On 5 real Egyptian-Arabic recordings it scored 5% character error against 36% for Whisper large-v3-turbo on local CPU.' },
      { choice: 'The user reviews the transcript before sending, and audio is not stored', why: 'A wrong transcript never becomes a wrong query, and no recording is kept.' },
    ],
  },
  {
    id: '1',
    slug: 'shiftak-medical-roster-system',
    title: 'Shiftak • شِفْتَك',
    category: 'saas',
    shortDescription:
      'Arabic-first (RTL) shift scheduling for medical staff: automatic shift swaps and instant financial settlements, built on FastAPI and Flutter.',
    fullDescription:
      'A shift scheduling and rotation platform for medical staff, with an RTL-first interface. A constraint-solving engine swaps shifts automatically and calculates the financial settlement for each one.',
    problem:
      'Shift rotations for medical staff were planned by hand. Manual planning leads to scheduling conflicts and billing mismatches when shifts change hands.',
    solution:
      'I built the backend in Python with FastAPI and a constraint-solving engine that swaps shifts and calculates the financial settlement for each one. The interface is Arabic-first (RTL).',
    results: [
      'Allocation rules are checked by the engine instead of by a person',
      'Settlements for shift differentials and overtime are calculated by the system',
      'The interface is RTL by default, for healthcare teams in the MENA region',
      'Shift swaps go through an approval workflow',
    ],
    role: 'Built the backend',
    period: '2025',
    challenges: [
      'Assign shifts under fixed rules without creating conflicts.',
      'Work out the money owed when a shift is swapped.',
    ],
    decisions: [
      { choice: 'A constraint-solving engine for allocation and swaps', why: 'Scheduling rules are hard constraints, so the system checks them instead of relying on a planner.' },
      { choice: 'Arabic-first (RTL) interface', why: 'The users are healthcare teams in the MENA region.' },
    ],
    stack: ['Python', 'FastAPI', 'Flutter', 'Dart', 'MySQL', 'Redis', 'WebSockets', 'AI Prompt Templates'],
    image: '/images/projects/shiftak.jpg',
    featured: true,
    githubUrl: 'https://github.com/kamalsroor1/shift-app',
    year: '2025',
  },
  {
    id: '3',
    slug: 'ettazenn-wellness-health-app',
    title: 'Ettazenn • اتزن',
    category: 'fullstack',
    shortDescription:
      'Saudi wellness app for yoga, meditation and health tracking, with wearable-device sync. Laravel API backend with a Nuxt.js frontend.',
    fullDescription:
      'Ettazenn is a Saudi fitness and wellness app for physical and mental health. It tracks health data, syncs with wearables and offers guided exercise routines.',
    problem:
      'A Saudi wellness app needed health data from wearable devices in one place, next to guided exercise routines.',
    solution:
      'I built the Laravel API backend and integrated the wearables\' third-party APIs. Caching keeps the sync and processing of health metrics fast.',
    results: [
      'The backend ingests data from wearable IoT devices into one health-tracking ecosystem',
      'Cached health metrics keep reads off the database',
      'Media delivery is set up for audio and video yoga content',
    ],
    role: 'Backend developer (Laravel API)',
    context: 'Saudi wellness client',
    challenges: [
      'Pull data from several wearable devices, each with its own third-party API.',
      'Keep sync and processing of health metrics fast.',
    ],
    decisions: [
      { choice: 'Caching for processed health metrics', why: 'Wearable sync produces a lot of reads, and cached stats keep them off the database.' },
    ],
    stack: ['Laravel API', 'Nuxt.js', 'Vue.js', 'MySQL', 'Redis', 'Wearable APIs', 'Laragon'],
    image: '/images/projects/ettazenn.jpg',
    featured: true,
    liveUrl: 'https://ettazenn.com/',
    year: '2024',
  },
  {
    id: '4',
    slug: 'mapp-multi-tenant-ecommerce',
    title: 'Mapp • إم آب',
    category: 'saas',
    shortDescription:
      'Multi-tenant, multi-vendor e-commerce platform in Laravel. Each store gets its own database and subdomain, created automatically at sign-up.',
    fullDescription:
      'A multi-tenant e-commerce SaaS. Vendors launch their own branded online shops on their own domains, each with its own isolated database.',
    problem:
      'The platform had to host many independent storefronts, each with its own vendor, and make sure one tenant could never see another tenant\'s data.',
    solution:
      'I designed the PostgreSQL schema and optimised the queries for a multi-tenant Laravel core. Subdomains are mapped automatically, and a tenant database is created when a vendor signs up.',
    results: [
      'Multi-vendor e-commerce running on a multi-tenant Laravel and PostgreSQL core',
      'Each store gets its own database and subdomain at sign-up, with no manual setup',
      'Employer-level figure: the Saudi client platforms at Ibtikarat ran at 10k+ daily users and 99.99% uptime, using Redis caching and optimised Eloquent queries',
    ],
    stack: ['Laravel', 'Multi-tenancy', 'PostgreSQL', 'Redis', 'Vue.js', 'RESTful API'],
    role: 'Senior Backend Engineer: schema design and query optimisation',
    context: 'Ibtikarat · Saudi client',
    period: 'During Ibtikarat employment, Aug 2023 to Jun 2025',
    challenges: [
      'Keep tenant data fully separated across many storefronts.',
      'Support several vendors in one store, with consolidated payouts.',
      'Keep catalog queries fast as the number of tenants grows.',
    ],
    decisions: [
      { choice: 'Database-per-tenant multi-tenancy', why: 'Each store\'s data lives in its own database, so a bug in one store cannot expose another store\'s data.' },
      { choice: 'Automatic subdomain mapping and tenant database creation at sign-up', why: 'Vendors launch a store without waiting for a developer.' },
    ],
    image: '/images/projects/mapp.jpg',
    featured: true,
    liveUrl: 'https://mapp.sa/',
    year: '2024',
  },
  {
    id: '5',
    slug: 'al-taawoun-fc-portal',
    title: 'Al-Taawoun FC • نادي التعاون',
    category: 'backend',
    shortDescription:
      'Official portal of Saudi club Al-Taawoun FC: a Laravel site with Redis caching and load balancing, built to survive match-day traffic spikes.',
    fullDescription:
      'I built and tuned the official website of Al-Taawoun FC, a Saudi Premier League club. The main job was to keep it up during match-day traffic spikes.',
    problem:
      'A club site gets its traffic in bursts: match days and announcements. The site had to stay up when many fans arrive at once.',
    solution:
      'I tuned the Laravel backend and used Redis caching so that peak traffic is served from cache instead of hitting the database on every request.',
    results: [
      'Zero downtime during peak traffic spikes',
      'Redis caching is the main tool that keeps the site up under load',
    ],
    stack: ['Laravel', 'Redis', 'MySQL', 'Nginx', 'Caching Systems'],
    role: 'Backend engineer: caching and performance',
    period: '2023',
    challenges: [
      'Traffic arrives in sharp peaks around matches and announcements, not evenly.',
      'Keep the site available for the whole spike, not just on average.',
    ],
    decisions: [
      { choice: 'Cache database reads in Redis', why: 'Most requests during a spike ask for the same content, so serving it from memory protects the database.' },
    ],
    image: '/images/projects/altaawoun.jpg',
    featured: true,
    liveUrl: 'https://altaawounfc.com/',
    year: '2023',
  },
  {
    id: '6',
    slug: 'sroor-laravel-payment-package',
    title: 'sroor-laravel-payment',
    category: 'backend',
    shortDescription:
      'Open-source Laravel payment gateway package. One driver-based interface covers Stripe, PayPal and regional banks, and gateways can be swapped.',
    fullDescription: 'A payment wrapper for Laravel that puts gateways like Stripe, PayPal and local banks behind one interface.',
    problem: 'Every payment gateway needs its own repetitive API integration code, and a project that changes gateway has to rewrite it.',
    solution: 'I designed a driver-based payment interface for Laravel, so gateways can be swapped without rewriting the calling code.',
    results: ['Open-source multi-gateway payment integration package for Laravel', 'One interface for several gateways, so the calling code stays the same when the gateway changes'],
    stack: ['PHP', 'Laravel Package', 'composer', 'APIs'],
    image: '/images/projects/pkg-payment.jpg',
    featured: false,
    githubUrl: 'https://github.com/Kamalsroor/sroor-laravel-payment',
    year: '2024',
    role: 'Author and maintainer',
    context: 'Open source',
    challenges: ['Each gateway has its own API, parameters and response format.'],
    decisions: [
      { choice: 'A driver-based interface', why: 'Gateways can be swapped without rewriting the calling code.' },
    ],
  },
  {
    id: '7',
    slug: 'ai-code-reviewer',
    title: 'AI Code Reviewer',
    category: 'saas',
    shortDescription: 'Open-source GitHub Action that reviews pull request diffs with the OpenAI API and comments on logic, security and code quality issues.',
    fullDescription: 'A GitHub Actions workflow that scans pull requests and comments on logic flaws, security vulnerabilities and code quality issues.',
    problem: 'Teams spend too much review time on simple syntax and style errors in pull requests.',
    solution: 'I wrote a workflow in Python that sends each diff to the OpenAI API and posts the findings as comments on GitHub.',
    results: ['Each pull request gets automated review comments on logic, security and code quality', 'Suggestions are posted on the pull request itself, as GitHub comments'],
    stack: ['Python', 'OpenAI API', 'GitHub Actions', 'Git'],
    image: '/images/projects/ai-reviewer.jpg',
    featured: false,
    githubUrl: 'https://github.com/kamalsroor1/ai-code-reviewer',
    year: '2025',
    role: 'Author',
    context: 'Open source',
    challenges: ['Turn a raw diff into review comments a developer will read.'],
    decisions: [
      { choice: 'Run as a GitHub Actions workflow', why: 'The review runs on every pull request with no separate server to host.' },
    ],
  },
  {
    id: '8',
    slug: 'reviewapp-sa',
    title: 'ReviewApp',
    category: 'fullstack',
    shortDescription: 'B2B reputation-management SaaS for Saudi clients, built at Ibtikarat. Laravel backend with real-time notifications that raised engagement by 20%.',
    fullDescription: 'A B2B SaaS for reputation management, built for a Saudi client while I was a Senior Backend Engineer at Ibtikarat in Riyadh.',
    problem: 'A reputation-management product for businesses needs to show new reviews to its users quickly, not on the next page refresh.',
    solution: 'I built the Laravel backend as an API, with real-time notifications so users see new activity as it happens.',
    results: [
      'Engagement up 20% through real-time notifications',
      'Employer-level figure: the Saudi client platforms at Ibtikarat ran at 10k+ daily users and 99.99% uptime',
    ],
    stack: ['Laravel', 'Nuxt.js', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    image: '/images/projects/reviewapp.jpg',
    featured: false,
    liveUrl: 'https://reviewapp.sa/',
    year: '2024',
    role: 'Senior Backend Engineer',
    context: 'Ibtikarat · Saudi client',
    period: 'During Ibtikarat employment, Aug 2023 to Jun 2025',
    challenges: ['Deliver new activity to users in real time, not on refresh.'],
    decisions: [
      { choice: 'Real-time notifications', why: 'Users see new activity without refreshing. Engagement rose 20% after it shipped.' },
    ],
  },
  {
    id: '9',
    slug: 'wsa-elite-freight-network',
    title: 'WSA Elite',
    category: 'fullstack',
    shortDescription: 'Member portal for the World Shipping Alliance: a Laravel API with membership verification and a Nuxt.js frontend for freight forwarders.',
    fullDescription: 'A secure network platform for global freight forwarders, logistics firms and OTI/NVOCC operators.',
    problem: 'Independent shipping agents needed to connect on a platform where members are verified first.',
    solution: 'I built a membership verification API in Laravel and the frontend in Nuxt.js.',
    results: ['Only verified members can join the network', 'Members find each other through an agent-matching directory and secure messaging'],
    challenges: ['Keep the network closed to anyone who has not been verified.'],
    decisions: [
      { choice: 'Verify membership in the API before access is granted', why: 'The value of the network depends on every member being who they say they are.' },
    ],
    stack: ['Laravel API', 'Nuxt.js', 'Vue.js', 'PostgreSQL', 'Tailwind CSS'],
    image: '/images/projects/wsa.jpg',
    featured: false,
    liveUrl: 'https://wsa-elite.com/',
    year: '2025',
  },
  {
    id: '10',
    slug: 'gaseel-express',
    title: 'Gaseel Express',
    category: 'backend',
    shortDescription: 'Laravel backend API for Gaseel Express, a Saudi on-demand laundry and ironing app. It handles pickup time slots and driver route calculation.',
    fullDescription: 'The backend behind the Gaseel Express mobile apps, where customers book dry cleaning and ironing.',
    problem: 'The app had to route drivers and manage pickup time slots, with many customers booking at the same time.',
    solution: 'I designed route calculation APIs and time-slot locking in Laravel.',
    results: ['A pickup slot is locked when it is booked, so two customers cannot take the same slot', 'Route calculation is exposed as an API for the driver app'],
    role: 'Backend developer (Laravel API)',
    challenges: ['Two customers booking the same pickup slot at the same moment.', 'Calculating routes for drivers.'],
    decisions: [
      { choice: 'Lock the time slot when a booking starts', why: 'Concurrent requests cannot both take the same slot.' },
    ],
    stack: ['Laravel API', 'MySQL', 'RESTful API', 'GPS Integration'],
    image: '/images/projects/gaseel.jpg',
    featured: false,
    liveUrl: 'https://gaseelexpress.sa/',
    year: '2024',
  },
  {
    id: '11',
    slug: 'superjet-egypt-booking',
    title: 'Superjet Egypt',
    category: 'fullstack',
    shortDescription: 'Online bus booking and seat selection for Superjet in Egypt. Laravel and Vue.js, with Redis seat locks to prevent double bookings.',
    fullDescription: 'The booking and seat selection engine for Superjet, a national bus company in Egypt.',
    problem: 'During holiday seasons, many people try to book the same seats at once.',
    solution: 'I built the seat locking in Redis and used the Voyager admin panel to manage bookings.',
    results: ['Redis locks prevent double bookings', 'Staff manage bookings in a Voyager admin panel'],
    challenges: ['Many people picking the same seat in the same moment during holidays.'],
    decisions: [
      { choice: 'Seat locks in Redis', why: 'A lock is fast and shared by every web server, so two people cannot hold the same seat.' },
      { choice: 'Voyager for the admin panel', why: 'Staff get booking management without a custom back office.' },
    ],
    stack: ['Laravel', 'Voyager Admin', 'Vue.js', 'MySQL', 'Redis', 'Payment Gateways'],
    image: '/images/projects/superjet.jpg',
    featured: false,
    year: '2023',
  },
  {
    id: '12',
    slug: 'pyramids-freight',
    title: 'Pyramids Freight',
    category: 'fullstack',
    shortDescription: 'Website for Pyramids Freight, an international shipping company, with online quote requests, container tracking and a Laravel freight calculator.',
    fullDescription: 'The public site for Pyramids Freight, with online quote requests and container tracking.',
    problem: 'Freight prices depend on complex calculation logic, and customers and staff need to see where a shipment is in real time.',
    solution: 'I architected the backend for a logistics management system: freight calculation logic in Laravel, real-time shipment tracking, Stripe payments with 3D Secure, and query indexing on the database.',
    results: [
      'Page load time cut by 50% (3 s to 1.5 s) after refactoring legacy SQL queries and adding database indexes',
      'Payment failures down 15% after adding Stripe with 3D Secure',
      'Real-time shipment tracking and freight calculation in one backend',
    ],
    role: 'Backend Engineer',
    context: 'Pyramids Freight (employer) · Cairo',
    period: 'Oct 2021 to Dec 2022',
    challenges: [
      'Freight pricing rules that vary by route.',
      'Legacy SQL queries that made pages slow.',
      'Card payments that failed too often.',
    ],
    decisions: [
      { choice: 'Add database indexes and refactor legacy queries', why: 'Average page load went from 3 s to 1.5 s.' },
      { choice: 'Stripe with 3D Secure', why: 'Payment failures dropped by 15% and the transaction success rate rose.' },
    ],
    stack: ['Laravel', 'Blade', 'Vue.js', 'MySQL', 'Stripe API', 'Database Indexing'],
    image: '/images/projects/pyramids.jpg',
    featured: false,
    liveUrl: 'https://www.pyramidsfreight.com/',
    year: '2022',
  },
  {
    id: '13',
    slug: 'madariskm-lms',
    title: 'Madariskm',
    category: 'fullstack',
    shortDescription: 'Arabic school management platform and LMS with virtual classrooms, built with a Laravel API, Vue.js and S3-compatible file storage.',
    fullDescription: 'A school management portal with virtual classrooms for students and teachers.',
    problem: 'Live lessons and file uploads were overloading server storage.',
    solution: 'I built wrappers for S3-compatible cloud storage and optimized the video API queries.',
    results: ['Uploaded files live in S3-compatible storage, not on the application server', 'Quiz scores feed automated report card generation'],
    challenges: ['Server storage filling up with lesson files and uploads.'],
    decisions: [
      { choice: 'S3-compatible object storage behind a wrapper', why: 'Files stop competing with the application for server storage.' },
    ],
    stack: ['Laravel API', 'Vue.js', 'MySQL', 'AWS S3', 'RESTful API'],
    image: '/images/projects/madariskm.jpg',
    featured: false,
    year: '2023',
  },
  {
    id: '14',
    slug: 'persona-international',
    title: 'Persona International',
    category: 'fullstack',
    shortDescription: 'Skills assessment and corporate training platform built with Laravel and Vue.js. An automated scoring engine returns test results to HR clients.',
    fullDescription: 'An assessment and onboarding dashboard for skills analysis and corporate training.',
    problem: 'Grading psychometric tests needed manual calculation.',
    solution: 'I wrote an automated scoring engine in the Laravel backend.',
    results: ['The scoring engine produces test reports for HR clients without manual calculation', 'Corporate training assignments run on automated workflows'],
    challenges: ['Psychometric test results had to be scored by hand.'],
    decisions: [
      { choice: 'Automated scoring in the Laravel backend', why: 'Scoring rules are applied the same way to every candidate, with no manual step.' },
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    image: '/images/projects/persona.jpg',
    featured: false,
    liveUrl: 'https://www.personainternational.com/',
    year: '2023',
  },
  {
    id: '15',
    slug: 'sicily-store',
    title: 'Sicily Store',
    category: 'fullstack',
    shortDescription: 'Fashion e-commerce storefront with an admin catalog dashboard, built with Laravel and Vue.js and connected to local courier APIs for shipping.',
    fullDescription: 'An e-commerce site for fashion and apparel sales.',
    problem: 'Slow catalog updates in the admin panel held up staff.',
    solution: 'I built Vue.js catalog editors on top of a Laravel API.',
    results: ['Staff edit the catalog in Vue.js editors on top of a Laravel API', 'Local courier APIs integrated for shipping orders'],
    challenges: ['Catalog updates in the admin panel were slow for staff.'],
    decisions: [
      { choice: 'Vue.js catalog editors on a Laravel API', why: 'Staff edit products in the browser without full page reloads.' },
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    image: 'https://mostaql.hsoubcdn.com/uploads/thumbnails/812484/5fb9e7576851c/screenshot-sicily-test-1606018840024.png',
    featured: false,
    year: '2020',
  },
  {
    id: '16',
    slug: 'buy-to-investment',
    title: 'Buy To Investment',
    category: 'fullstack',
    shortDescription: 'Real estate investment platform where people buy property assets online. Laravel and Vue.js, with tuned SQL indexes and SEO-friendly pages.',
    fullDescription: 'A platform for learning about and buying real estate investment opportunities.',
    problem: 'Property listing search was slow and the pages had poor SEO structure.',
    solution: 'I tuned the SQL indexes and gave the pages search-engine-friendly metadata.',
    results: ['Property search runs on tuned SQL indexes', 'Pages carry search-engine-friendly metadata'],
    challenges: ['Slow property search.', 'Poor SEO structure on listing pages.'],
    decisions: [
      { choice: 'Tune SQL indexes for the search queries', why: 'Listing search was the slow path.' },
      { choice: 'Add search-engine-friendly metadata to every page', why: 'Listing pages had a weak SEO structure.' },
    ],
    stack: ['Laravel', 'Vue.js', 'jQuery', 'Bootstrap', 'Sass', 'SEO'],
    image: '/images/projects/buytoinvest.jpg',
    featured: false,
    year: '2021',
  },
  {
    id: '17',
    slug: 'hazel-spaces',
    title: 'Hazel Spaces',
    category: 'fullstack',
    shortDescription: 'Hotel room booking site built with Laravel and Vue.js. Database-level availability locks prevent overbooking, and guests get a PDF reservation.',
    fullDescription: 'A site for finding and booking boutique hotels and workspace suites.',
    problem: 'Rooms were overbooked in high-occupancy seasons.',
    solution: 'I designed transactional room availability locks at the database layer.',
    results: ['Availability is locked in a database transaction, so a room cannot be booked twice', 'Guests get a PDF reservation document'],
    challenges: ['Rooms were overbooked when occupancy was high.'],
    decisions: [
      { choice: 'Availability locks inside database transactions', why: 'Two bookings cannot commit for the same room, whatever the load.' },
    ],
    stack: ['Laravel', 'Vue.js', 'Sass', 'jQuery', 'MySQL'],
    image: '/images/projects/hazel.jpg',
    featured: false,
    year: '2022',
  },
  {
    id: '18',
    slug: 'event-booking-website',
    title: 'Event Booking Website',
    category: 'fullstack',
    shortDescription: 'Multi-tenant event ticketing platform on Laravel. Organizers get branded landing pages and their own checkout, with QR code tickets.',
    fullDescription: 'A platform where event managers register, create and sell tickets for live events.',
    problem: 'Event managers wanted fully branded landing pages and their own checkout.',
    solution: 'I implemented tenancy models and used Laravel Cashier for subscription payouts.',
    results: ['Each event organizer gets a branded landing page and its own checkout', 'Ticket QR codes are generated automatically'],
    challenges: ['Give each organizer a branded page and a separate checkout on one platform.'],
    decisions: [
      { choice: 'Tenancy models, with Laravel Cashier for payouts', why: 'Each organizer is a tenant with its own branding and checkout.' },
    ],
    stack: ['Laravel', 'Vue.js', 'Tenancy', 'Tailwind CSS', 'Cashier'],
    image: '/images/projects/events.jpg',
    featured: false,
    year: '2023',
  },
  {
    id: '19',
    slug: 'abudiyab-rent-a-car',
    title: 'Abudiyab Rent A Car',
    category: 'fullstack',
    shortDescription: 'Car rental booking engine for Abu Diyab in Saudi Arabia, with a dynamic pricing matrix and Riyad Bank payments. Laravel and Vue.js.',
    fullDescription: 'The official car rental booking engine for the Abu Diyab fleet in KSA.',
    problem: 'Prices had to change with seasonal demand, the number of rental days and the vehicle class.',
    solution: 'I built a dynamic pricing matrix in the Laravel backend API.',
    results: [
      'Rental prices are calculated automatically from season, rental days and vehicle class',
      'Riyad Bank and Mastercard payment APIs integrated',
      'SEO-driven organic traffic up 20%',
    ],
    role: 'Mid-Level Engineer, booking engine and payments',
    context: 'Client in Saudi Arabia · early-career roles 2019 to 2021',
    period: 'Within 2019 to 2021',
    challenges: ['One price depends on seasonal demand, the number of rental days and the vehicle class.', 'Online card payments with Saudi banks.'],
    decisions: [
      { choice: 'A pricing matrix in the backend API', why: 'Season, days and vehicle class can change independently, so the price is calculated by one set of rules instead of by hand.' },
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Payment APIs'],
    image: '/images/projects/abudiyab.jpg',
    featured: false,
    year: '2021',
  },
  {
    id: '20',
    slug: 'moohaseb-erp-system',
    title: 'Moohaseb',
    category: 'saas',
    shortDescription: 'Moohaseb is an accounting and inventory ERP SaaS built with Laravel and Vue.js. Heavy financial reports run on queue workers, not web requests.',
    fullDescription: 'A modular SaaS for inventory, sales logs and financial accounting reports.',
    problem: 'Building complex balance sheets on request was exhausting server memory.',
    solution: 'I moved the heavy calculations to background queue workers in Laravel.',
    results: ['Heavy reports are built by background queue workers and read from cache', 'Web requests no longer carry the heavy financial calculations'],
    challenges: ['Building complex balance sheets on request used too much server memory.'],
    decisions: [
      { choice: 'Move heavy calculations to Laravel queue workers', why: 'Web requests stop exhausting server memory, and results are served from cache.' },
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Queues', 'Redis'],
    image: '/images/projects/moohaseb.jpg',
    featured: false,
    year: '2022',
  },
  {
    id: '21',
    slug: 'tamayoz-design',
    title: 'Tamayoz',
    category: 'fullstack',
    shortDescription: 'Portfolio website for an interior and exterior design company, built with Laravel and Vue.js, with lazy-loaded images and WebP conversion.',
    fullDescription: 'A showcase site for an interior and exterior design company, with high-resolution portfolios.',
    problem: 'Heavy portfolio images slowed the site down for mobile users.',
    solution: 'I added lazy loading and queued WebP image conversion.',
    results: ['Images load lazily and are converted to WebP in the background', 'An admin panel for uploading media'],
    challenges: ['Heavy portfolio images slowed the site for mobile users.'],
    decisions: [
      { choice: 'Lazy loading plus queued WebP conversion', why: 'Mobile users download smaller files, and conversion does not block the upload.' },
    ],
    stack: ['Laravel', 'Vue.js', 'Sanctum', 'Bootstrap', 'MySQL'],
    image: '/images/projects/tamayoz.jpg',
    featured: false,
    year: '2021',
  },
  {
    id: '22',
    slug: 'rocket-print',
    title: 'Rocket Print',
    category: 'fullstack',
    shortDescription: 'Online print shop built with Laravel and Vue.js. Clients upload design files, which are checked for size and resolution before the order goes through.',
    fullDescription: 'A portal where clients upload design files and book custom print services.',
    problem: 'Checking file size and dimensions before printing slowed order handling.',
    solution: 'I added frontend and backend validation for PDF and image uploads.',
    results: ['Uploaded PDF and image files are checked in the browser and again on the server', 'Payment collection is built into the order flow'],
    challenges: ['Files with the wrong size or resolution slowed order handling.'],
    decisions: [
      { choice: 'Validate uploads on the frontend and the backend', why: 'The customer hears about a bad file at once, and the server still rejects what the browser missed.' },
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'SEO'],
    image: '/images/projects/rocketprint.jpg',
    featured: false,
    year: '2022',
  },
  {
    id: '23',
    slug: 'theqa-qa-platform',
    title: 'Theqa',
    category: 'backend',
    shortDescription: 'Backend for Theqa, a QA platform: a Laravel API with OAuth2 sign-in, role-based access and Redis caching on the busiest endpoints.',
    fullDescription: 'The backend for Theqa, a quality-assurance platform where many clients hit the same APIs at once.',
    problem: 'The platform needed secure sign-in for many client organisations, and APIs that stay up under heavy load.',
    solution: 'I built the Laravel API with OAuth2 authentication for the high-load endpoints.',
    results: ['99.9% availability for the high-load APIs', 'OAuth2 sign-in for client organisations'],
    role: 'Backend developer (Laravel API)',
    challenges: ['Secure sign-in for many client organisations.', 'High-load APIs that have to stay up.'],
    decisions: [
      { choice: 'OAuth2 for authentication', why: 'Client organisations sign in with standard, token-based access.' },
    ],
    stack: ['Laravel', 'OAuth2', 'MySQL', 'Redis', 'RESTful API'],
    image: '/images/myimage.png',
    featured: false,
    year: '2024',
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectsByCategory = (category: Project['category']) =>
  projects.filter((p) => p.category === category);

/** "Shipped for clients" grid on the home page — short blurbs, linked to each case study. */
export const clientCards: { slug: string; name: string; blurb: string; label: string }[] = [
  { slug: 'al-taawoun-fc-portal', name: 'Al-Taawoun FC', blurb: 'Official club portal, tuned for match-day traffic spikes', label: 'altaawounfc.com' },
  { slug: 'mapp-multi-tenant-ecommerce', name: 'Mapp', blurb: 'Multi-vendor e-commerce on a multi-tenant Laravel core', label: 'mapp.sa' },
  { slug: 'ettazenn-wellness-health-app', name: 'Ettazenn', blurb: 'Wellness app with wearable-device data', label: 'ettazenn.com' },
  { slug: 'reviewapp-sa', name: 'ReviewApp', blurb: 'Reviews platform for Saudi brands', label: 'reviewapp.sa' },
  { slug: 'theqa-qa-platform', name: 'Theqa', blurb: 'QA platform with OAuth2 and high-load APIs', label: 'Case study' },
  { slug: 'superjet-egypt-booking', name: 'Superjet Egypt', blurb: 'Bus booking engine for a national transport company', label: 'Case study' },
  { slug: 'madariskm-lms', name: 'Madariskm', blurb: 'School management and learning platform (LMS)', label: 'Case study' },
  { slug: 'wsa-elite-freight-network', name: 'WSA Elite', blurb: 'Network portal for freight forwarders', label: 'wsa-elite.com' },
  { slug: 'gaseel-express', name: 'Gaseel Express', blurb: 'On-demand laundry booking API', label: 'gaseelexpress.sa' },
  { slug: 'abudiyab-rent-a-car', name: 'Abudiyab Rent A Car', blurb: 'Rental booking with dynamic pricing and bank payments', label: 'KSA' },
  { slug: 'pyramids-freight', name: 'Pyramids Freight', blurb: 'Freight pricing and shipment tracking', label: 'pyramidsfreight.com' },
  { slug: 'persona-international', name: 'Persona International', blurb: 'Skills assessment and training platform', label: 'personainternational.com' },
];

/** Client tiles shown on the home page (the full list lives on /projects/). */
export const HOME_CLIENTS = ['al-taawoun-fc-portal', 'mapp-multi-tenant-ecommerce', 'ettazenn-wellness-health-app', 'reviewapp-sa', 'wsa-elite-freight-network', 'gaseel-express'];

/** Everything not in the client grid. */
export const moreProjects = () => projects.filter((p) => p.slug !== 'erp-copilot' && !clientCards.some((c) => c.slug === p.slug));
