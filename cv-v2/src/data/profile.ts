import mlOverview from '../assets/projects/mylumina-overview.webp';
import mlScreens1 from '../assets/projects/mylumina-screens-1.webp';
import mlScreens2 from '../assets/projects/mylumina-screens-2.webp';
import tcgOverview from '../assets/projects/tcgbulk-overview.webp';
import tcgBuyers from '../assets/projects/tcgbulk-buyers.webp';
import tcgLibrary from '../assets/projects/tcgbulk-library.webp';
import spcHome from '../assets/projects/sellpokecodes-home.png';
import spcSell from '../assets/projects/sellpokecodes-sell.png';

// Single source of truth for the site's content.
// Edit text here; the page components only handle layout.

export const profile = {
  name: 'Aleksandar Janjikj',
  role: 'Full-Stack Software Engineer',
  location: 'Skopje, North Macedonia',
  email: 'aleksandar.janik34@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aleksandar-janjikj-0709a0161/',
  cvFile: '/Aleksandar-Janjikj-CV.pdf',
  availability: 'Building My Lumina · open to new roles',
  // Other spellings people search for (Cyrillic and without the "j").
  alternateNames: ['Aleksandar Janjik', 'Александар Јањиќ'],
  headline: 'I build production web and mobile products, from the database to deployment.',
  summary:
    'Full-stack software engineer with 6+ years of experience delivering marketplace and e-commerce systems with TypeScript, Angular, Ionic, NestJS, MongoDB, Redis and OpenSearch. I am comfortable working directly with clients and owning features from architecture through deployment and production support. Right now I am the sole developer of My Lumina, an iOS and Android reading and audio-narration app.',
};

export const stats = [
  { value: '6+', label: 'years building production software' },
  { value: '100k+', label: 'downloads on a product I helped build' },
  { value: 'Web + Mobile', label: 'web, iOS and Android from one TypeScript stack' },
  { value: '10.00', label: 'GPA, Master’s at FINKI' },
];

export const skills = [
  {
    group: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'Angular', 'Angular Material', 'RxJS', 'Vue.js', 'NGXS', 'HTML', 'CSS', 'Responsive design'],
  },
  {
    group: 'Mobile',
    items: ['Ionic', 'Capacitor', 'Native plugins', 'Java (Android Media3)', 'Swift (AVFoundation)', 'Google & Apple sign-in', 'Background audio'],
  },
  {
    group: 'Backend & data',
    items: ['NestJS', 'Node.js', 'REST APIs', 'WebSockets', 'MongoDB', 'PostgreSQL', 'Drizzle', 'Zod', 'Redis', 'OpenSearch'],
  },
  {
    group: 'Platform & delivery',
    items: ['Docker', 'Nginx', 'Git', 'GitHub Actions', 'S3 storage', 'Stripe', 'Auth & 2FA', 'Prometheus / Grafana', 'Claude Code'],
  },
];

