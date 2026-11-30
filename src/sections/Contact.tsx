import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Mail, Phone, Send } from 'lucide-react'
import { profile } from '@/data/site'
import { cn, copyToClipboard } from '@/lib/utils'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { MaskedLine, Reveal } from '@/components/ui/Reveal'

type FormState = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = { name: '', email: '', message: '' }

const validate = (values: FormState): Errors => {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Tell me your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'A valid email so I can reply.'
  if (values.message.trim().length < 12) errors.message = 'A sentence or two is enough.'
  return errors
}

/** Contact: form, direct details and social links. */
export function Contact() {
  const [values, setValues] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [copied, setCopied] = useState(false)

  const update = (key: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const copyEmail = async () => {
    const ok = await copyToClipboard(profile.email)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }

    setStatus('sending')
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`)
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
    }, 650)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(198,255,61,0.12), rgba(198,255,61,0) 65%)',
        }}
      />

      <div className="shell relative">
        <div className="max-w-3xl">
          <h2 className="sr-only">Contact</h2>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-lime" aria-hidden="true" />
              <span className="eyebrow">06 — Contact</span>
            </div>
          </Reveal>

          <h2 className="mt-6 font-display text-[clamp(2.8rem,8vw,6rem)] font-medium uppercase leading-[0.9] tracking-tightest">
            <MaskedLine>Let&apos;s build</MaskedLine>
            <MaskedLine delay={0.1} className="outline-text">
              something
            </MaskedLine>
          </h2>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Hiring, collaborating or just curious about the work — my inbox is open and I reply
              quickly.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-line/10 bg-surface/40 p-6 backdrop-blur-md sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[360px] flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-lime/40 bg-lime/10">
                      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
                        <path
                          d="M8 17.5 14 23 24 10"
                          fill="none"
                          style={{ stroke: 'rgb(var(--accent))' }}
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="check-draw"
                        />
                      </svg>
                    </span>
                    <h3 className="mt-6 font-display text-2xl uppercase tracking-tight">
                      Message ready
                    </h3>
                    <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
                      Your mail app should be open with the message written out. If nothing happened,
                      email me directly at {profile.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setValues(EMPTY)
                        setStatus('idle')
                      }}
                      className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-lime link-underline"
                    >
                      Write another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                        New message
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-lime">
                        {status === 'sending' ? 'opening mail…' : 'reply within 24h'}
                      </p>
                    </div>

                    <Field
                      id="name"
                      label="Your name"
                      value={values.name}
                      error={errors.name}
                      onChange={(value) => update('name', value)}
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={values.email}
                      error={errors.email}
                      onChange={(value) => update('email', value)}
                    />
                    <Field
                      id="message"
                      label="What are you building?"
                      textarea
                      value={values.message}
                      error={errors.message}
                      onChange={(value) => update('message', value)}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="max-w-[15rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                        Sends through your mail app. No data stored here.
                      </p>
                      <MagneticButton
                        type="submit"
                        disabled={status === 'sending'}
                        icon={<Send className="h-3.5 w-3.5" strokeWidth={1.9} />}
                      >
                        Send message
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line/10 bg-surface/30 p-6">
                <p className="eyebrow">Direct</p>
                <div className="mt-4 space-y-1">
                  <div className="flex items-center justify-between gap-3 py-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="group inline-flex items-center gap-2.5 text-[13px] text-ink/85 link-underline"
                    >
                      <Mail className="h-3.5 w-3.5 text-lime" strokeWidth={1.8} />
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-line/12 text-muted transition-colors hover:border-lime/50 hover:text-lime focus-ring"
                    >
                      {copied ? (
                        <Check className="h-3 w-3 text-lime" strokeWidth={2.2} />
                      ) : (
                        <Copy className="h-3 w-3" strokeWidth={1.8} />
                      )}
                    </button>
                  </div>

                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2.5 py-2 text-[13px] text-ink/85 link-underline"
                  >
                    <Phone className="h-3.5 w-3.5 text-lime" strokeWidth={1.8} />
                    {profile.phone}
                  </a>
                </div>

                <div className="mt-5 border-t border-line/10 pt-5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-line/10 px-3 py-2.5 transition-colors hover:border-lime/40 hover:bg-lime/5"
                  >
                    <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/75">
                      <Github className="h-3.5 w-3.5" strokeWidth={1.8} /> GitHub
                    </span>
                    <ArrowUpRight
                      className="h-3 w-3 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </a>
                </div>

                <p className="mt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  Based in Hubli, Karnataka · IST (UTC+5:30)
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-4 rounded-2xl border border-coral/25 bg-coral/[0.04] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                  Availability
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/75">{profile.availability}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

type FieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  textarea?: boolean
}

/** Text field with a floating label and animated inline validation. */
function Field({ id, label, value, onChange, error, type = 'text', textarea }: FieldProps) {
  const shared = cn(
    'peer w-full rounded-xl border bg-base/40 px-4 pb-2.5 pt-6 text-[13px] text-ink outline-none transition-colors placeholder:text-transparent',
    error
      ? 'border-coral/60 focus:border-coral'
      : 'border-line/15 focus:border-lime/70',
  )

  return (
    <div>
      <div className="relative">
        {textarea ? (
          <textarea
            id={id}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder=" "
            rows={4}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(shared, 'resize-none')}
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder=" "
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={shared}
          />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-all duration-200 peer-focus:top-2.5 peer-focus:text-[8px] peer-focus:text-lime peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[8px]"
        >
          {label}
        </label>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 pl-1 font-mono text-[9px] uppercase tracking-[0.12em] text-coral"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
