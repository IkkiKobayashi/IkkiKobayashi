// Single source of truth for Michael Justin Surbano (@IkkiKobayashi) profile content.

export const profile = {
  name: 'Michael Justin Surbano',
  handle: '@IkkiKobayashi',
  tagline: 'Full-stack & AI-assisted web developer',
  standing: '4th-year BSIT student at Bicol University Polangui',
  school: 'Bicol University Polangui',
  location: 'POLANGUI, ALBAY · UTC+8',
  locationReadable: 'Polangui, Albay · UTC+8',
  githubUrl: 'https://github.com/IkkiKobayashi',
  reposUrl: 'https://github.com/IkkiKobayashi?tab=repositories',
};

export const bio = [
  "I'm Michael Justin Surbano, a 4th-year BSIT student at Bicol University Polangui and an aspiring IT professional based in Albay.",
  "I'm actively building and shipping individual full-stack projects—pairing clean interfaces with practical AI-assisted workflows, reliable fallbacks, and tools made for everyday people.",
];

export const capabilities = [
  [
    'Full-stack web applications',
    'Responsive frontends paired with Node.js/Express APIs, Supabase Auth, PostgreSQL (RLS), SQLite, and MongoDB.',
  ],
  [
    'AI-assisted workflows',
    'Energy-matched planning and clause analysis with structured output checks and local fallbacks.',
  ],
  [
    'Document & productivity tools',
    'Turning dense agreements and busy days into clear risk notes, focus timers, and PDF/TXT exports.',
  ],
  [
    'Local business websites',
    'Mobile-ready brand sites with real menus, local pricing, and serverless Messenger inquiry bridges.',
  ],
];

export const quickLinks = [
  ['Bulsa', 'bulsa-seven.vercel.app', 'https://bulsa-seven.vercel.app'],
  ['Pace App', 'pace-nu-ruby.vercel.app', 'https://pace-nu-ruby.vercel.app'],
  ['SideNote', 'sidenote-tau.vercel.app', 'https://sidenote-tau.vercel.app'],
  ["Surbano's", 'surbanos-eatery.vercel.app', 'https://surbanos-eatery.vercel.app'],
];

export const projects = [
  {
    name: 'bulsa',
    specimen: '01',
    badge: 'LIVE ON VERCEL',
    badgeTone: 'jade',
    title: 'Bulsa',
    summary:
      'Adaptive personal expense ledger with Philippine wallet setup, optional budget caps, 1-line quick parser, and a pre-purchase simulator.',
    chips: ['Node.js', 'SQLite', 'ES Modules', 'Vercel'],
    label: 'Open Bulsa on Vercel',
    url: 'https://bulsa-seven.vercel.app',
  },
  {
    name: 'pace',
    specimen: '02',
    badge: 'LIVE ON VERCEL',
    badgeTone: 'jade',
    title: 'Pace',
    summary:
      'Energy-matched timeboxing app with Supabase Auth, Postgres RLS persistence, Zen timer, reactive companion, and an AI coach.',
    chips: ['React 19', 'TypeScript', 'Supabase', 'Postgres', 'AI SDK'],
    label: 'Open Pace on Vercel',
    url: 'https://pace-nu-ruby.vercel.app',
  },
  {
    name: 'sidenote',
    specimen: '03',
    badge: 'LIVE ON VERCEL',
    badgeTone: 'jade',
    title: 'SideNote',
    summary:
      'Paste or upload PDF, DOCX, and TXT agreements before signing to see four risk levels, hidden conditions, conflicts, and PDF/TXT reports.',
    chips: ['Node.js', 'Express', 'Anthropic API', 'unpdf'],
    label: 'Open SideNote on Vercel',
    url: 'https://sidenote-tau.vercel.app',
  },
  {
    name: 'surbanos',
    specimen: '04',
    badge: 'LIVE ON VERCEL',
    badgeTone: 'jade',
    title: "Surbano's Eatery",
    summary:
      'Polangui wall menu board redesign for local stalls with live open hours, tabbed pricing, party bilao size picker, and order copier.',
    chips: ['HTML/CSS/JS', 'Vercel Functions', 'Meta API'],
    label: 'Visit live website',
    url: 'https://surbanos-eatery.vercel.app',
  },
  {
    name: 'marin',
    specimen: '05',
    badge: 'TEAM · GITHUB MANAGER',
    badgeTone: 'coral',
    title: 'M.A.R.I.N.',
    summary:
      'Multi-store stock monitor with low-stock and expiry alerts, branch transfers, and sales charts. Built with my BSIT 2A team.',
    chips: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    label: 'View repository',
    url: 'https://github.com/IkkiKobayashi/-final-project-M.A.R.I.N.',
  },
];

export const skills = [
  ['Languages', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'C#', 'SQL'],
  ['Frontend & UI', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  ['Backend & data', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'SQLite', 'MongoDB'],
  ['AI & APIs', 'Vercel AI SDK', 'Claude', 'Gemini', 'Meta API'],
  ['Tools & deploy', 'Git', 'GitHub', 'Vercel', 'VS Code', 'npm'],
];

export const closing = {
  heading: 'Always learning, always shipping.',
  body: 'Currently in my 4th year of BSIT at Bicol University Polangui (Polangui, Albay · UTC+8). Open to internships, collaborations, and junior web developer roles.',
  cta: 'Explore all repositories on GitHub',
  url: 'https://github.com/IkkiKobayashi?tab=repositories',
};
