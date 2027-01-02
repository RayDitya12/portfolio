import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { type Project } from '../data/content'
import { useLang } from '../hooks/useLang'
import { asset } from '../lib/asset'
import { Reveal, SectionMark } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1] as const

export function Work() {
  const { copy } = useLang()
  const [active, setActive] = useState(0)
  const project = copy.projects[active]

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionMark index="02" label={copy.work.section} />
            <h2 className="display headline mt-6">
              {copy.work.headingPre}
              <span className="font-medium text-fg-soft">{copy.work.headingSoft}</span>
            </h2>
          </div>
          <p className="tag text-fg-soft">{copy.work.some}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-12 gap-x-4 lg:gap-x-8 md:mt-16">
          <ul className="work-list col-span-12 lg:col-span-8">
            {copy.projects.map((item, index) => (
              <li key={item.title}>
                <Row item={item} onEnter={() => setActive(index)} />
              </li>
            ))}
          </ul>

          {/* The card fills its column down to the viewport bottom. The old
              32.5rem cap existed because rows carried their own blurb and the
              list was tall enough to out-scroll a big sticky card; with the
              blurb moved inside, the list is compact and near its last rows
              the card simply releases a touch early — the copy at its base
              keeps it readable while that happens. */}
          <div className="work-preview col-span-4 col-start-9 hidden self-start lg:sticky lg:top-24 lg:block lg:h-[min(44rem,calc(100dvh-7rem))]">
            <div className="flex h-full flex-col border border-rule bg-plate">
              {/* One hairline marks which row the card is showing. The card used
                  to tint itself with a radial wash in the project's own hue, so
                  hovering ResumeLens put violet on the page and Pelacak Bocor put
                  magenta: six accents doing the work of one. */}
              <span className="h-px shrink-0 bg-orange" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="flex h-1/2 shrink-0 items-center justify-center overflow-hidden">
                    <Still
                      item={project}
                      alt={project.still.alt}
                      sizes="(min-width: 1440px) 437px, calc((100vw - 416px) / 3 + 96px)"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex items-baseline justify-between gap-4 border-t border-rule px-4 py-3">
                    <span className="tag text-orange-ink">{project.index}</span>
                    <span className="num text-meta text-fg-soft">{project.year}</span>
                  </div>

                  <div className="flex flex-1 flex-col justify-center gap-0 px-4 pb-5">
                    <h3 className="display text-figure tracking-tight">{project.title}</h3>
                    <p className="tag mt-2 text-fg-soft">{project.kind}</p>
                    <p className="num text-small mt-3 text-fg-soft">{project.stack.join(' · ')}</p>
                    <p className="text-ui mt-3 leading-relaxed text-fg-soft">{project.blurb}</p>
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
  const base = asset(`/work/${item.still.slug}`)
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
  const { copy } = useLang()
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
            <span className="tag shrink-0 text-fg-soft">{copy.work.privateBadge}</span>
          )}
        </h3>
        <p className="text-small mt-2 max-w-[46ch] leading-relaxed text-fg-soft lg:hidden">
          {item.blurb}
        </p>
      </div>

      <span className="tag col-span-6 text-fg-soft @[512px]:col-span-2">{item.kind}</span>
      <span className="tag col-span-6 hidden flex-wrap gap-x-2 text-fg-soft @[512px]:col-span-2 @[512px]:flex">
        {item.stack.slice(0, 2).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </span>
      <span className="num text-small col-span-6 text-right @[512px]:col-span-1">{item.year}</span>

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
      aria-label={external ? `${item.title} (${copy.work.openNewTab})` : item.title}
      className={className}
      onMouseEnter={onEnter}
      onFocus={onEnter}
    >
      {body}
    </a>
  )
}
