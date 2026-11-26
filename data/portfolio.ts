// All portfolio content lives here. Edit this file to update the site.
// Everything below comes from the resume (Nov 2026) and the personal-projects list.

export const profile = {
  name: 'Himanshu Yadav',
  initials: 'HY',
  title: 'Frontend Developer',
  roles: ['React.js Developer', 'Next.js Developer', 'React Native Developer', 'Frontend Team Lead', 'UI Engineer'],
  tagline:
    'I build fast, reliable and scalable web and mobile interfaces with React.js, Next.js, React Native and TypeScript, from enterprise platforms to products people use every day.',
  summary: [
    'Frontend Developer with 4+ years of professional experience across GlobalLogic, Tudip Technologies and Pegasus Technologies, building production-grade web applications with React.js, TypeScript, JavaScript (ES6+) and Next.js.',
    'At GlobalLogic I lead a team of 6 developers on an enterprise Building Management System (BMS), owning task prioritization, delivery and code quality with 90%+ code coverage and SonarQube-compliant code.',
    'Beyond the web, I have built a React Native mobile app alongside its website. I care about reusable component architecture, clean REST API integration, predictable state management, responsive UI and frontend performance, and I am currently going deep on system design and AI: LLMs, prompt engineering, RAG and vector databases.',
  ],
  email: 'himanshu960425@gmail.com',
  linkedin: 'https://www.linkedin.com/in/himanshu-yadav-b32a26224/',
  github: 'https://github.com/Himanshu9604',
  // Put your compiled resume PDF in /public with this exact name.
  resume: '/Himanshu_Yadav_Resume.pdf',
};

export const stats = [
  { value: 4, suffix: '+', label: 'Years building for the web' },
  { value: 6, suffix: '', label: 'Developers led at GlobalLogic' },
  { value: 90, suffix: '%+', label: 'Unit test code coverage' },
  { value: 7, suffix: '', label: 'Projects built & shipped' },
];

/* ---------- Tech logos ----------
   Icons come from the Devicon CDN. If an icon fails to load, a clean text badge is shown instead.
   `invert` brightens logos that are black by default so they show on the dark theme. */
export const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';

export const techIcons: Record<string, { icon: string; invert?: boolean }> = {
  'React.js': { icon: 'react/react-original' },
  'React Native': { icon: 'react/react-original' },
  'Next.js': { icon: 'nextjs/nextjs-original', invert: true },
  TypeScript: { icon: 'typescript/typescript-original' },
  JavaScript: { icon: 'javascript/javascript-original' },
  HTML5: { icon: 'html5/html5-original' },
  CSS3: { icon: 'css3/css3-original' },
  'Tailwind CSS': { icon: 'tailwindcss/tailwindcss-original' },
  'Redux Toolkit': { icon: 'redux/redux-original' },
  'Material UI': { icon: 'materialui/materialui-original' },
  'Framer Motion': { icon: 'framermotion/framermotion-original', invert: true },
  Jest: { icon: 'jest/jest-plain' },
  Vitest: { icon: 'vitest/vitest-original' },
  SonarQube: { icon: 'sonarqube/sonarqube-original' },
  'Node.js': { icon: 'nodejs/nodejs-original' },
  'Express.js': { icon: 'express/express-original', invert: true },
  MongoDB: { icon: 'mongodb/mongodb-original' },
  'Socket.io': { icon: 'socketio/socketio-original', invert: true },
  Git: { icon: 'git/git-original' },
  GitHub: { icon: 'github/github-original', invert: true },
  Docker: { icon: 'docker/docker-original' },
  Vite: { icon: 'vitejs/vitejs-original' },
  npm: { icon: 'npm/npm-original-wordmark' },
  Postman: { icon: 'postman/postman-original' },
  Jira: { icon: 'jira/jira-original' },
  ESLint: { icon: 'eslint/eslint-original' },
  Axios: { icon: 'axios/axios-plain', invert: true },
};

