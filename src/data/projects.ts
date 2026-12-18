export type Metric = {
  value: number
  decimals?: number
  suffix?: string
  prefix?: string
  label: string
}

export type Project = {
  id: string
  index: string
  title: string
  tagline: string
  year: string
  role: string
  stack: string[]
  metrics: Metric[]
  problem: string
  contribution: string
  results: string
  learned: string
  accent: 'lime' | 'coral'
  featured: boolean
  links?: {
    repo?: string
    live?: string
    altLive?: { label: string; url: string }
    report?: string
  }
}

export const projects: Project[] = [
  {
    id: 'goldenhour',
    index: '01',
    title: 'GoldenHour',
    tagline: 'Severity ranking & hospital readiness matching',
    year: '2026',
    role: 'Team project — frontend & data flow',
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Socket.IO'],
    metrics: [
      { value: 3, label: 'signals fused per case' },
      { value: 2, suffix: 'x', label: 'faster triage handoff' },
    ],
    problem:
      'Emergency dispatchers had no single view that ranked how severe an incoming case was and how ready each nearby hospital actually was — distance alone was a bad answer.',
    contribution:
      'Built the React + TypeScript interface, the case intake flow and the live status board, and wired the socket layer so bed availability and severity updates landed in real time.',
    results:
      'A nearness-and-readiness score ranked emergency cases and matched each patient to the most suitable hospital, with the readiness side updating live as capacity changed.',
    learned:
      'That the hard part of a matching system is agreeing on the score with the people who use it — the model mattered less than the ranking being explainable in one line.',
    accent: 'coral',
    featured: true,
  },
  {
    id: 'blackbox',
    index: '02',
    title: 'Black-Box Reverse Engineering',
    tagline: 'GenAI explanations for compiled binaries',
    year: '2026',
    role: 'Team project — 4-member BCA group',
    stack: ['Python', 'Streamlit', 'Ghidra', 'Groq LLM'],
    metrics: [
      { value: 3, label: 'sample programs verified against the original' },
      { value: 32, label: 'automated tests passing' },
    ],
    problem:
      'Reading decompiled output is slow and assumes reverse-engineering fluency, which locks most people out of understanding what a binary actually does.',
    contribution:
      'Wrote the headless Ghidra pipeline that decompiles an uploaded binary, chunked the output, and prompted an LLM to explain behaviour function by function.',
    results:
      'A Streamlit tool that turns a binary into a plain-language behaviour report, with an offline fallback so the analysis still works when no model is reachable.',
    learned:
      'Structured prompts and chunking beat one giant prompt — and every AI feature needs a degraded path that still ships value.',
    accent: 'lime',
    featured: true,
    links: {
      report: '/reports/blackbox-report.pdf',
      repo: 'https://github.com/spoorthispatil/Blackbox.git',
      live: 'https://blackbox-lspfqjbyeyswj2zhkrnlce.streamlit.app/',
    },
  },
  {
    id: 'careerlens',
    index: '03',
    title: 'CareerLens',
    tagline: 'ATS resume scoring platform',
    year: '2025',
    role: 'Solo build — ML service',
    stack: ['FastAPI', 'Scikit-learn', 'Docker', 'Vercel'],
    metrics: [
      { value: 98.45, decimals: 2, suffix: '%', label: 'category classifier accuracy' },
      { value: 37, label: 'automated tests passing' },
      { value: 11, label: 'companies in fit ranking' },
    ],
    problem:
      'Applicants get rejected by keyword filters without ever learning why, and generic advice does not map to a specific job description.',
    contribution:
      'Built the FastAPI ML microservice: resume classification, an ATS-style score and a keyword gap analysis against the target role, then containerised it with Docker for Hugging Face Spaces and deployed it on Vercel too.',
    results:
      'A scoring service that returns a role classification, a 0–100 ATS score and the exact missing keywords, deployed live with a web dashboard.',
    learned:
      'Serving a model is a product problem: clean request contracts and predictable errors matter as much as accuracy.',
    accent: 'coral',
    featured: true,
    links: {
      report: '/reports/careerlens-report.pdf',
      repo: 'https://github.com/spoorthispatil/CareerLens.git',
      live: 'https://career-lens-six-eta.vercel.app/',
      altLive: { label: 'Hugging Face', url: 'https://spoorthispatil-careerlens.hf.space/' },
    },
  },
  {
    id: 'segmentation',
    index: '04',
    title: 'Customer Segmentation',
    tagline: 'RFM analysis & win-back modelling',
    year: '2025',
    role: 'Solo analysis',
    stack: ['Python', 'Scikit-learn', 'K-Means'],
    metrics: [
      { value: 4338, label: 'customers segmented' },
      { value: 68.6, decimals: 1, suffix: '%', label: 'revenue from top 20%' },
      { value: 119, suffix: '%', label: 'estimated campaign ROI' },
    ],
    problem:
      'A flat customer list hides that a small slice of buyers carries most revenue, so retention spend was spread evenly and wasted.',
    contribution:
      'Cleaned and feature-engineered the transaction data, built RFM features, chose and validated K-Means with four segments, and modelled a win-back campaign.',
    results:
      '4,338 customers sorted into 4 actionable segments; the top 20% drive 68.6% of revenue, and the win-back campaign modelled a 119% estimated ROI.',
    learned:
      'Segmentation only earns its keep when each cluster maps to a decision someone can actually make.',
    accent: 'lime',
    featured: true,
    links: {
      repo: 'https://github.com/spoorthispatil/Customer_Segementation.git',
    },
  },
  {
    id: 'sentiscope',
    index: '05',
    title: 'SentiScope',
    tagline: 'Financial-text sentiment intelligence engine',
    year: '2025',
    role: 'Solo build',
    stack: ['Python', 'Flask', 'Pandas', 'Chart.js'],
    metrics: [
      { value: 500, label: 'texts per batch run' },
      { value: 86531, label: 'words in the LM dictionary' },
    ],
    problem:
      'General-purpose sentiment tools misread financial language — words like "liability" or "tax" are neutral in finance but read as negative elsewhere — so the scores were not trustworthy for analysts.',
    contribution:
      'Built the Flask web app on the Loughran-McDonald financial dictionary, with single-text and batch CSV analysis, keyword extraction and visualisations.',
    results:
      'A deployed sentiment web app that scores financial text, processes whole CSVs in one pass and shows the drivers behind each score.',
    learned:
      'Domain vocabulary matters more than model complexity — the right lexicon beat a generic one for finance text.',
    accent: 'lime',
    featured: true,
    links: {
      report: '/reports/sentiscope-report.pdf',
      repo: 'https://github.com/spoorthispatil/SentiScope.git',
      live: 'https://sentimental-analysis-plum.vercel.app/',
    },
  },
  {
    id: 'chainpulse',
    index: '06',
    title: 'ChainPulse',
    tagline: 'Supply chain operations app',
    year: '2025',
    role: 'Full-stack',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    metrics: [{ value: 3, label: 'role tiers' }],
    problem: 'Supply chain updates lived in spreadsheets with no shared source of truth or access control.',
    contribution: 'Built the MERN app with role-based access and a motion-led interface using Framer Motion.',
    results: 'A working operations dashboard where each role sees exactly the records it should.',
    learned: 'Permission boundaries are a data-model decision before they are a UI decision.',
    accent: 'coral',
    featured: false,
  },
  {
    id: 'placement',
    index: '07',
    title: 'Campus Placement Tracker',
    tagline: 'OOP-driven records system',
    year: '2024',
    role: 'Solo build',
    stack: ['Java', 'OOP'],
    metrics: [{ value: 4, label: 'core entities modelled' }],
    problem: 'Placement drives were tracked by hand, so eligibility and status were constantly out of date.',
    contribution: 'Modelled students, companies, drives and applications as clean object hierarchies in Java.',
    results: 'A tracker that answers eligibility and status questions from a single consistent model.',
    learned: 'Good object boundaries make later features cheap; bad ones make everything expensive.',
    accent: 'lime',
    featured: false,
  },
]
