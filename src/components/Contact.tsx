import { ArrowUpRight } from 'lucide-react'
import { contact, identity } from '../data/content'
import { useClock } from '../hooks/useClock'
import { Reveal, SectionMark } from './ui/Bits'

export function Contact() {
  const time = useClock(identity.timezone)
  const [local, domain] = identity.email.split('@')

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-rule pt-24 pb-8 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal>
          <SectionMark index="05" label="Contact" />
          <p className="tag mt-6 text-fg-soft">{contact.headline}</p>

          <a
            href={`mailto:${identity.email}`}
            className="display mega-email mt-4 block break-words text-fg transition-[color,transform] duration-500 ease-[var(--ease-glide)] hover:-translate-y-1 hover:text-orange"
          >
            {local}@<wbr />
            {domain}
          </a>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[13.5px] text-fg-soft">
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
        </div>

        <div className="tag mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-fg-soft">
          <span className="num">{time} · {identity.location}</span>
          <span className="ml-auto">© 2026 {identity.name}</span>
        </div>
      </div>
    </footer>
  )
}

/** Rows without a URL yet stay inert, so no placeholder link can be clicked. */
function Social({ label, handle, href }: { label: string; handle: string; href: string }) {
  const className =
    'group flex items-baseline justify-between border-b border-rule py-4 transition-colors duration-300 hover:border-orange'

  const inner = (
    <>
      <span className="tag text-fg-soft group-hover:text-orange-ink">{label}</span>
      <span className="flex items-center gap-2 text-[13.5px]">
        {handle}
        {href && (
          <ArrowUpRight
            size={14}
            className="row-glyph opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-within:opacity-100"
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
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className={className}
    >
      {inner}
    </a>
  )
}