export type SkillCard = {
  title: string;
  caption: string;
  glyph: 'core' | 'mobile' | 'state' | 'ui' | 'test' | 'perf' | 'tools' | 'server';
  /* layout: 'hero' spans 2 columns everywhere above phone size,
     'wide' spans 2 of 3 columns on desktop only */
  size?: 'hero' | 'wide';
  logos: string[];
  extras?: string[];
  stat?: { value: string; label: string };
};

// Order matters: it is laid out row by row on a 3-column grid.
export const skillCards: SkillCard[] = [
  {
    title: 'Core frontend',
    caption: 'Production React.js and Next.js (App Router, SSR, SSG) with strict TypeScript.',
    glyph: 'core',
    size: 'hero',
    logos: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
    extras: ['React Hooks', 'Custom Hooks', 'Context API', 'React Router', 'SSR / SSG'],
    stat: { value: '4+', label: 'years in production' },
  },
  {
    title: 'Mobile',
    caption: 'Cross-platform apps with React Native.',
    glyph: 'mobile',
    logos: ['React Native'],
  },
  {
    title: 'State & data',
    caption: 'Predictable state and clean API layers.',
    glyph: 'state',
    logos: ['Redux Toolkit', 'Axios'],
    extras: ['Zustand', 'Jotai', 'TanStack Query', 'REST APIs'],
  },
  {
    title: 'Testing & quality',
    caption: 'Quality gates that keep releases safe.',
    glyph: 'test',
    logos: ['Jest', 'Vitest', 'SonarQube'],
    extras: ['React Testing Library', 'ESLint', 'Prettier'],
    stat: { value: '90%+', label: 'coverage' },
  },
  {
    title: 'Styling & UI',
    caption: 'Design-system friendly, responsive interfaces.',
    glyph: 'ui',
    logos: ['Tailwind CSS', 'Material UI', 'Framer Motion'],
    extras: ['shadcn/ui', 'CSS Modules', 'Dark/Light Theming'],
  },
  {
    title: 'Backend & real-time',
    caption: 'Full-stack JavaScript in my own products.',
    glyph: 'server',
    logos: ['Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
  },
  {
    title: 'Tools & workflow',
    caption: 'Agile delivery with a modern toolchain.',
    glyph: 'tools',
    size: 'wide',
    logos: ['Git', 'GitHub', 'Docker', 'Vite', 'npm', 'Postman', 'Jira'],
  },
];

// Shown as a full-width strip under the skill cards.
export const engineeringPractices = [
  { title: 'Component architecture', detail: 'Reusable, composable UI libraries' },
  { title: 'Performance', detail: 'Code splitting, lazy loading, memoization' },
  { title: 'Rendering', detail: 'SSR, SSG and client rendering in Next.js' },
  { title: 'Forms & validation', detail: 'Complex multi-step business workflows' },
  { title: 'Frontend system design', detail: 'Layers, data flow and scalability' },
];

/* ---------- Currently learning ----------
   These are areas being studied right now, shown honestly as "learning", not as work experience. */
export const learning = [
  {
    title: 'System Design',
    glyph: 'system',
    points: ['High-level & low-level design', 'Scalability, caching & load balancing', 'Frontend system design'],
  },
  {
    title: 'Generative AI & LLMs',
    glyph: 'ai',
    points: ['How large language models work', 'Integrating LLM APIs into apps', 'Streaming AI responses in the UI'],
  },
  {
    title: 'Prompt Engineering',
    glyph: 'prompt',
    points: ['Prompt patterns & few-shot prompting', 'Structured outputs', 'Evaluating prompt quality'],
  },
  {
    title: 'RAG',
    glyph: 'rag',
    points: ['Retrieval-Augmented Generation', 'Chunking & retrieval strategies', 'Grounding answers in your data'],
  },
  {
    title: 'Vector Databases',
    glyph: 'vector',
    points: ['Embeddings', 'Similarity search', 'Vector stores for AI apps'],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  context?: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'GlobalLogic',
    role: 'Software Developer (Team Lead)',
    period: 'Jan 2025 — Present',
    context: 'Hitachi Building Management System (BMS)',
    current: true,
    points: [
      'Lead a team of 6 developers: plan and prioritize tasks, distribute work, unblock teammates and ship features and releases on time.',
      'Built a BMS module from scratch with React.js, Next.js and TypeScript to monitor and manage building automation devices.',
      'Implemented device configuration, alarm management, service management and controller–device linkage workflows.',
      'Integrated REST APIs, managed state with Redux Toolkit and built business workflows with complex form validation.',
      'Maintained 90%+ code coverage and drove the team to resolve SonarQube security vulnerabilities and code-quality issues.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'SonarQube'],
  },
  {
    company: 'Tudip Technologies',
    role: 'Software Developer',
    period: 'Nov 2023 — Jan 2025',
    points: [
      'Developed and maintained production web applications with React.js and JavaScript, from business requirements to release.',
      'Built reusable, responsive UI components to keep interfaces consistent across application modules.',
      'Integrated REST APIs and implemented state management for dynamic, data-driven screens.',
      'Debugged UI and API integration issues and optimized frontend performance for better stability.',
    ],
    stack: ['React.js', 'JavaScript', 'REST APIs', 'Agile'],
  },
  {
    company: 'Pegasus Technologies',
    role: 'Software Developer',
    period: 'Oct 2022 — Oct 2023',
    points: [
      'Developed reusable UI components with React.js and Material UI, improving consistency and development speed.',
      'Integrated REST APIs for dynamic data handling across application workflows.',
      'Shipped new features based on business requirements and user feedback.',
    ],
    stack: ['React.js', 'Material UI', 'REST APIs'],
  },
];

export type Project = {
  id: string;
  name: string;
  kind: 'personal' | 'professional';
  platform: string;
  url?: string;
  meta: { label: string; value: string }[];
  summary: string;
  features: string[];
  contribution: string[];
  stack: string[];
  accent: 'blue' | 'gold' | 'silver';
};

export const projects: Project[] = [
  {
    id: 'bms',
    name: 'Hitachi Building Management System',
    kind: 'professional',
    platform: 'Enterprise web platform',
    meta: [
      { label: 'Company', value: 'GlobalLogic' },
      { label: 'Role', value: 'Software Developer (Team Lead)' },
      { label: 'Timeline', value: 'Jan 2025 — Present' },
      { label: 'Team', value: 'Led 6 developers' },
    ],
    summary:
      'An enterprise Building Management System (BMS) for monitoring and managing building automation devices across controllers, controller models, services, alarms, alarm libraries and device linkage groups.',
    features: [
      'Device configuration for controllers and controller models',
      'Alarm management with alarm libraries',
      'Service management workflows',
      'Controller–device linkage through device linkage groups',
      'Multi-step business workflows with complex form validation',
    ],
    contribution: [
      'Built a BMS module from scratch with React.js, Next.js and TypeScript.',
      'Led a team of 6 developers: planned and prioritized tasks, distributed work and unblocked teammates for on-time releases.',
      'Integrated REST APIs and managed application state with Redux Toolkit.',
      'Built reusable, scalable UI components with Tailwind CSS to speed up new features.',
      'Kept 90%+ unit test coverage and drove the team to clear SonarQube security and code-quality issues.',
      'Improved application performance and fixed critical bugs in a large enterprise codebase.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'REST APIs', 'Jest', 'SonarQube'],
    accent: 'blue',
  },
  {
    id: 'servicehelpers',
    name: 'ServiceHelpers',
    kind: 'professional',
    platform: 'Website + React Native app',
    url: 'https://servicehelpers.in',
    meta: [
      { label: 'Platforms', value: 'Web & Android/iOS app' },
      { label: 'Type', value: 'Local services marketplace' },
    ],
    summary:
      'A local services platform, with a website and a React Native mobile app, for finding plumbers, electricians, carpenters, shops and more by city.',
    features: [
      'City-wise search and service categories',
      'Vendor profiles with reviews',
      'Jobs, buy & sell and property listings',
      'Local news and gold/silver rates',
      'Vendor sign-up, login and listing flow',
      'Server-rendered pages for SEO',
    ],
    contribution: [
      'Built the website and the React Native mobile app.',
      'Implemented the vendor sign-up, login and listing flow.',
      'Delivered server-rendered pages so listings are discoverable on search engines.',
    ],
    stack: ['React Native', 'React.js', 'Server-side rendering', 'SEO', 'REST APIs'],
    accent: 'gold',
  },
  {
    id: 'trainingamigo',
    name: 'TrainingAmigo',
    kind: 'professional',
    platform: 'Web application',
    meta: [
      { label: 'Timeline', value: 'Apr 2023' },
      { label: 'Type', value: 'Digital well-being / sports' },
    ],
    summary: 'A digital well-being application to track sports activity and performance records, with live sports data and analytics.',
    features: [
      'Sports activity tracking',
      'Performance records over time',
      'Live sports data from third-party APIs',
      'Analytics views for activity and performance',
    ],
    contribution: [
      'Built the React.js frontend for activity tracking and performance records.',
      'Integrated third-party REST APIs to show live sports data and analytics.',
    ],
    stack: ['React.js', 'JavaScript', 'REST APIs', 'Third-party APIs'],
    accent: 'silver',
  },
  {
    id: 'boomcloud',
    name: 'BoomCloud',
    kind: 'professional',
    platform: 'SaaS web application',
    meta: [{ label: 'Domain', value: 'Dental membership management' }],
    summary: 'A dental membership management platform for creating and managing membership programs across multiple dental practices.',
    features: ['Admin module', 'Practice module', 'Member module', 'Treatment module'],
    contribution: [
      'Built the application from scratch with React.js and Material UI.',
      'Developed reusable UI components across the Admin, Practice, Member and Treatment modules.',
      'Integrated the React.js frontend with a Node.js/Express.js backend and MongoDB.',
    ],
    stack: ['React.js', 'Material UI', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'blue',
  },
  {
    id: 'netadata',
    name: 'NetaData',
    kind: 'personal',
    platform: 'Public data website',
    url: 'https://netadata.in',
    meta: [{ label: 'Type', value: 'Civic information platform' }],
    summary: 'A site for looking up Indian politicians, political parties, states and constituencies.',
    features: [
      'Politician profiles: assets, cases, education, career and history',
      'Rankings such as the richest MPs',
      'Search across politicians, parties, states and constituencies',
    ],
    contribution: ['Designed and built the product end to end, from data presentation to search and rankings.'],
    // TODO: replace with the real tech stack used for NetaData.
    stack: ['Search', 'Rankings', 'Public data'],
    accent: 'gold',
  },
  {
    id: 'hms',
    name: 'Hospital Management System',
    kind: 'personal',
    platform: 'Full-stack web application',
    url: 'https://hms.reacheaven.com',
    meta: [{ label: 'Type', value: 'Healthcare operations' }],
    summary: 'A web app for running day-to-day hospital operations from one place.',
    features: [
      'OPD and IPD management',
      'Pharmacy module',
      'Patient and doctor records',
      'Staff attendance',
      'Reports, financial data and a main dashboard',
    ],
    contribution: [
      'Built the full application: React.js frontend, Node.js/Express.js REST APIs and MongoDB.',
      'Implemented CRUD workflows and data-driven dashboards for daily operations.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    accent: 'silver',
  },
  {
    id: 'chat',
    name: 'Real-Time Chat Application',
    kind: 'personal',
    platform: 'Real-time web app',
    meta: [{ label: 'Timeline', value: 'Jul 2023' }],
    summary: 'A real-time chat application with multiple chat rooms and instant messaging.',
    features: ['Multiple chat rooms', 'Instant messaging'],
    contribution: ['Used Socket.io for bidirectional communication between the React.js frontend and Node.js backend.'],
    stack: ['React.js', 'Node.js', 'Socket.io'],
    accent: 'blue',
  },
];

export type Layer = { title: string; items: string[] };
export type Architecture = {
  id: string;
  name: string;
  caption: string;
  layers: Layer[];
  principles: string[];
};

export const architectures: Architecture[] = [
  {
    id: 'bms',
    name: 'Enterprise BMS module',
    caption: 'How the BMS frontend module I built is layered, from screens down to backend services.',
    layers: [
      { title: 'UI layer', items: ['Next.js + React.js screens', 'Reusable Tailwind components', 'Form validation'] },
      { title: 'State', items: ['Redux Toolkit store', 'Typed with TypeScript'] },
      { title: 'API layer', items: ['REST API integration', 'Business workflows'] },
      { title: 'Domain services', items: ['Controllers & models', 'Alarms & alarm libraries', 'Device linkage groups'] },
    ],
    principles: ['90%+ unit test coverage', 'SonarQube quality gates', 'Reusable component library', 'Team of 6, planned delivery'],
  },
  {
    id: 'servicehelpers',
    name: 'ServiceHelpers platform',
    caption: 'One product, two clients: an SEO-friendly website and a React Native app sharing the same features.',
    layers: [
      { title: 'Clients', items: ['Website (server-rendered for SEO)', 'React Native mobile app'] },
      { title: 'Features', items: ['City-wise search & categories', 'Vendor profiles & reviews', 'Jobs, buy & sell, property'] },
      { title: 'Vendor flow', items: ['Sign-up & login', 'Listing management'] },
      { title: 'Content', items: ['Local news', 'Gold/silver rates'] },
    ],
    principles: ['SSR pages for search engines', 'Shared features across web & mobile', 'City-first information design'],
  },
  {
    id: 'hms',
    name: 'Hospital Management System',
    caption: 'A modular web app where every hospital department is its own module, tied together by one dashboard.',
    layers: [
      { title: 'React.js client', items: ['Main dashboard', 'Reports & financial data'] },
      { title: 'Modules', items: ['OPD & IPD', 'Pharmacy', 'Patients & doctors', 'Staff attendance'] },
      { title: 'REST API', items: ['Node.js + Express.js', 'CRUD workflows'] },
      { title: 'Database', items: ['MongoDB'] },
    ],
    principles: ['Module-per-department structure', 'Data-driven dashboards', 'Full-stack JavaScript'],
  },
  {
    id: 'rag',
    name: 'RAG pipeline · learning',
    caption: 'A Retrieval-Augmented Generation flow I am studying: how an AI assistant answers from your own data instead of guessing.',
    layers: [
      { title: 'Ingest', items: ['Load documents', 'Split into chunks'] },
      { title: 'Embed', items: ['Embedding model', 'Text → vectors'] },
      { title: 'Retrieve', items: ['Vector database', 'Similarity search', 'Top-k context'] },
      { title: 'Generate', items: ['Prompt template + context', 'LLM answer', 'Streamed to the UI'] },
    ],
    principles: ['Grounded answers', 'Semantic search', 'Prompt engineering', 'Currently learning'],
  },
];

export const achievements = [
  { title: 'Eminence Award', org: 'GlobalLogic', detail: 'Awarded for outstanding contribution and performance.', tier: 'gold' },
  { title: 'Sports Award (3 times)', org: 'GlobalLogic', detail: 'Recognized three times for excellence in company sports events.', tier: 'gold' },
  { title: 'Appreciation Certificates', org: 'GlobalLogic', detail: 'Multiple appreciations from leadership for consistent quality delivery.', tier: 'silver' },
];

export const certifications = [
  { title: 'Meta Front-End Developer Professional Certificate', org: 'Meta', area: 'Frontend engineering' },
  { title: 'GitHub Foundations', org: 'Microsoft / GitHub', area: 'Git & collaboration' },
];

export const education = {
  school: 'Datta Meghe College of Engineering, Nagpur University',
  degree: 'Bachelor of Engineering in Information Technology',
  period: '2018 — 2022',
  score: '83%',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'System Design' },
  { id: 'learning', label: 'AI & Learning' },
  { id: 'contact', label: 'Contact' },
];
