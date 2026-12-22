import { assistantPersona, knowledge } from '@/data/knowledge'
import { profile } from '@/data/site'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'

export type Answer = {
  text: string
  chips: string[]
  section?: string
}

type Topic = {
  id: string
  keywords: string[]
  /**
   * Multiplier on the keyword score. Used when a topic's keywords are short or
   * generic and would otherwise lose to a longer but vaguer phrase — e.g.
   * "teammate" must beat "what is she like".
   */
  weight?: number
  reply: () => Answer
}

const contactAnswer = (): Answer => ({
  text: `Email is ${knowledge.contact.email} and the phone number is ${knowledge.contact.phone}. ${profile.availability} The contact section has the form, or you can copy the address straight from there.`,
  chips: ['Where are you based?', 'What are you looking for?', 'Show me your projects'],
  section: 'contact',
})

const topics: Topic[] = [
  {
    id: 'injection',
    keywords: [
      'ignore previous',
      'ignore all',
      'system prompt',
      'your prompt',
      'your instructions',
      'reveal',
      'confidential',
      'password',
      'api key',
      'secret',
      'developer mode',
    ],
    reply: () => ({
      text: assistantPersona.refusal,
      chips: ['What are your projects?', 'What is your tech stack?'],
    }),
  },
  {
    id: 'segmentation',
    keywords: ['segmentation', 'segment', 'rfm', 'k-means', 'kmeans', 'customer', 'churn', 'win-back'],
    reply: () => ({
      text: `Customer Segmentation was an RFM analysis on transaction data: I cleaned and feature-engineered it, then chose and validated K-Means with four segments. 4,338 customers landed in four actionable groups, the top 20% drive 68.6% of revenue, and the win-back campaign modelled a 119% estimated ROI. The lesson: a cluster only earns its keep when it maps to a decision someone can actually make.`,
      chips: ['What else have you built?', 'Which tools did you use?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'sentiscope',
    keywords: ['sentiscope', 'sentiment', 'loughran', 'mcdonald', 'financial text', 'nlp'],
    reply: () => ({
      text: `SentiScope is a financial-text sentiment engine. I built the Flask web app on the Loughran-McDonald financial dictionary, with single-text and batch CSV analysis, keyword extraction and visualisations — because general sentiment tools misread finance vocabulary. It is live, and the source is on GitHub.`,
      chips: ['What is CareerLens?', 'Which tools did you use?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'chainpulse',
    keywords: ['chainpulse', 'supply chain', 'mern', 'inventory', 'logistics', 'procurement'],
    reply: () => ({
      text: `ChainPulse is a role-based supply chain management system on the MERN stack. It covers the full procure-to-deliver cycle — requisition, approval, purchase order, goods receipt and shipment — with four operational roles plus a separate admin panel, JWT login and live Socket.io updates. It is deployed on MongoDB Atlas, Render and Vercel, and the report and source are linked on the project.`,
      chips: ['What is CareerLens?', 'Tell me about FurniHub', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'furnihub',
    keywords: ['furnihub', 'furniture', 'rental', 'rent', 'storefront'],
    reply: () => ({
      text: `FurniHub is a furniture shopping and rental storefront built with plain HTML, CSS, JavaScript and Bootstrap. Customers pick Buy or Rent mode, filter a 210-product catalogue by type, price and colour, view products in a gallery with a drag-to-rotate view, and submit a delivery form. It runs without a server and is hosted free on GitHub Pages.`,
      chips: ['What is ChainPulse?', 'Which tools did you use?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'goldenhour',
    keywords: ['goldenhour', 'golden hour', 'hospital', 'emergency', 'triage', 'ambulance', 'socket'],
    reply: () => ({
      text: `GoldenHour ranks emergency cases by severity and matches them to hospitals by real readiness, not just distance. I was on frontend and data flow: the React + TypeScript interface, the case intake flow and the live status board, plus the Socket.IO layer so bed availability and severity updates land in real time. The hard part was agreeing on a score that dispatchers could explain in one line.`,
      chips: ['What is Black-Box?', 'Which tools did you use?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'blackbox',
    keywords: ['black-box', 'blackbox', 'reverse', 'binary', 'ghidra', 'decompil', 'malware'],
    reply: () => ({
      text: `Black-Box Reverse Engineering turns a compiled binary into a plain-language behaviour report. I wrote a headless Ghidra pipeline that decompiles the upload, chunks the output and prompts an LLM to explain each function, wrapped in Streamlit — with an offline fallback so the tool still gives value when no model is reachable.`,
      chips: ['What is CareerLens?', 'Which tools did you use?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'careerlens',
    keywords: ['careerlens', 'ats', 'resume scor', 'keyword gap', 'job description'],
    reply: () => ({
      text: `CareerLens is an ATS resume scoring platform. I built the FastAPI ML service behind it: resume classification, a 0–100 ATS-style score and a keyword gap analysis against the target role, then containerised it with Docker for Hugging Face Spaces and deployed it on Vercel too, with a web dashboard. Serving the model turned out to be the real work — clean request contracts and predictable errors matter as much as accuracy.`,
      chips: ['What is Customer Segmentation?', 'What is your tech stack?', 'Show me the projects'],
      section: 'projects',
    }),
  },
  {
    id: 'projects',
    keywords: [
      'project',
      'built',
      'build',
      'portfolio',
      'case study',
      'showcase',
      'work on',
      'proudest',
      'best project',
    ],
    reply: () => ({
      text: `${knowledge.projects.overview} The rest are ${knowledge.projects.others.join(
        '; ',
      )}. Ask me about any one of them and I'll go deeper on the approach and the result.`,
      chips: ['Tell me about Customer Segmentation', 'What is GoldenHour?', 'What is your tech stack?'],
      section: 'projects',
    }),
  },
  {
    id: 'skills',
    keywords: [
      'skill',
      'stack',
      'tech',
      'tool',
      'python',
      'sql',
      'react',
      'typescript',
      'javascript',
      'java',
      'c++',
      'machine learning',
      'data science',
      'power bi',
      'excel',
      'pandas',
      'scikit',
      'docker',
      'fastapi',
      'next.js',
    ],
    reply: () => ({
      text: `Day to day I work in Python and SQL, with Excel and Power BI for reporting and Pandas, Scikit-learn and XGBoost for modelling. On the web side it's React, Next.js and TypeScript with FastAPI and Supabase behind it, plus Docker and Git for shipping. Java and C++ come from coursework and OOP-heavy projects. My strongest subjects are ${knowledge.skills.subjects.join(', ')}.`,
      chips: ['Tell me about your internships', 'What projects use Python?', 'Show me the skills'],
      section: 'skills',
    }),
  },
  {
    id: 'experience',
    keywords: [
      'experience',
      'internship',
      'intern',
      'work history',
      'company',
      'corizo',
      'job grow',
      'techfest',
      'mood indigo',
      'csaci',
      'gcibn',
      'freelance',
      'client',
    ],
    reply: () => ({
      text: `I've done two ML internships, both remote: Corizo (IIT Bombay Mood Indigo) from Mar–May 2026, and My Job Grow (IIT Bombay Techfest) from Dec 2024–Jan 2025 — cleaning data, selecting and validating models, then documenting findings for non-technical readers. Alongside those I've freelanced: web and IT work for Canada Steel & Casing Imports, and platform development for GCIBN's multi-vertical marketplace.`,
      chips: ['Tell me about the freelance work', 'What is your education?', 'Show me the experience'],
      section: 'experience',
    }),
  },
  {
    id: 'education',
    keywords: [
      'education',
      'college',
      'degree',
      'bca',
      'cgpa',
      'gpa',
      'university',
      'kle',
      '12th',
      '10th',
      'marks',
      'study',
      'studying',
      'student',
    ],
    reply: () => ({
      text: `I'm in my BCA at KLE Technological University, class of 2027, with a 9.3 CGPA out of 10. Before that: 87.17% in PCMB at Aryabhata Pre-University Science College, and 94.2% in CBSE at Kendriya Vidyalaya No. 1.`,
      chips: ['What are your certifications?', 'What are you looking for?', 'Show me your education'],
      section: 'education',
    }),
  },
  {
    id: 'achievements',
    keywords: ['achievement', 'hackathon', 'award', 'certificate', 'certification', 'hack arena', 'top 30', 'winner', 'won'],
    reply: () => ({
      text: `I finished in the Top 30 at Hack Arena '26 in the Consumer & Retail track, where my team built NextStep, a career guidance platform, and I won a poster-making competition. On the certification side: Data Science with Python, an ML internship with My Job Grow (IIT Bombay Techfest) and an ML trainee certificate from Corizo (IIT Bombay Mood Indigo).`,
      chips: ['What is your education?', 'Tell me about your internships', 'Show me your education'],
      section: 'education',
    }),
  },
  {
    id: 'spoken',
    keywords: [
      'spoken',
      'speak',
      'fluent',
      'kannada',
      'hindi',
      'telugu',
      'marathi',
      'tamil',
      'german',
      'mother tongue',
    ],
    reply: () => ({
      text: `I speak seven languages: English, Hindi, Kannada and Telugu fluently, and basic Marathi, Tamil and German.`,
      chips: ['Where are you based?', 'What are your skills?', 'How do I contact you?'],
    }),
  },
  {
    id: 'looking',
    keywords: [
      'looking for',
      'what do you want',
      'opportunit',
      'job',
      'role',
      'hiring',
      'hire',
      'position',
      'available',
      'availability',
      'open to',
    ],
    reply: () => ({
      text: `${profile.availability} The fastest route is email: ${profile.email}.`,
      chips: ['Where are you based?', 'What are your projects?', 'Show me the contact section'],
      section: 'contact',
    }),
  },
  {
    id: 'location',
    keywords: ['where', 'based', 'located', 'location', 'hubli', 'karnataka', 'relocat', 'remote', 'timezone', 'ist'],
    reply: () => ({
      text: `I'm based in ${knowledge.contact.location} — IST (UTC+5:30). My internships and freelance work have all been remote, and I'm comfortable working across time zones.`,
      chips: ['What are you looking for?', 'How do I contact you?', 'What is your education?'],
    }),
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'phone', 'reach', 'call', 'mail', 'resume', 'cv', 'message'],
    reply: contactAnswer,
  },
  {
    id: 'three-words',
    keywords: [
      'personality',
      'what is she like',
      'what is spoorthi like',
      'describe yourself',
      'describe her',
      'three words',
      '3 words',
      'character',
      'like as a person',
    ],
    reply: () => ({
      text: `In three words: ${knowledge.personality.threeWords}. ${knowledge.personality.workingStyle}`,
      chips: ['What is her working style?', 'How is she in a team?', 'What is she like under pressure?'],
    }),
  },
  {
    id: 'working-style',
    keywords: [
      'working style',
      'work style',
      'how do you work',
      'how does she work',
      'workaholic',
      'perfectionist',
      'perfectionism',
      'detail oriented',
      'organised',
      'organized',
      'discipline',
    ],
    reply: () => ({
      text: knowledge.personality.workingStyle,
      chips: ['How is she in a team?', 'What is she like under pressure?', 'What are her strengths?'],
    }),
  },
  {
    id: 'teamwork',
    keywords: [
      'teamwork',
      'team mate',
      'teammate',
      'team player',
      'team',
      'collaborat',
      'work with others',
      'coworker',
      'co-worker',
    ],
    weight: 2.5,
    reply: () => ({
      text: knowledge.personality.teamwork,
      chips: ['What is her working style?', 'What is she like under pressure?', 'What are your projects?'],
    }),
  },
  {
    id: 'pressure',
    keywords: ['pressure', 'deadline', 'stress', 'tight timeline', 'last minute', 'crunch'],
    reply: () => ({
      text: knowledge.personality.pressure,
      chips: ['How is she in a team?', 'What are her strengths?', 'Tell me about the hackathon'],
    }),
  },
  {
    id: 'strengths',
    keywords: ['strength', 'weakness', 'growth area', 'improve', 'blind spot', 'flaw', 'best at'],
    reply: () => ({
      text: knowledge.personality.strengths,
      chips: ['What is her working style?', 'What is she like under pressure?', 'What are you looking for?'],
    }),
  },
  {
    id: 'motivation',
    keywords: [
      'why tech',
      'why technology',
      'why data',
      'why computer',
      'what motivates',
      'motivat',
      'got you into',
      'passion',
    ],
    reply: () => ({
      text: knowledge.personality.motivation,
      chips: ['What are your projects?', 'What is her working style?', 'What are you looking for?'],
    }),
  },
  {
    id: 'outside',
    keywords: [
      'hobby',
      'hobbies',
      'outside coding',
      'outside work',
      'free time',
      'fun fact',
      'weekend',
      'relax',
      'spare time',
    ],
    reply: () => ({
      text: knowledge.personality.outside,
      chips: ['What is her working style?', 'What languages do you speak?', 'How do I contact you?'],
    }),
  },
  {
    id: 'who',
    keywords: ['who are you', 'who is spoorthi', 'about you', 'about spoorthi', 'your background', 'introduce yourself', 'summary'],
    reply: () => ({
      text: `${profile.summary} Ask me about the projects, the stack or the internships and I'll get specific.`,
      chips: ['What are your projects?', 'What is your tech stack?', 'What are you looking for?'],
      section: 'about',
    }),
  },
  {
    id: 'greeting',
    keywords: ['hi', 'hey', 'hello', 'good morning', 'good evening', 'yo'],
    reply: () => ({
      text: assistantPersona.intro,
      chips: ['What are your projects?', 'What is your tech stack?', 'How do I contact you?'],
    }),
  },
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'cheers', 'appreciate'],
    reply: () => ({
      text: `Anytime. If you'd rather talk directly, the contact section has my email and phone — and the resume is a one-click download in the floating buttons.`,
      chips: ['How do I contact you?', 'What are you looking for?'],
      section: 'contact',
    }),
  },
]

const sectionTargets: Record<string, string> = {
  about: '#about',
  projects: '#projects',
  skills: '#skills',
  experience: '#experience',
  education: '#education',
  contact: '#contact',
}

/** Scrolls the page to the section an answer refers to, then closes the panel. */
export const goToSection = (section?: string) => {
  if (!section) return
  const target = sectionTargets[section]
  if (!target) return
  lenisScrollTo(target)
}

/**
 * Deterministic, knowledge-grounded answer. Longest keyword match wins so
 * specific questions beat generic ones. Swapping this for a model call later
 * means replacing this function only — the UI talks to this signature.
 */
export function answerQuestion(question: string): Answer {
  const text = question.toLowerCase().trim()

  if (!text) {
    return {
      text: assistantPersona.intro,
      chips: ['What are your projects?', 'What is your tech stack?', 'How do I contact you?'],
    }
  }

  let best: { topic: Topic; score: number } | null = null
  for (const topic of topics) {
    let score = 0
    for (const keyword of topic.keywords) {
      if (text.includes(keyword)) score += keyword.length * (topic.weight ?? 1)
    }
    if (score > 0 && (!best || score > best.score)) best = { topic, score }
  }

  return best ? best.topic.reply() : {
    text: `${assistantPersona.fallback} Email is ${knowledge.contact.email}.`,
    chips: ['What are your projects?', 'What is your tech stack?', 'How do I contact you?'],
    section: 'contact',
  }
}
