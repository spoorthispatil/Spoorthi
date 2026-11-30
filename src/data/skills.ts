export type SkillGroup = {
  /** Short label used in the constellation and the marquee */
  label: string
  /** Accent used for constellation nodes */
  accent: 'lime' | 'coral' | 'paper'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    accent: 'lime',
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java', 'C++'],
  },
  {
    label: 'Data & ML',
    accent: 'coral',
    items: ['Excel', 'Power BI', 'Pandas', 'Scikit-learn', 'XGBoost', 'LSTM'],
  },
  {
    label: 'Web & Tools',
    accent: 'paper',
    items: ['React', 'Next.js', 'FastAPI', 'Supabase', 'Git / GitHub', 'Docker'],
  },
]

export const marqueeSkills = [
  'Python',
  'SQL',
  'TypeScript',
  'React',
  'Machine Learning',
  'Power BI',
  'Pandas',
  'Scikit-learn',
  'Next.js',
  'FastAPI',
  'Supabase',
  'Docker',
  'XGBoost',
  'Java',
  'Data Visualisation',
  'Git',
]

export const strongSubjects = [
  'Machine Learning',
  'Data Science with Python',
  'Data Analysis & Visualisation',
  'SQL & Databases',
  'Web Application Development',
]
