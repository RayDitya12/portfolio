import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { projects, type Project } from '../data/content'
import { Plate, Reveal, SectionMark } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1] as const

export function Work() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionMark index="02" label="Selected work" />
            <h2 className="display headline mt-6">
              Things I built, <span className="font-medium text-fg-soft">mostly at night</span>
            </h2>
          </div>
          <p className="tag text-fg-soft">Some of my works</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-12 gap-x-8 md:mt-16">
          <ul className="col-span-12 lg:col-span-8">
            {projects.map((item, index) => (
              <li key={item.title}>
                <Row item={item} onEnter={() => setActive(index)} />
              </li>
            ))}
          </ul>

          <div className="col-span-4 col-start-9 hidden self-start lg:sticky lg:top-24 lg:block">
            <div className="border border-rule bg-plate">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <Plate duo={project.duo} label={`${project.title} still`} className="aspect-4/5 w-full" />

                  <div className="flex items-baseline justify-between gap-4 border-t border-rule px-4 py-3">
                    <span className="tag text-orange-ink">{project.index}</span>
                    <span className="num text-[12px] text-fg-soft">{project.year}</span>
                  </div>

                  <div className="px-4 pb-5">
                    <h3 className="display text-[20px] tracking-tight">{project.title}</h3>
                    <p className="tag mt-2 text-fg-soft">{project.kind}</p>
                    <p className="num mt-3 text-[12px] text-fg-soft">{project.stack.join(' · ')}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({ item, onEnter }: { item: Project; onEnter: () => void }) {
  const className =
    'group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-t border-rule py-5 transition-colors duration-500 last:border-b hover:bg-bg-deep/60 md:py-7'

  const body = (
    <>
      <span className="num tag col-span-2 text-fg-soft transition-colors duration-300 group-hover:text-orange-ink md:col-span-1">
        {item.index}
      </span>

      <div className="col-span-10 md:col-span-6">
        <h3 className="display headline flex items-center gap-3">
          <span className="transition-transform duration-500 ease-[var(--ease-glide)] group-hover:translate-x-2">
            {item.title}
          </span>
          {item.href && (
            <ArrowUpRight
              size={18}
              className="shrink-0 text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </h3>
        <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-fg-soft">{item.blurb}</p>
      </div>

      <span className="tag col-span-6 text-fg-soft md:col-span-3">{item.kind}</span>
      <span className="tag col-span-6 hidden text-fg-soft md:col-span-2 md:flex md:gap-2">
        {item.stack.slice(0, 2).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </span>
      <span className="num col-span-4 text-right text-[13px] md:col-span-1">{item.year}</span>

      <Plate
        duo={item.duo}
        label={`${item.title} preview`}
        className="col-span-12 mt-3 aspect-16/9 w-full lg:hidden"
      />
    </>
  )

  if (!item.href) {
    return (
      <div className={className} onMouseEnter={onEnter}>
        {body}
      </div>
    )
  }

  return (
    <a
      href={item.href}
      target={item.href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className={className}
      onMouseEnter={onEnter}
      onFocus={onEnter}
    >
      {body}
    </a>
  )
}
