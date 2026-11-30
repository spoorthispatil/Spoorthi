import { ArrowUp, Github, Mail, Rocket } from 'lucide-react'
import { navItems, profile } from '@/data/site'
import { lenisScrollTo } from '@/hooks/useSmoothScroll'
import { Marquee } from '@/components/ui/Marquee'

const MARQUEE_WORDS = ['Open to work', 'Data', 'Machine learning', 'Full-stack', 'Hubli, IN']

/** Footer: oversized marquee, sitemap and the rocket back-to-top. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-line/10">
      <div className="border-b border-line/10 py-6">
        <Marquee duration={38} fade={false}>
          {MARQUEE_WORDS.map((word) => (
            <span key={word} className="flex items-center gap-6 px-6">
              <span className="whitespace-nowrap font-display text-[clamp(2rem,6vw,4.5rem)] font-medium uppercase leading-none tracking-tightest text-ink/15">
                {word}
              </span>
              <span className="h-2 w-2 rounded-full bg-lime/70" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-xl font-medium uppercase tracking-tight">
              Spoorthi S Patil
            </p>
            <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-muted">
              Data analysis, machine learning and the interfaces that make the results usable.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-lime link-underline"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.8} />
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Index</p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => lenisScrollTo(`#${item.id}`)}
                    className="group inline-flex items-center gap-2 text-[12px] text-ink/65 transition-colors hover:text-lime focus-ring"
                  >
                    <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] text-ink/65 transition-colors hover:text-lime"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.8} /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-2 text-[12px] text-ink/65 transition-colors hover:text-lime"
                >
                  <ArrowUp className="h-3.5 w-3.5 rotate-45" strokeWidth={1.8} /> Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-line/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted">
            © {year} Spoorthi S Patil
          </p>

          <button
            type="button"
            onClick={() => lenisScrollTo('#home')}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/72 transition-colors hover:text-lime focus-ring"
            aria-label="Back to top of page"
            data-cursor="link"
          >
            Back to top
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line/15 transition-colors group-hover:border-lime/50">
              <Rocket
                className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-12"
                strokeWidth={1.7}
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
