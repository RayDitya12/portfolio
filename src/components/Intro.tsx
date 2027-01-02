import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { type SiteCopy } from '../data/content'
import { useLang } from '../hooks/useLang'
import { cn } from '../lib/cn'
import { SectionMark } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1] as const

export function Intro() {
  const { copy } = useLang()
  const { intro, identity } = copy
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const plateY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const plateRotate = useTransform(scrollYProgress, [0, 1], [-6, 4])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[92svh] flex-col justify-between gap-12 pt-24 pb-10 md:pt-28"
    >
      <div className="tag mx-auto flex w-full max-w-[1440px] items-center gap-4 px-5 text-fg-soft md:px-8">
        <span className="flex items-center gap-2 text-fg">
          {identity.status}
        </span>
        <span className="ml-auto hidden md:inline">{identity.roles[1]}</span>
        <div className="hidden sm:flex">
          <SectionMark index="01" label={intro.section} />
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-end gap-x-4 gap-y-8 px-5 md:gap-x-8 md:px-8">
        <h1 className="display mega col-span-12 text-fg lg:col-span-8">
          <Line text={intro.line1} weight="bold" delay={0} />
          <Line text={intro.line2} weight={intro.accent === 'line2' ? 'medium' : 'bold'} accent={intro.accent === 'line2'} delay={0.12} />
          <Line text={intro.line3} weight={intro.accent === 'line3' ? 'medium' : 'bold'} accent={intro.accent === 'line3'} delay={0.24} trailing="." trailingColor="text-orange" />
        </h1>

        <motion.div
          style={reduced ? undefined : { y: plateY, rotate: plateRotate }}
          className="col-span-10 col-start-3 lg:col-span-4 lg:col-start-9 lg:self-center"
        >
          <div className="border border-rule bg-plate shadow-[var(--shadow)]">
            <CoverPhoto photo={intro.cover} />
            <div className="flex items-baseline justify-between gap-4 border-t border-rule px-4 py-3">
              <span className="tag text-orange-ink">{intro.cover.label}</span>
              <span className="num text-meta text-fg-soft">{intro.cover.caption}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:grid-cols-12 md:px-8">
        <p className="text-body leading-relaxed text-fg-soft md:col-span-5">{intro.note}</p>

        <ul className="grid grid-cols-2 gap-6 md:col-span-4 md:col-start-8">
          {intro.metrics.map((metric) => (
            <li key={metric.label} className="border-t border-rule pt-3">
              <span className="num block text-figure leading-none font-medium tracking-tight">
                {metric.value}
              </span>
              <span className="tag mt-2 block text-fg-soft">{metric.label}</span>
            </li>
          ))}
        </ul>

        <div className="tag hidden items-end gap-2 text-fg-soft md:col-span-2 md:flex md:justify-end">
          {intro.scroll}
          {/* Was a 2.2s infinite y-loop: the word already says what the arrow
              did, and nothing was ever waiting to be noticed. */}
          <span className="text-orange">↓</span>
        </div>
      </div>
    </section>
  )
}

function CoverPhoto({ photo }: { photo: SiteCopy['intro']['cover'] }) {
  const imgRef = useRef<HTMLImageElement>(null)
  const reduced = useReducedMotion() ?? false
  const [developed, setDeveloped] = useState(false)

  useEffect(() => {
    if (reduced) return
    const img = imgRef.current
    if (!img) return
    let timer = 0
    const finish = () => {
      timer = window.setTimeout(() => setDeveloped(true), 250)
    }
    if (img.complete) finish()
    else {
      img.addEventListener('load', finish, { once: true })
      img.addEventListener('error', finish, { once: true })
    }
    return () => window.clearTimeout(timer)
  }, [reduced])

  return (
    <div className="relative">
      <img
        ref={imgRef}
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={photo.sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        fetchPriority="high"
        /* Below lg the plate sits under the heading instead of beside it,
           so lazy keeps the first paint focused on the display type. */
        loading="lazy"
        className="aspect-3/4 w-full object-cover"
      />
      {/* The developing veil is deliberately fixed to the paper tone, not a
          theme token: a reload reads the same in either theme. The duration
          lives on both states — if it only rides the visible one, flipping
          developed drops it in the same style change and the fade runs in
          150ms instead of the long developing print. */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-[#e9e7e0] transition-opacity duration-[1500ms] ease-out',
          reduced || developed ? 'opacity-0' : 'opacity-100',
        )}
      />
    </div>
  )
}

function Line({
  text,
  weight,
  delay,
  accent,
  trailing,
  trailingColor,
}: {
  text: string
  weight: 'bold' | 'medium'
  delay: number
  accent?: boolean
  trailing?: string
  trailingColor?: string
}) {
  const words = text.split(' ')
  const reduced = useReducedMotion() ?? false

  return (
    <motion.span
      className={cn('flex flex-wrap gap-x-[0.22em]', weight === 'medium' && 'font-medium text-fg-soft')}
      initial={reduced ? false : 'hidden'}
      animate="show"
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={{
            hidden: { opacity: 0, y: '14%' },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 1, ease: EASE, delay: delay + index * 0.07 },
            },
          }}
          className={cn('inline-block', accent && 'relative')}
        >
          {word}
          {accent && (
            <motion.span
              aria-hidden="true"
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 1.1, ease: EASE, delay: delay + 0.5 } },
              }}
              className="absolute -bottom-[0.06em] left-0 h-[0.06em] w-full origin-left bg-orange"
            />
          )}
        </motion.span>
      ))}
      {trailing && <span className={cn('inline-block', trailingColor)}>{trailing}</span>}
    </motion.span>
  )
}
