// Single source of truth for the site's content.
// Edit text here; the page components only handle layout.

export const profile = {
  name: 'Aleksandar Janjikj',
  role: 'Full-Stack Software Engineer',
  location: 'Skopje, North Macedonia',
  email: 'aleksandar.janik34@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aleksandar-janjikj-0709a0161/',
  cvFile: '/Aleksandar-Janjikj-CV.pdf',
  availability: 'Open to new full-stack roles',
  // Other spellings people search for (Cyrillic and without the "j").
  alternateNames: ['Aleksandar Janjik', 'Александар Јањиќ'],
  headline: 'I build production web and mobile products, from the database to deployment.',
  summary:
    'Full-stack software engineer with 6+ years of experience delivering marketplace and e-commerce systems with TypeScript, Angular, Ionic, NestJS, MongoDB, Redis and OpenSearch. I am comfortable working directly with clients and owning features from architecture through deployment and production support.',
};

export const stats = [
  { value: '6+', label: 'years building production software' },
  { value: '3', label: 'live marketplace & e-commerce products' },
  { value: 'Web + Mobile', label: 'web, iOS and Android from one TypeScript stack' },
  { value: '10.00', label: 'GPA, Master’s at FINKI' },
];

export const skills = [
  {
    group: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'Angular', 'Ionic', 'Vue.js', 'NGXS', 'HTML', 'CSS', 'Responsive design'],
  },
  {
    group: 'Backend & data',
    items: ['NestJS', 'Node.js', 'REST APIs', 'WebSockets', 'MongoDB', 'SQL', 'Redis', 'OpenSearch'],
  },
  {
    group: 'Platform & delivery',
    items: ['Docker', 'Nginx', 'Git', 'Capacitor', 'Stripe', 'Auth & 2FA', 'Prometheus / Grafana'],
  },
];

export const experience = [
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

export const projects = [
  {
    name: 'TCG Bulk',
    tagline: 'Reverse marketplace for trading cards',
    period: 'Oct 2021 – Present',
    url: 'https://tcgbulk.com/',
    image: 'tcgbulk',
    role: 'Led end-to-end development',
    points: [
      'Customer web and mobile app (web, Android, iOS), public SSR website, admin workflows and the NestJS backend.',
      'Multi-stage workflows for bulk cards, singles, sealed products and collection evaluations: buyer matching, budgets, shipping, tracking, disputes, refunds and seller payouts.',
      'JWT and social auth, refresh tokens, role-based access, email and SMS 2FA, rate limiting and protected admin operations.',
      'Redis caching and real-time messaging, OpenSearch catalog search, external TCG data sync, and Stripe, shipment tracking, email, SMS, push and cloud-storage integrations.',
      'Containerized and operated with Docker, Nginx, MongoDB replica sets, Redis, OpenSearch and Prometheus/Grafana.',
    ],
    stack: ['Angular', 'Ionic', 'NestJS', 'MongoDB', 'Redis', 'OpenSearch', 'Stripe', 'Docker'],
  },
  {
    name: 'Sell Poke Codes',
    tagline: 'Marketplace for Pokémon digital codes',
    period: 'Jun 2022 – Present',
    url: 'https://sellpokecodes.com/',
    image: 'sellpokecodes',
    role: 'Full-stack development',
    points: [
      'Web, mobile, backend and admin features for authentication, catalog, cart, checkout, order processing, inventory, promotions and site content.',
      'Built the production product and supported its deployment and ongoing development.',
    ],
    stack: ['Angular', 'Ionic', 'NestJS', 'MongoDB'],
  },
  {
    name: 'Voltix',
    tagline: 'Computer hardware e-commerce platform',
    period: 'Nov 2025 – Present',
    url: null,
    image: null,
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
    url: null,
    image: null,
    role: 'Design & development',
    points: [
      'Create tests, assign homework, maintain student portfolios and automate recurring classroom processes.',
    ],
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
