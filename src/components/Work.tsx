import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { projects, type Project } from '../data/content'
import { Reveal, SectionMark } from './ui/Bits'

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

        <div className="mt-12 grid grid-cols-12 gap-x-4 lg:gap-x-8 md:mt-16">
          <ul className="work-list col-span-12 lg:col-span-8">
            {projects.map((item, index) => (
              <li key={item.title}>
                <Row item={item} onEnter={() => setActive(index)} />
              </li>
            ))}
          </ul>

          {/* A sticky card taller than half the viewport cannot survive the end
              of the list: it releases ~its own height before the grid does and
              scrolls its image above the fold while the last rows are hovered.
              32.5rem keeps it whole from the first row to the last. */}
          <div className="work-preview col-span-4 col-start-9 hidden self-start lg:sticky lg:top-24 lg:block lg:h-[min(32.5rem,calc(50dvh+4.5rem))]">
            <div className="flex h-full flex-col border border-rule bg-plate">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(125% 85% at 50% 42%, ${project.accent}30, transparent 68%)`,
                      }}
                    />
                    <Still
                      item={project}
                      alt={project.still.alt}
                      sizes="(min-width: 1440px) 437px, calc((100vw - 416px) / 3 + 96px)"
                      className="relative h-full w-full object-contain"
                    />
                  </div>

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

function Still({
  item,
  alt,
  sizes,
  className,
}: {
  item: Project
  alt: string
  sizes: string
  className: string
}) {
  const base = `/work/${item.still.slug}`
  return (
    <img
      src={`${base}-640.jpg`}
      srcSet={`${base}-640.jpg 640w, ${base}-1280.jpg 1280w`}
      sizes={sizes}
      width={1280}
      height={800}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

function Row({ item, onEnter }: { item: Project; onEnter: () => void }) {
  const className =
    'work-row group @container grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-t border-rule py-5 transition-colors duration-500 last:border-b hover:bg-bg-deep/60 md:py-7'

  const body = (
    <>
      <span className="num tag col-span-2 text-fg-soft transition-colors duration-300 group-hover:text-orange-ink @[512px]:col-span-1">
        {item.index}
      </span>

      <div className="col-span-10 @[512px]:col-span-6">
        <h3 className="work-title flex items-center gap-3">
          <span className="min-w-0 break-words transition-transform duration-500 ease-[var(--ease-glide)] group-hover:translate-x-2">
            {item.title}
          </span>
          {item.href ? (
            <ArrowUpRight
              size={18}
              className="row-glyph shrink-0 text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
            />
          ) : (
            <span className="tag shrink-0 text-fg-soft">private</span>
          )}
        </h3>
        <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-fg-soft">{item.blurb}</p>
      </div>

      <span className="tag col-span-6 text-fg-soft @[512px]:col-span-2">{item.kind}</span>
      <span className="tag col-span-6 hidden flex-wrap gap-x-2 text-fg-soft @[512px]:col-span-2 @[512px]:flex">
        {item.stack.slice(0, 2).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </span>
      <span className="num col-span-6 text-right text-[13px] @[512px]:col-span-1">{item.year}</span>

      <Still
        item={item}
        alt=""
        sizes="(min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
        className="work-still col-span-12 mt-3 aspect-16/10 w-full object-cover lg:hidden"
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

  const external = item.href.startsWith('http')

  return (
    <a
      href={item.href}
      target={external ? '_blank' : undefined}
      rel="noreferrer"
      /* The row is one link around ~200 characters of card copy, so name it by
         the project alone; the arrow glyph that marks a new tab is not read out. */
      aria-label={external ? `${item.title} (opens in a new tab)` : item.title}
      className={className}
      onMouseEnter={onEnter}
      onFocus={onEnter}
    >
      {body}
    </a>
  )
}
