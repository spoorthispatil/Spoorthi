/**
 * Single source of truth for static site copy.
 * Anything in <angle brackets> is a placeholder — see PLACEHOLDERS.md.
 */

export const profile = {
  name: 'Spoorthi S Patil',
  first: 'Spoorthi',
  last: 'S Patil',
  headline: 'Associate Intern | Data Analysis & Full-Stack Development',
  location: 'Hubli, Karnataka, India',
  email: 'spoorthipatil219@gmail.com',
  phone: '+91-7899429803',
  github: 'https://github.com/spoorthispatil',
  githubHandle: 'spoorthispatil',
  // Generated from public/resume.html, served as a static file.
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Spoorthi-S-Patil-Resume.pdf',
  availability: 'Open to fresher roles — IT administration & technical support, ML / data science, data analyst, full-stack developer.',
  summary:
    "BCA student with a 9.3 CGPA and hands-on experience in data analysis, machine learning and full-stack web development. I work in Python, SQL, Excel and Power BI for data cleaning, exploratory analysis and visualisation, and I've shipped ML projects in customer segmentation, sentiment analysis and stock forecasting alongside freelance web development and IT administration.",
  roles: ['Data Analyst', 'ML Engineer', 'Full-Stack Developer'],
} as const

export const heroStats = [
  { value: 9.3, suffix: ' CGPA', label: 'BCA, KLE Technological University', decimals: 1 },
  { value: 2, suffix: '', label: 'ML internships', decimals: 0 },
  { value: 30, prefix: 'Top ', suffix: '', label: "Hack Arena '26", decimals: 0 },
  { value: 7, suffix: '', label: 'Languages spoken', decimals: 0 },
] as const

/** Four quick-stat chips in the About card. */
export const quickStats = [
  { k: '9.3', v: 'CGPA / 10' },
  { k: '4,338', v: 'customers segmented' },
  { k: '3', v: 'ML projects shipped' },
  { k: '7', v: 'languages spoken' },
] as const

export const suggestedQuestions = [
  'Tell me about your projects',
  'What languages do you speak?',
  "What's your working style?",
  'What are you like as a teammate?',
  'Why should we hire you?',
  'What are you looking for?',
  'Tell me about your freelance work',
  'What do you do outside coding?',
] as const

export const education = [
  {
    school: 'KLE Technological University',
    qualification: 'BCA — Bachelor of Computer Applications',
    year: '2027',
    score: '9.3 CGPA / 10',
    place: 'Hubli, Karnataka',
  },
  {
    school: 'Aryabhata Pre-University Science College',
    qualification: '12th — PCMB, Karnataka Pre-University Board',
    year: '2023',
    score: '87.17%',
    place: 'Karnataka',
  },
  {
    school: 'Kendriya Vidyalaya No. 1',
    qualification: '10th — CBSE',
    year: '2021',
    score: '94.2%',
    place: 'Chennai',
  },
] as const

export const achievements = [
  {
    title: "Top 30 — Hack Arena '26",
    detail: 'Consumer & Retail track — team built NextStep, a career guidance platform',
    tag: 'Hackathon',
  },
  { title: 'Winner — Poster Making Competition', detail: 'Design & communication', tag: 'Award' },
  {
    title: 'Data Science with Python',
    detail: 'Certification — Python, Pandas, visualisation',
    tag: 'Certification',
  },
  { title: 'Machine Learning Internship', detail: 'My Job Grow · IIT Bombay Techfest', tag: 'Certificate' },
  { title: 'ML Trainee Certificate', detail: 'Corizo · IIT Bombay Mood Indigo', tag: 'Certificate' },
  {
    title: 'Freelance delivery',
    detail: 'SEO audit, CRM build, marketplace modules',
    tag: 'Client work',
  },
] as const

export const spokenLanguages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'Kannada', level: 'Fluent' },
  { name: 'Telugu', level: 'Fluent' },
  { name: 'Marathi', level: 'Basic' },
  { name: 'Tamil', level: 'Basic' },
  { name: 'German', level: 'Basic' },
] as const

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export type NavId = (typeof navItems)[number]['id']
