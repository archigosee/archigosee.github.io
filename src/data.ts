export type Category = 'Health' | 'Fintech' | 'Web' | 'Mobile' | 'AI & Bots'

export type Project = {
  id: string
  title: string
  category: Category
  year: string
  accent: string
  summary: string
  highlights: string[]
  stack: string[]
  live?: string
  repo?: string // only for public repositories
  apk?: string // public Android APK download
  platform: 'web' | 'mobile' | 'ai'
}

export const profile = {
  name: 'Kaleab Mekonnen',
  first: 'Kaleab',
  last: 'Mekonnen',
  role: 'Full-Stack Developer',
  role2: 'AI Automation',
  location: 'Ethiopia',
  github: 'https://github.com/archigosee',
  linkedin: 'https://www.linkedin.com/in/kaleab-mekonnen-4a6932277/',
  handle: 'archigosee',
  email: 'kaleabmekonnen45@gmail.com',
  quote: 'Programming is 10% coding and 90% figuring out why it is not working.',
}

export const projects: Project[] = [
  {
    id: 'healthextend',
    title: 'HealthExtend AI',
    category: 'Health',
    year: '2026',
    accent: '#22d3ee',
    platform: 'ai',
    summary:
      'An Amharic-first clinical co-pilot for Ethiopia’s Health Extension Workers: describe symptoms by text or voice, get guided follow-up questions and a clear referral flag when danger signs appear. Accepted into EAII startup incubation (2026).',
    highlights: [
      'Amharic / English toggle with voice input',
      'Confidence-based follow-up questions and danger-sign referral banners',
      'Offline queuing, with an offline fallback engine when the cloud AI is unreachable',
      'Installable PWA, tested on Android, deployed on Vercel',
    ],
    stack: ['TypeScript', 'React', 'Express', 'Gemini API', 'PWA', 'Vercel'],
    live: 'https://healthextend-ai.vercel.app',
  },
  {
    id: 'wada',
    title: 'Wada Clinic',
    category: 'Health',
    year: '2026',
    accent: '#34d399',
    platform: 'web',
    summary: 'A fast, accessible and trustworthy website for a family-medicine clinic, with a calm, reassuring visual language.',
    highlights: [
      'Next.js App Router with full TypeScript',
      'Appointment forms validated end to end with React Hook Form and Zod',
      'Accessibility and performance treated as first-class requirements',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Hook Form', 'Zod'],
  },
  {
    id: 'clinic-management',
    title: 'Clinic Management System',
    category: 'Health',
    year: '2026',
    accent: '#60a5fa',
    platform: 'web',
    summary:
      'A front-desk-to-doctor workflow app for a physiotherapy clinic: reception registers and checks in patients, doctors work a real-time queue, admins manage roles and audit activity.',
    highlights: [
      'Role-based screens for receptionist, doctor and admin, plus shared reports',
      'Real-time waiting-room queue with Firestore listeners',
      'Appointments, follow-ups, daily/monthly/date-range patient counts and an audit log',
      'Demo mode with fictional patients and one-click role logins, no Firebase keys needed',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Firebase Auth', 'Firestore'],
    live: 'https://clinic-flow-demo-ecru.vercel.app',
    repo: 'https://github.com/archigosee/physiotherapy',
  },
  {
    id: 'eyor',
    title: 'Eyor Medical Services',
    category: 'Health',
    year: '2026',
    accent: '#60a5fa',
    platform: 'web',
    summary: 'Patient-facing platform for Iyor Medical Services covering specialists, departments, emergency info and bookings, plus an admin portal for appointments.',
    highlights: [
      'SvelteKit 2 with Supabase Postgres and Auth',
      'Installable Progressive Web App',
      'Admin portal to manage appointments and content',
    ],
    stack: ['SvelteKit', 'Supabase', 'PostgreSQL', 'Tailwind 4', 'PWA'],
    live: 'https://iyorhospital.com.et',
  },
  {
    id: 'faydapay',
    title: 'FaydaPay',
    category: 'Fintech',
    year: '2026',
    accent: '#fbbf24',
    platform: 'mobile',
    summary: 'Turns Ethiopia’s Fayda digital ID into a portable credit profile: sign in with Fayda, get a FaydaScore, approve bank access requests and take an instant micro-loan to a mobile wallet. The live demo uses fictional identities and mock payments.',
    highlights: [
      'Flutter app for Android and web with a FaydaScore gauge, cross-bank debt check and borrowing power',
      'CIBA-style consent prompts so banks only see your score after you approve',
      'Go backend with a Fayda OIDC (eSignet) simulator, risk aggregator, debt registry and audit trail, run with Docker',
      'Standalone demo mode: mock e-KYC and a mock Telebirr rail, with no real money or ID data',
    ],
    stack: ['Flutter', 'Dart', 'Go', 'PostgreSQL', 'Docker', 'OIDC'],
    live: 'https://faydapay-demo.vercel.app',
    repo: 'https://github.com/archigosee/faydapay-backend',
    apk: 'https://faydapay-demo.vercel.app/downloads/faydapay-demo.apk',
  },
  {
    id: 'bete3d',
    title: 'Bete 3D — Web AR for Shops',
    category: 'Web',
    year: '2026',
    accent: '#f472b6',
    platform: 'web',
    summary:
      'See furniture, appliances and decor in your own room at true size, straight from a Telegram link or a QR price tag. No app to install. Shops send photos and measurements; they get product pages, printable QR tags and a monthly views report.',
    highlights: [
      'Web AR with model-viewer: WebXR, Android Scene Viewer and iOS Quick Look',
      'CLI that scales every 3D model to its real size and keeps it under 5 MB for mid-range phones',
      '“Will it fit?” check, Amharic and English pages, privacy-first visit counter',
      '64 automated tests; runs entirely on Cloudflare’s free tier (Pages + D1)',
    ],
    stack: ['JavaScript', 'Node.js', 'model-viewer', 'Cloudflare Pages', 'D1'],
    live: 'https://bete-3d.pages.dev',
    repo: 'https://github.com/archigosee/ar-shop-kit',
  },
  {
    id: 'car-rental',
    title: 'High Class Car Rent',
    category: 'Web',
    year: '2026',
    accent: '#f97316',
    platform: 'web',
    summary: 'Premium car rental and airport shuttle booking for Addis Ababa, with a fleet showcase and an admin dashboard.',
    highlights: [
      'Airport shuttle and fleet booking flows',
      'Admin dashboard for bookings and fleet management',
      'Bilingual: English and Amharic',
    ],
    stack: ['Next.js', 'TypeScript', 'i18n', 'lowdb', 'Vercel'],
    live: 'https://v0-car-rental-website-sigma-six.vercel.app',
  },
  {
    id: 'coffee',
    title: 'Coffee Supply-Chain Tracker',
    category: 'Web',
    year: '2025',
    accent: '#d97706',
    platform: 'web',
    summary:
      'Farm-to-cup traceability for Ethiopian coffee: farmers register batches, ownership moves along the chain, certifiers issue certificates, and anyone can verify a batch by code.',
    highlights: [
      'Five role dashboards (farmer, cooperative, exporter, certifier, admin)',
      'Register, transfer, confirm and certify flows on a simulated ledger',
      'Public batch verification with shareable links',
      'English / Amharic UI; demo mode with seeded data',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Radix UI', 'Vercel'],
    live: 'https://coffee-origins-demo.vercel.app',
    repo: 'https://github.com/archigosee/coffee-supply-chain-tracker',
  },
  {
    id: 'ethiotech',
    title: 'EthioTech Dashboard',
    category: 'Web',
    year: '2025',
    accent: '#2dd4bf',
    platform: 'web',
    summary:
      'A KPI dashboard for Ethiopian startups: track revenue, MRR, burn and runway, users and retention, funding rounds, expenses, goals and alerts, with a startup health score.',
    highlights: [
      'Finance, growth, operations and analytics pages built from recorded monthly metrics',
      'Forms to record monthly metrics, expenses and funding rounds, with live month-over-month changes',
      'Goals, burn-rate and runway alerts, and a startup health score',
      'Supabase (Postgres + Auth) backend; demo mode with a seeded startup and demo login',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind', 'Vercel'],
    live: 'https://ethiotech-demo.vercel.app',
    repo: 'https://github.com/archigosee/EthiTech',
  },
  {
    id: 'zmart',
    title: 'Z-Mart',
    category: 'Web',
    year: '2024',
    accent: '#818cf8',
    platform: 'web',
    summary: 'An e-commerce storefront for Zobel Technology, with product catalogue and cart, plus a separate commerce backend.',
    highlights: ['Next.js storefront', 'Product catalogue and cart', 'Several iterations across JS and TS builds'],
    stack: ['Next.js', 'TypeScript', 'Node.js'],
    live: 'https://z-mart1.vercel.app',
  },
  {
    id: 'focuslock',
    title: 'FocusLock',
    category: 'Mobile',
    year: '2026',
    accent: '#a3e635',
    platform: 'mobile',
    summary: 'A no-distraction Android app: start a focus session and distracting apps stay blocked until it ends, with a multi-step challenge to quit early.',
    highlights: [
      'App blocking with Accessibility Services and Device Admin',
      'Sessions resume after a reboot; session history',
      'Material 3 design',
    ],
    stack: ['Android', 'Java', 'Material 3'],
  },
  {
    id: 'amharic-assistant',
    title: 'Selam: Amharic Voice Assistant',
    category: 'AI & Bots',
    year: '2026',
    accent: '#e879f9',
    platform: 'ai',
    summary: 'Selam, a voice assistant for Android that you talk to in Amharic: say a reminder, timer or question and the app turns it into an action. Work in progress.',
    highlights: ['Flutter app with recording, live waveform, chat UI and an offline demo mode', 'Fixed JSON contract with the AI (transcript, intent, slots, Amharic reply), so the app never parses free text', 'Gemini is called only from a small serverless proxy with signed install tokens and rate limits, so the API key never reaches the phone', 'Tests for the app and the proxy run in CI'],
    stack: ['Flutter', 'Dart', 'Gemini API', 'Node.js', 'Vercel'],
    repo: 'https://github.com/archigosee/Digital-Assistant',
  },
  {
    id: 'zobelbot',
    title: 'Zobel Bots & Mini Apps',
    category: 'AI & Bots',
    year: '2024',
    accent: '#38bdf8',
    platform: 'ai',
    summary: 'Telegram bots and Telegram Mini Apps that automate customer interactions and read Telegram user data right inside the chat.',
    highlights: ['Telegram Bot API automation in Python and JavaScript', 'Mini App front ends in React and Next.js', 'Deployed on Vercel'],
    stack: ['Telegram API', 'React', 'Next.js', 'Python'],
  },
]

export const layers = [
  {
    key: 'frontend',
    index: '01',
    name: 'Interface Layer',
    caption: 'Web, mobile and Telegram front ends',
    color: '#7c5cff',
    items: ['React', 'Next.js', 'SvelteKit', 'Flutter', 'TypeScript', 'Tailwind CSS', 'Three.js'],
  },
  {
    key: 'api',
    index: '02',
    name: 'API & Automation',
    caption: 'Services, bots and AI workflows',
    color: '#22d3ee',
    items: ['Node.js', 'Go', 'Python', 'REST APIs', 'Gemini API', 'Telegram Bots', 'AI Agents'],
  },
  {
    key: 'data',
    index: '03',
    name: 'Data, Cloud & Security',
    caption: 'Storage, deployment and hardening',
    color: '#34d399',
    items: ['PostgreSQL', 'Supabase', 'Firebase', 'Docker', 'Vercel', 'e-KYC / Auth', 'Security basics'],
  },
]