export const experience = [
  {
    role: 'Freelance Full-Stack Developer',
    company: 'Upwork',
    url: 'https://www.upwork.com/',
    place: 'Remote',
    period: 'Dec 2026 – Present',
    points: [
      'Sole developer of My Lumina for a client in Switzerland: an iOS and Android app for reading and listening to heritage texts, with an admin portal and API.',
      'Own the architecture, milestone planning and client communication, and deliver each milestone as a working vertical slice from database to app.',
      'Work with Claude Code as an AI pair programmer, backed by a written decision log, scoped tickets, tests and CI.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'DevXWay',
    url: 'https://www.linkedin.com/company/devxway/',
    place: 'Skopje',
    period: 'Jan 2020 – Oct 2026',
    points: [
      'Delivered web, mobile, backend and administration systems for marketplace and e-commerce products using Angular, Ionic, NestJS and MongoDB.',
      'Worked directly with international clients to turn business requirements into technical designs, delivery plans and production features.',
      'Owned features from API and database design through frontend integration, deployment, monitoring and production support.',
      'Designed secure REST APIs, complex business workflows, third-party integrations and performance improvements across TCG Bulk, Sell Poke Codes and Voltix.',
    ],
  },
  {
    role: 'Frontend Development Teaching Assistant',
    company: 'Brainster Academy',
    url: 'https://brainster.co/',
    place: 'Part-time',
    period: 'Aug 2023 – Present',
    points: [
      'Mentor students in JavaScript, HTML and CSS through practical exercises, debugging sessions, code reviews and project feedback.',
      'Explain core programming and frontend concepts in clear, practical terms and help students improve code quality and problem solving.',
    ],
  },
  {
    role: 'Web Programmer',
    company: 'MCA',
    url: 'https://www.mca.dev/',
    place: 'Skopje',
    period: 'Jul 2019 – Jan 2020',
    points: ['Built and maintained Angular user interfaces as part of a professional software development team.'],
  },
];

export type ProjectLink = { label: string; href: string; kind: 'web' | 'app' | 'android' | 'ios' };

export const projects = [
  {
    name: 'My Lumina',
    tagline: 'Mobile app for reading and listening to heritage texts',
    period: 'Dec 2026 – Present',
    role: 'Sole developer · freelance via Upwork',
    status: 'In development' as string | null,
    summary:
      'An iOS and Android app where people read heritage texts and listen to them as narration, even with the phone locked, plus an admin portal for publishing content. Built for a client in Switzerland.',
    metric: null as null | { value: string; label: string },
    gallery: [
      { src: mlOverview, alt: 'My Lumina design: ten app screens including sign-in, home, library, reader, audio player and subscription' },
      { src: mlScreens1, alt: 'My Lumina screens: welcome and login, home, library, search and book details' },
      { src: mlScreens2, alt: 'My Lumina screens: reading mode, reading settings, audio narration, subscription and profile' },
    ],
    links: [] as ProjectLink[],
    points: [
      'Architecture and all code: Ionic/Angular app for iOS and Android, Angular Material admin portal and NestJS API in one TypeScript monorepo with shared Zod contracts and CI.',
      'Reader and player that share one paragraph position: read and listen modes, speed, pauses between paragraphs, background music, font size and theme.',
      'Google and Apple sign-in with API-issued access and refresh tokens kept in the phone’s secure storage, and account deletion with Apple token revocation.',
      'Admin draft-and-publish workflow for books, chapters and paragraphs, published as static files to S3-compatible storage for fast loading.',
      'Next: AI import of PDFs with an LLM and human review, AI narration generated per paragraph, RevenueCat subscriptions and AdMob.',
    ],
    challenges: [
      'Narration that keeps playing on a locked phone: wrote a native Capacitor plugin in Java (Media3 ExoPlayer, MediaSessionService) and Swift (AVQueuePlayer, Now Playing), with pauses as native silence so nothing depends on JavaScript while locked, and a second player for background music. Device-tested on Android; iOS in progress.',
      'Offline-first sync of reading positions and bookmarks across devices with a unit-tested newest-wins merge; paragraph ids stay stable so progress survives text edits.',
      'Safe editing in the admin portal: versioned saves reject stale changes, and each book tracks whether it is published, has unpublished changes or was withdrawn.',
    ],
    stack: ['Ionic', 'Angular', 'Capacitor', 'NestJS', 'PostgreSQL', 'Drizzle', 'Zod', 'Java', 'Swift', 'S3', 'Claude Code'],
  },
  {
    name: 'TCG Bulk',
    tagline: 'Reverse marketplace for trading cards',
    period: 'Oct 2021 – Present',
    role: 'Led end-to-end development',
    summary:
      'An international marketplace that connects collectors with verified buyers and stores. Buyers set their own rates, budgets and acceptance criteria; sellers submit bulk cards, singles and sealed products. Live on the web, Android and iOS.',
    status: null as string | null,
    // Set to e.g. { value: '10,000+', label: 'Google Play downloads' } once confirmed.
    metric: null as null | { value: string; label: string },
    gallery: [
      { src: tcgOverview, alt: 'TCG Bulk on phone, laptop and tablet: bulk buyers list and TCG library' },
      { src: tcgBuyers, alt: 'TCG Bulk bulk buyers marketplace with buyer cards, ratings and rates' },
      { src: tcgLibrary, alt: 'TCG Bulk card library with game filters and market prices' },
    ],
    links: [
      { label: 'Website', href: 'https://tcgbulk.com/', kind: 'web' },
      { label: 'Web app', href: 'https://app.tcgbulk.com/', kind: 'app' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.tcg.bulk', kind: 'android' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/tcg-bulk/id1661146827', kind: 'ios' },
    ] as ProjectLink[],
    points: [
      'Customer web and mobile app, public SSR website, admin dashboard and the NestJS backend.',
      'Multi-stage workflows for bulk, singles, sealed products and collection evaluations: buyer matching, budgets, shipping, tracking, disputes, refunds and seller payouts.',
      'Digital card binder with real-time pricing and collection valuation, plus CSV import for large card lists.',
      'JWT and social auth, refresh tokens, role-based access, email and SMS 2FA, rate limiting and protected admin operations.',
      'Stripe and PayPal payments, shipment tracking, email, SMS, push notifications, in-app messaging and cloud storage.',
    ],
    challenges: [
      'Migrated catalog search to OpenSearch for faster, more scalable search, with bulk indexing and synchronization.',
      'Optimized large-volume data operations with MongoDB bulk writes and cut repeat queries with Redis caching.',
      'Made external card-data sync reliable with retries, persistent error tracking and admin tools for manual reindexing and recovery.',
      'Ran it in production with Docker, Nginx, MongoDB replica sets and Prometheus/Grafana monitoring.',
    ],
    stack: ['Angular', 'Ionic', 'TypeScript', 'RxJS', 'NestJS', 'MongoDB', 'Redis', 'OpenSearch', 'Stripe', 'PayPal', 'Docker'],
  },
  {
    name: 'Sell Poke Codes',
    tagline: 'Marketplace for Pokémon TCG Live codes',
    period: 'Jun 2022 – Present',
    role: 'Full-stack development',
    summary:
      'Users submit unused Pokémon TCG Live codes, see current buying rates, track their submissions and get paid. Available on the web, Android and iOS.',
    status: null as string | null,
    metric: { value: '100,000+', label: 'Google Play downloads' } as null | { value: string; label: string },
    gallery: [
      { src: spcHome, alt: 'Sell Poke Codes website homepage with app store buttons and phone preview' },
      { src: spcSell, alt: 'Sell Poke Codes sell page listing code sets with buying rates' },
    ],
    links: [
      { label: 'Website', href: 'https://sellpokecodes.com/', kind: 'web' },
      { label: 'Web app', href: 'https://app.sellpokecodes.com/', kind: 'app' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=sell.poke.codes', kind: 'android' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/sell-poke-codes/id1496548829', kind: 'ios' },
    ] as ProjectLink[],
    points: [
      'Public website, web app, iOS and Android apps, admin dashboard and backend services.',
      'Code submission by QR scan or paste, organized automatically by set and price.',
      'Searchable catalog, buying rates, inventory, promotions and order processing.',
      'Submission tracking, email notifications and PayPal payout workflows.',
    ],
    challenges: [] as string[],
    stack: ['Angular', 'Ionic', 'TypeScript', 'RxJS', 'NestJS', 'MongoDB', 'PayPal'],
  },
];

export const smallProjects = [
  {
    name: 'Voltix',
    tagline: 'Computer hardware e-commerce platform',
    period: 'Nov 2025 – Present',
    role: 'Storefront & admin development',
    points: [
      'Customer storefront and admin covering catalog, auth, cart, checkout, orders, inventory, promotions, search, filtering and multilingual content.',
      'Worked across Vue.js, the React-based Vendure admin, NestJS and SQL to connect frontend journeys with commerce workflows.',
    ],
    stack: ['Vue.js', 'Vendure', 'React', 'NestJS', 'SQL'],
  },
  {
    name: 'Teacher Assistant App',
    tagline: 'Master’s project · digital teacher notebook',
    period: 'Jul 2020 – Mar 2021',
    role: 'Design & development',
    points: ['Create tests, assign homework, maintain student portfolios and automate recurring classroom processes.'],
    stack: ['Web app', 'EdTech'],
  },
];

export const education = [
  {
    title: 'Master’s Degree, Education with ICT',
    school: 'FINKI, Faculty of Computer Science and Engineering',
    url: 'https://finki.ukim.mk/en',
    place: 'Skopje',
    period: '2020 – 2022',
    note: 'Graduated with a 10.00 GPA (60 ECTS)',
  },
  {
    title: 'Bachelor’s Degree, Computer Science and Engineering',
    school: 'FINKI, Faculty of Computer Science and Engineering',
    url: 'https://finki.ukim.mk/en',
    place: 'Skopje',
    period: '2016 – 2020',
    note: null,
  },
  {
    title: 'Microcontrollers and PLC Training',
    school: 'School Centre Kranj',
    url: null,
    place: 'Slovenia',
    period: 'Apr 2015',
    note: null,
  },
];

export const leadership =
  'Represented the sixth generation of FINKI students in 2017, 2018 and 2019 and helped organize the faculty’s employment and internship event.';

// Search-engine and social-preview text.
export const seo = {
  title: 'Aleksandar Janjikj | Full-Stack Software Engineer, Skopje',
  description:
    'Full-stack software engineer in Skopje with 6+ years building marketplace and e-commerce products with Angular, Ionic, NestJS, MongoDB, Redis and OpenSearch.',
  ogImage: '/og-image.png',
  ogImageAlt: 'Aleksandar Janjikj, Full-Stack Software Engineer: TypeScript, Angular, NestJS',
  portrait: '/aleksandar-janjikj.jpg',
  locale: 'en_US',
};
