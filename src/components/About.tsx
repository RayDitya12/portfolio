import { ArrowUpRight } from 'lucide-react'
import { type SiteCopy } from '../data/content'
import { useLang } from '../hooks/useLang'
import { Reveal, SectionMark } from './ui/Bits'

export function About() {
  const { copy } = useLang()
  const { about, experience } = copy
  return (
    <section id="about" className="relative border-t border-rule py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionMark index="03" label={about.section} />

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <h2 className="display subhead">
              {about.headingPre}
              <span className="text-orange">{about.headingAccent}</span>
              <span className="font-medium text-fg-soft">{about.headingRest}</span>
            </h2>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-body mb-5 leading-[1.65] text-fg-soft">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.16}>
              <dl className="mt-8 grid grid-cols-2 gap-x-8 border-t border-rule pt-6">
                {about.facts.map((fact) => (
                  <div key={fact.k} className="flex items-baseline gap-3 border-b border-rule py-2.5">
                    <dt className="tag shrink-0 text-fg-soft">{fact.k}</dt>
                    <dd className="num text-meta text-fg">{fact.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="mt-16">
          <p className="tag mb-4 text-fg-soft">{about.timeline} · {copy.identity.location}</p>
          <ol>
            {experience.map((item, index) => (
              <Reveal as="li" key={item.role} delay={index * 0.05} className="border-t border-rule last:border-b">
                <Row item={item} />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Row({ item }: { item: SiteCopy['experience'][number] }) {
  const className =
    'group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 px-1 py-5 transition-colors duration-500 hover:bg-bg-deep/50'

  const body = (
    <>
      <span className="num text-meta col-span-12 text-fg-soft md:col-span-2">{item.period}</span>
      <h3 className="display text-title col-span-12 flex items-center gap-3 tracking-tight md:col-span-5">
        <span className="inline-block transition-transform duration-500 ease-[var(--ease-glide)] group-hover:translate-x-1.5">
          {item.role}
        </span>
        {item.href && (
          <ArrowUpRight
            size={16}
            className="row-glyph shrink-0 text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        )}
      </h3>
      <p className="text-small col-span-12 mt-1 text-fg-soft md:col-span-5 md:mt-0">{item.note}</p>
    </>
  )

  if (!item.href) return <div className={className}>{body}</div>

  return (
    <a
      href={item.href}
      target={item.href.startsWith('http') || item.href.endsWith('.pdf') ? '_blank' : undefined}
      rel="noreferrer"
      className={className}
    >
      {body}
    </a>
  )
}
