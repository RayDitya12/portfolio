import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

/** Single-shot scroll entrance: opacity + translateY, never layout properties. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li'
}) {
  const reduced = useReducedMotion()
  const Tag = as === 'li' ? motion.li : motion.div

  if (reduced) {
    return as === 'li' ? <li className={className}>{children}</li> : <div className={className}>{children}</div>
  }

  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, ease: EASE, delay }}
      className={className}
    >
      {children}
    </Tag>
  )
}

export function SectionMark({ index, label }: { index: string; label: string }) {
  /* Built from primitives, not .tag: .tag is unlayered at 11px, so a size
     utility on top of it would lose and the mark would stay body-sized. */
  return (
    <div className="num flex items-center gap-3 text-ui uppercase tracking-[0.16em] text-fg-soft">
      <span className="text-orange-ink">{index}</span>
      <span className="h-px w-10 bg-rule" />
      <span>{label}</span>
    </div>
  )
}

