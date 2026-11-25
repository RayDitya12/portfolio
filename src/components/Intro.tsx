import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { identity, intro } from '../data/content'
import { cn } from '../lib/cn'

const EASE = [0.16, 1, 0.3, 1] as const

const cover = intro.cover

export function Intro() {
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
          <span className="pulse-dot size-1.5 rounded-full bg-blue" />
          {identity.status}
        </span>
        <span className="ml-auto hidden md:inline">{identity.roles[1]}</span>
        <span className="hidden sm:inline">001 / Intro</span>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-end gap-x-4 gap-y-8 px-5 md:gap-x-8 md:px-8">
        <h1 className="display mega col-span-12 text-fg lg:col-span-8">
          <Line text={intro.line1} weight="bold" delay={0} />
          <Line text={intro.line2} weight="medium" accent delay={0.12} />
          <Line text={intro.line3} weight="bold" delay={0.24} trailing="." trailingColor="text-orange" />
        </h1>

        <motion.div
          style={reduced ? undefined : { y: plateY, rotate: plateRotate }}
          className="col-span-10 col-start-3 hidden lg:col-span-4 lg:col-start-9 lg:block lg:self-center"
        >
          <div className="border border-rule bg-plate shadow-[var(--shadow)]">
            <img
              src={cover.src}
              srcSet={cover.srcSet}
              sizes={cover.sizes}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              fetchPriority="high"
              /* The plate is display:none below lg, and an eager image inside it
                 still gets fetched there. The head preload carries the desktop
                 copy, so lazy only removes the phone download. */
              loading="lazy"
              className="aspect-3/4 w-full object-cover"
            />
            <div className="flex items-baseline justify-between gap-4 border-t border-rule px-4 py-3">
              <span className="tag text-orange-ink">{intro.cover.label}</span>
              <span className="num text-[12px] text-fg-soft">{intro.cover.caption}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:grid-cols-12 md:px-8">
        <p className="text-[15px] leading-relaxed text-fg-soft md:col-span-5">{intro.note}</p>

        <ul className="grid grid-cols-2 gap-6 md:col-span-4 md:col-start-8">
          {intro.metrics.map((metric) => (
            <li key={metric.label} className="border-t border-rule pt-3">
              <span className="num block text-[26px] leading-none font-medium tracking-tight">
                {metric.value}
              </span>
              <span className="tag mt-2 block text-fg-soft">{metric.label}</span>
            </li>
          ))}
        </ul>

        <div className="tag hidden items-end gap-2 text-fg-soft md:col-span-2 md:flex md:justify-end">
          Scroll
          {reduced ? (
            <span className="text-orange">↓</span>
          ) : (
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-orange"
            >
              ↓
            </motion.span>
          )}
        </div>
      </div>
    </section>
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
