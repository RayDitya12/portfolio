import { ArrowUpRight, FileText } from 'lucide-react'
import { useLang } from '../hooks/useLang'
import { asset } from '../lib/asset'
import { useClock } from '../hooks/useClock'
import { Reveal, SectionMark } from './ui/Bits'

export function Contact() {
  const { copy } = useLang()
  const { contact, identity } = copy
  const time = useClock(identity.timezone)
  const [local, domain] = identity.email.split('@')

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-rule pt-24 pb-8 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal>
          <SectionMark index="05" label={contact.section} />
          <p className="tag mt-6 text-fg-soft">{contact.headline}</p>

          <a
            href={`mailto:${identity.email}`}
            className="display mega-email mt-4 block break-words text-fg transition-[color,transform] duration-500 ease-[var(--ease-glide)] hover:-translate-y-1 hover:text-orange"
          >
            {local}@<wbr />
            {domain}
          </a>

          <div className="text-small mt-6 flex flex-wrap gap-x-8 gap-y-2 text-fg-soft">
            {contact.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-8 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {contact.socials.map((social, index) => (
            <Reveal key={social.label} delay={index * 0.06}>
              <Social {...social} />
            </Reveal>
          ))}
          <Reveal delay={contact.socials.length * 0.06}>
            <CvRow />
          </Reveal>
        </div>

        <div className="tag mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-fg-soft">
          <span className="num">{time} · {identity.location}</span>
          <span className="ml-auto">© 2027 {identity.name}</span>
        </div>
      </div>
    </footer>
  )
}

/** One CV row: the language choice appears on hover or keyboard focus, and
    stays open on devices without hover. */
function CvRow() {
  return (
    <div className="group relative border-b border-rule py-4 transition-colors duration-300 hover:border-orange">
      <div className="flex items-center justify-between">
        <span className="tag flex items-center gap-2 text-fg-soft">
          <FileText size={13} strokeWidth={1.75} aria-hidden="true" />
          CV
        </span>
        <span className="text-small flex items-center gap-2 text-fg-soft transition-[color,transform] duration-500 ease-[var(--ease-glide)] group-hover:translate-x-1 group-hover:text-orange-ink">
          ID · EN
          <ArrowUpRight
            size={14}
            className="row-glyph text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        </span>
      </div>
      <div className="cv-menu invisible absolute right-0 top-full z-20 -mt-px flex min-w-full translate-y-1.5 flex-col border-y border-rule bg-bg opacity-0 transition-[opacity,visibility,transform] duration-300 ease-[var(--ease-glide)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <a
          href={asset('/cv/rayhan-aditya-cv-id.pdf')}
          target="_blank"
          rel="noreferrer"
          className="text-small flex items-baseline justify-between gap-8 border-b border-rule px-3 py-2.5 text-fg-soft transition-colors duration-300 hover:bg-bg-deep hover:text-orange-ink"
        >
          <span>Bahasa Indonesia</span>
          <span className="num text-meta">PDF</span>
        </a>
        <a
          href={asset('/cv/rayhan-aditya-cv-en.pdf')}
          target="_blank"
          rel="noreferrer"
          className="text-small flex items-baseline justify-between gap-8 px-3 py-2.5 text-fg-soft transition-colors duration-300 hover:bg-bg-deep hover:text-orange-ink"
        >
          <span>English</span>
          <span className="num text-meta">PDF</span>
        </a>
      </div>
    </div>
  )
}

/* Lucide dropped brand glyphs in v1, so the three marks are inlined as
   single-path SVGs from Simple Icons (CC0) at the row's 13px step. */
const brandPaths: Record<string, string> = {
  GitHub:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
  Instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.848 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
}

function BrandMark({ label }: { label: string }) {
  const d = brandPaths[label]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 24 24"
      width={13}
      height={13}
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={d} />
    </svg>
  )
}

/** Rows without a URL yet stay inert, so no placeholder link can be clicked. */
function Social({ label, handle, href }: { label: string; handle: string; href: string }) {
  const className =
    'group flex items-baseline justify-between border-b border-rule py-4 transition-colors duration-300 hover:border-orange'

  const inner = (
    <>
      <span className="tag flex items-center gap-2 text-fg-soft">
        <BrandMark label={label} />
        {label}
      </span>
      <span className="text-small flex items-center gap-2 transition-[color,transform] duration-500 ease-[var(--ease-glide)] group-hover:translate-x-1 group-hover:text-orange-ink">
        {handle}
        {href && (
          <ArrowUpRight
            size={14}
            className="row-glyph text-orange opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        )}
      </span>
    </>
  )

  if (!href) {
    return <div className={className}>{inner}</div>
  }

  return (
    <a
      href={href}
      target={href.startsWith('http') || href.endsWith('.pdf') ? '_blank' : undefined}
      rel="noreferrer"
      className={className}
    >
      {inner}
    </a>
  )
}
