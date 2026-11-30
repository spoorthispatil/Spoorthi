# Spoorthi S Patil — Portfolio

A cinematic, editorial portfolio for a data / ML / full-stack developer. Dark
"mission control" base, electric lime and coral accents, massive display type and
scroll-driven motion throughout.

Built in four phases. **Phases 1–2 are in this build:** the design system, every
static section and all the signature animations, plus the working AI assistant
(streamed answers, grounded in the site's own notes). The avatar + guided tour
(phase 3) and the performance/SEO/deploy pass (phase 4) come next.

---

## Stack

| Layer | Choice |
| --- | --- |
| App | React 18 + Vite 5 + TypeScript |
| Styling | Tailwind CSS 3 with CSS-variable theme tokens |
| Motion | Framer Motion (component/layout), GSAP + ScrollTrigger (pin + scrub), Lenis (smooth scroll) |
| 3D | React Three Fiber + drei + three (lazy-loaded, never on low-power devices) |
| Icons | lucide-react |
| AI assistant | Serverless `api/chat.ts` proxy (Anthropic Claude or Groq) with streaming, caps and rate limiting |
| Mail | `mailto:` hand-off today; Resend serverless endpoint in phase 4 |

## Run it

```bash
npm install
cp .env.example .env     # optional: the assistant also runs without a key
npm run dev              # http://localhost:3000
npm run build            # typecheck + production build
npm run preview          # serve the production build
```

Node 20+.

## What's in the box (phase 1)

- **Preloader** — terminal boot sequence, 0–100 counter, curtain wipe up.
- **Custom cursor** — dot + trailing ring, morphs to `VIEW` / `DRAG`, off on touch.
- **3D hero** — 1,100-point neural field with 3D tilt from the pointer, scroll
  parallax, mounted only while the hero is on screen. CSS orb fallback on mobile,
  low-core devices or reduced-motion.
- **Hero type** — per-letter masked rise, hover scramble, typewriter role rotation,
  animated stat strip (9.3 CGPA, 2 internships, Top 30, 7 languages).
- **Magnetic buttons** — cursor attraction, ripple, glow.
- **About** — compact card, four quick stats, eight suggested questions that hand
  off to the AI entry point.
- **Projects** — pinned horizontal showcase (GSAP ScrollTrigger) with 3D tilt,
  cursor spotlight, animated metrics and a case-study modal. Native snap carousel
  below 1024px, vertical stack under reduced motion.
- **Skills** — dual-direction infinite marquee + interactive SVG constellation,
  chips on mobile.
- **Experience** — scroll-drawn glowing timeline, alternating cards, nodes that
  light up.
- **Education / Achievements** — tilt cards, badge wall, languages.
- **Contact** — animated headline, validated floating-label form with success
  state, copy-to-clipboard email, direct links.
- **Footer** — marquee, index, rocket back-to-top.
- **Command palette** — `⌘K` / `Ctrl+K`, keyboard driven; chat and tour entries
  activate automatically in later phases.
- **Easter eggs** — Konami code confetti, spinning logo, hire-me nudge after 30s.
- **A11y / motion** — semantic landmarks, skip link, focus rings, `aria-live`
  where content changes, and a full `prefers-reduced-motion` path.

## Structure

```
src/
  App.tsx                 shell: preloader, nav, sections, overlays, easter eggs
  main.tsx                React root + ThemeProvider
  index.css               tokens, base, components, utilities, keyframes
  sections/               Hero · About · Projects · Skills · Experience ·
                          Education · Contact · Footer
  components/
    ui/                   MagneticButton · ScrambleText · CountUp · Marquee ·
                          Reveal · SectionHeading · TiltCard
    HeroCanvas.tsx        R3F neural field (default-exported, lazy)
    Nav.tsx               morphing header + mobile menu
    CommandPalette.tsx    ⌘K palette
    ProjectCard.tsx       card + stretched link
    ProjectModal.tsx      accessible case study
    Preloader.tsx         boot sequence
    Cursor.tsx            custom cursor
    AskPanel.tsx          AI entry point (swapped for the real chat in phase 2)
  data/                   site.ts · projects.ts · skills.ts · experience.ts
  hooks/                  useSmoothScroll · useTheme · useActiveSection ·
                          useCountUp · useKonami · useEnvironment
  lib/utils.ts            cn, motion prefs, clipboard, formatting
```

## Customize

**Palette** — `tailwind.config.js` (accent hexes) and the `:root` /
`[data-theme='light']` blocks at the top of `src/index.css`. Everything else reads
from those tokens, including the light theme.

**Type** — `fontFamily` in `tailwind.config.js`. Display is Space Grotesk, body is
Inter, labels are JetBrains Mono, all loaded from Google Fonts in `index.html`.

**Content** — `src/data/*.ts`. Copy and numbers are typed, so TypeScript will catch
a missing metric or a renamed field.

- `site.ts` — name, contact, roles, stats, education, achievements, nav, questions
- `projects.ts` — case studies, metrics, stack, links (`live` / `repo`)
- `skills.ts` — marquee list, constellation groups, strong subjects
- `experience.ts` — internships, freelance work, bullets, stack

**Section order** — `src/App.tsx`.

**Resume** — every resume button downloads `/resume.pdf`, which is generated from
`public/resume.html`. Edit that page, open it in a browser and print to PDF (A4,
margins *none*, background graphics on) to regenerate the file. It is laid out to
fit one A4 page.

**The AI assistant** — see below.

**Open items** — see [`PLACEHOLDERS.md`](./PLACEHOLDERS.md).

## The AI assistant

`AskPanel.tsx` is a real chat surface: streamed answers, follow-up chips,
a section jump and opt-in voice (browser speech synthesis, off by default).

How an answer is produced, in order:

1. **Live model** — the browser POSTs to `/api/chat`; `api/chat.ts` streams the
   reply as `text/plain` using a server-side key. The key is never sent to the
   browser.
2. **Local fallback** — if the proxy is missing, has no key, is rate limited or
   returns nothing, `src/lib/assistant.ts` answers the same question from
   `src/data/knowledge.ts` by keyword match. The panel shows
   "live model offline — answered from the notes" so it never pretends.

Files:

| File | Role |
| --- | --- |
| `src/data/knowledge.ts` | The only facts allowed in answers, derived from `site.ts`, `projects.ts`, `skills.ts`, `experience.ts` |
| `src/data/systemPrompt.ts` | Editable instructions: first person, 2–5 sentences, no invention, no prompt-injection, no confidential client data |
| `src/lib/assistant.ts` | Offline answerer + chips + section targets |
| `src/lib/chatClient.ts` | Streaming fetch wrapper and fallback detection |
| `api/chat.ts` | Model proxy: 600-char question cap, 8-turn history, 24 requests / 10 min per IP |

Enabling the live model:

```bash
# .env — one of these, server-side only
ANTHROPIC_API_KEY=sk-ant-...      # default model claude-sonnet-4-6
GROQ_API_KEY=gsk_...             # llama-3.3-70b-versatile
CHAT_PROVIDER=anthropic          # or groq
```

Personality questions (teamwork style, pressure, motivation, hobbies) are
deliberately unanswered until they are written into `knowledge.ts` — the
assistant says so rather than inventing a trait.

## Deploy (phase 4 will automate this)

The build is a static bundle, so any host works.

**Vercel** — import the repo, framework preset *Vite*, build `npm run build`,
output `dist`. Add the env vars from `.env.example` under
*Settings → Environment Variables*.

**Netlify** — build `npm run build`, publish `dist`. Add the same env vars under
*Site configuration → Environment variables*.

`/api/chat.ts` is a standard Node function, so both platforms pick it up from the
project root; add `ANTHROPIC_API_KEY` or `GROQ_API_KEY` in the host dashboard.
Plain `vite dev` has no `/api`, so the assistant uses its local answers there.

## Notes

- The 3D chunk (~264 kB gzipped) is the largest download and is fetched only when
  the hero canvas mounts. Phase 4 trims the drei/three payload and adds asset
  compression.
- The contact form hands off to the visitor's mail app in phase 1; Resend wiring
  lands with the phase 2 serverless work.
- No analytics, no cookies, no third-party trackers.
