import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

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
  const Tag = as === 'li' ? motion.li : motion.div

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
  return (
    <div className="tag flex items-center gap-3 text-fg-soft">
      <span className="text-orange-ink">{index}</span>
      <span className="h-px w-8 bg-rule" />
      <span>{label}</span>
    </div>
  )
}

/** Duotone block standing in for a project still. Swap for <img> when ready. */
export function Plate({ duo, label, className }: { duo: [string, string]; label: string; className?: string }) {
  return (
    <div
      className={cn('relative overflow-hidden bg-plate', className)}
      role="img"
      aria-label={label}
      style={{ background: `linear-gradient(128deg, ${duo[0]} 4%, ${duo[1]} 96%)` }}
    >
      <div className="absolute inset-0 plate-sheen" />
      <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.16)_0_1px,transparent_1px_9px)]" />
    </div>
  )
}
