import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { identity, nav } from '../data/content'
import { useLocalTime } from '../hooks/useLocalTime'
import { type Theme } from '../hooks/useTheme'
import { cn } from '../lib/cn'

const EASE = [0.16, 1, 0.3, 1] as const

export function Header({ theme }: { theme: Theme }) {
  const { mode, toggle } = theme
  const time = useLocalTime()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-6 px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="pulse-dot size-1.5 rounded-full bg-orange" />
          <span className="font-display text-[14px] font-bold tracking-tight">{identity.name}</span>
        </a>

        <nav aria-label="Sections" className="tag ml-auto hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-fg-soft transition-colors duration-300 hover:bg-bg-deep hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="tag ml-auto flex items-center gap-4 md:ml-0">
          <span className="hidden num text-fg-soft lg:inline">{time} {identity.location.split(',')[0]}</span>
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`}
            className={cn(
              'flex items-center gap-2 rounded-full border border-rule px-2.5 py-1.5 transition-colors duration-300',
              'hover:border-orange hover:text-orange-ink glow-line',
            )}
          >
            {mode === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
            <span className="uppercase">{mode}</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-9 flex-col items-center justify-center gap-[5px] rounded-full border border-rule transition-colors duration-300 hover:border-orange md:hidden"
          >
            <span
              className={cn(
                'block h-px w-3.5 bg-fg transition-transform duration-300 ease-[var(--ease-glide)]',
                open && 'translate-y-[3px] rotate-45',
              )}
            />
            <span
              className={cn(
                'block h-px w-3.5 bg-fg transition-transform duration-300 ease-[var(--ease-glide)]',
                open && '-translate-y-[3px] -rotate-45',
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Sections"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            data-lenis-prevent
            className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-bg md:hidden"
          >
            <div className="flex flex-col px-5 pt-10 pb-16">
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.06 + index * 0.06 }}
                  className="display flex items-baseline gap-4 border-b border-rule py-5 text-fg"
                >
                  <span className="tag num text-orange-ink">{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </motion.a>
              ))}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.34 }}
                className="tag mt-8 text-fg-soft"
              >
                <span className="num">{time}</span> · {identity.location}
              </motion.p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
