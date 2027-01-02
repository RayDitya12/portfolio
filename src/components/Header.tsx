import { AnimatePresence, motion } from 'framer-motion'
import { Globe, Moon, Sun } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useClock } from '../hooks/useClock'
import { useLang } from '../hooks/useLang'
import { type Theme } from '../hooks/useTheme'
import { cn } from '../lib/cn'

const EASE = [0.16, 1, 0.3, 1] as const

export function Header({
  theme,
  menuOpen,
  onMenuOpenChange,
}: {
  theme: Theme
  menuOpen: boolean
  onMenuOpenChange: (next: boolean) => void
}) {
  const { mode, toggle: toggleMode } = theme
  const { copy, lang, toggle: toggleLang } = useLang()
  const time = useClock(copy.identity.timezone)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      onMenuOpenChange(false)
      // Dismissing unmounts the panel, so without this the caret is dropped at
      // the top of the document instead of staying where the user left it.
      toggleRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, onMenuOpenChange])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-bg/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-6 px-5 md:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="font-display text-ui font-bold tracking-tight">{copy.identity.name}</span>
          </a>

          <nav aria-label={copy.header.sections} className="tag ml-auto hidden items-center gap-1 md:flex">
            {copy.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-fg-soft transition-colors duration-300 hover:bg-bg-deep hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="tag ml-auto flex items-center gap-4 md:ml-0">
            <span className="hidden num text-fg-soft lg:inline">{time} {copy.identity.location.split(',')[0]}</span>
            <button
              type="button"
              onClick={toggleMode}
              aria-label={mode === 'dark' ? copy.header.themeLight : copy.header.themeDark}
              className={cn(
                'flex items-center gap-2 rounded-lg border border-rule px-2.5 py-1.5 transition-colors duration-300',
                'hover:border-orange hover:text-orange-ink',
              )}
            >
              {mode === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
              <span className="uppercase">{mode}</span>
            </button>
            <button
              type="button"
              onClick={toggleLang}
              aria-label={copy.header.switchLang}
              className={cn(
                'flex items-center gap-2 rounded-lg border border-rule px-2.5 py-1.5 transition-colors duration-300',
                'hover:border-orange hover:text-orange-ink',
              )}
            >
              <Globe size={12} />
              <span className="uppercase">{lang}</span>
            </button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => onMenuOpenChange(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? copy.header.closeMenu : copy.header.openMenu}
              className="flex size-9 flex-col items-center justify-center gap-[5px] rounded-lg border border-rule transition-colors duration-300 hover:border-orange md:hidden"
            >
              <span
                className={cn(
                  'block h-px w-3.5 bg-fg transition-transform duration-300 ease-[var(--ease-glide)]',
                  menuOpen && 'translate-y-[3px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'block h-px w-3.5 bg-fg transition-transform duration-300 ease-[var(--ease-glide)]',
                  menuOpen && '-translate-y-[3px] -rotate-45',
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header> on purpose: the header's backdrop-filter makes it the
         containing block for fixed descendants, which collapses a panel sized
         by top and bottom to zero height. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label={copy.header.sections}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            data-lenis-prevent
            className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-bg md:hidden"
          >
            <div className="flex flex-col px-5 pt-10 pb-16">
              {copy.nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => onMenuOpenChange(false)}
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
                <span className="num">{time}</span> · {copy.identity.location}
              </motion.p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
