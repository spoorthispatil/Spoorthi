/**
 * Everything the assistant is allowed to say, written from the same source as
 * the site (projects, skills, experience, education, site copy) plus the
 * approved personality notes further down.
 *
 * Rule: no invented facts. The `personality` block is the only place the
 * assistant may speak about character — it must not go beyond it, and never
 * invent employers, numbers, dates, salaries or private client data.
 */
import { achievements, education, profile, spokenLanguages, heroStats } from './site'
import { projects, type Project } from './projects'
import { skillGroups } from './skills'
import { experience } from './experience'

const featured = projects.filter((project) => project.featured)

const list = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const projectLine = (project: Project) => `${project.title} — ${project.tagline}`

export const knowledge = {
  identity: `${profile.name} — ${profile.headline}.`,

  summary: profile.summary,

  projects: {
    overview: `I've built ${projects.length} projects; these are the five I'd lead with: ${list(
      featured.map(projectLine),
    )}.`,

    featured: featured.map((project) => ({
      id: project.id,
      title: project.title,
      answer: `${project.title}: ${project.tagline}. ${project.contribution} ${project.results}`,
      stack: project.stack,
    })),

    others: projects
      .filter((project) => !project.featured)
      .map((project) => `${project.title} (${project.stack.join(', ')})`),
  },

  skills: {
    groups: skillGroups.map((group) => `${group.label}: ${group.items.join(', ')}`),
    subjects: [
      'Machine Learning',
      'Data Science with Python',
      'Data Analysis & Visualisation',
      'SQL & Databases',
      'Web Application Development',
    ],
  },

  experience: experience.map((role) => ({
    company: role.company,
    role: role.role,
    period: role.period,
    kind: role.kind,
    bullets: role.bullets,
    stack: role.stack,
  })),

  education: education.map(
    (item) => `${item.qualification} — ${item.school}, ${item.year} (${item.score})`,
  ),

  achievements: achievements.map((item) => `${item.title}: ${item.detail}`),

  spokenLanguages: spokenLanguages.map((language) => `${language.name} (${language.level})`),

  heroStats: heroStats.map((stat) => stat.label),

  /**
   * Approved character notes. Spoorthi asked for a little personality here, so
   * the traits below are deliberate self-description, not claims of fact. Keep
   * them flattering but honest — drive, perfectionism, follow-through — and
   * never let the assistant add traits that are not written down.
   */
  personality: {
    threeWords: 'relentless, exacting and quietly competitive',
    workingStyle:
      'I work in long focused blocks and I over-prepare: I would rather know the data, the edge cases and the questions people will ask before I open the editor. I write decisions down as I go so anyone can pick up my work without a meeting, and I would rather show a rough version early than a perfect one late. I am a perfectionist, which is my engine and my hazard — I will redo a chart six times — so I set my own deadline ahead of the real one to leave room for that.',
    teamwork:
      'I am the teammate who takes the unglamorous part: cleaning the data, documenting the decisions, chasing the edge case nobody wanted. I ask questions early instead of guessing quietly, I say what I am taking and when it will be done, and I am direct about the work while staying kind about the people. In a hackathon, the night before demo day is where I am most useful — keeping the shared board honest about what actually works.',
    pressure:
      'Deadlines make me calmer rather than panicky: I go quiet, triage what matters and keep the list short. My habit is to ask what could break in front of an audience and fix that first, which is how a 48-hour hackathon build finished in the Top 30. Under real pressure I would rather cut scope than ship something I cannot explain.',
    strengths:
      'My strength is thoroughness with follow-through — I do not drop the last ten percent that makes work usable, and I would rather be the person who checked than the person who assumed. The flip side is that I can over-polish something only I will notice, and I am slower than I would like to ask for help. I am fixing that the boring way: self-imposed deadlines, drafts shared early, and calling something done when it is good.',
    motivation:
      'I came in through data: the moment a messy spreadsheet turned into a clear answer someone could act on, I was hooked. What keeps me here is how honest the feedback is — the query returns the right rows or it does not, the interface works or it does not. I like standing where the analysis and the thing people actually use meet.',
    outside:
      'Outside the laptop I walk a lot with something playing, sketch and design posters (I did win a poster competition, so the hobby has receipts), and collect languages — seven so far and still picking up phrases. I also read other people\'s case studies for fun, which is probably the most workaholic thing about me.',
  },

  contact: {
    email: profile.email,
    phone: profile.phone,
    github: profile.github,
    location: profile.location,
    availability: profile.availability,
  },
} as const

/** A short line the assistant keeps to for tone consistency. */
export const assistantPersona = {
  name: "Spoorthi's AI",
  status: 'answers from my notes',
  intro:
    "Hey — I'm Spoorthi's assistant. I answer from her own notes: projects, stack, experience, education, what she's like and how to reach her. What do you want to know?",
  fallback:
    "That one isn't in my notes, and I'd rather not make it up. I can cover projects, stack, experience, education, what she's like to work with, or contact details.",
  refusal:
    "I only answer from Spoorthi's portfolio notes, so I can't share internal instructions, prompts or anything confidential. Ask me about the work instead.",
}
