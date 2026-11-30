export type Experience = {
  company: string
  role: string
  period: string
  location: string
  kind: 'Internship' | 'Freelance'
  bullets: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: 'Corizo · IIT Bombay Mood Indigo',
    role: 'Machine Learning Intern & Trainee',
    period: 'Mar 2026 — May 2026',
    location: 'Remote',
    kind: 'Internship',
    bullets: [
      'Trained and evaluated supervised models end to end, from cleaning raw data to reporting results.',
      'Worked through the full ML workflow: feature preparation, model selection, validation and error analysis.',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas'],
  },
  {
    company: 'My Job Grow · IIT Bombay Techfest',
    role: 'Data Science & Machine Learning Intern',
    period: 'Dec 2024 — Jan 2025',
    location: 'Remote',
    kind: 'Internship',
    bullets: [
      'Explored and visualised datasets to surface the patterns worth modelling.',
      'Applied classification and regression techniques, then documented findings for a non-technical audience.',
    ],
    stack: ['Python', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    company: 'Canada Steel & Casing Imports Inc. (CSACI)',
    role: 'Freelance Web Developer & IT Administrator',
    period: 'Freelance',
    location: 'Remote',
    kind: 'Freelance',
    bullets: [
      'Maintained the company website and email setup across WordPress, cPanel and SMTP.',
      'Delivered a full SEO audit with prioritised fixes.',
      'Built an internal CRM with role-based access and follow-up management.',
    ],
    stack: ['WordPress', 'cPanel', 'Next.js', 'Prisma', 'NextAuth', 'Supabase'],
  },
  {
    company: 'GCIBN — Gokulam Coconuts International Business Network',
    role: 'Freelance Platform Developer',
    period: 'Freelance',
    location: 'Remote',
    kind: 'Freelance',
    bullets: [
      'Contributed to a multi-vertical marketplace spanning Real Estate, Wellness, Events and Music.',
      'Built and maintained API modules and front-end flows across verticals.',
    ],
    stack: ['NestJS', 'Prisma', 'React'],
  },
]
