import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Intro } from './components/Intro'
import { Skills } from './components/Skills'
import { Ticker } from './components/Ticker'
import { Work } from './components/Work'
import { LangContext, useLangState } from './hooks/useLang'
import { useLenis } from './hooks/useLenis'
import { useTheme } from './hooks/useTheme'

export default function App() {
  useLenis()
  const theme = useTheme()
  const lang = useLangState()
  const reduced = useReducedMotion() ?? false
  const [menuOpen, setMenuOpen] = useState(false)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const spotX = useSpring(pointerX, { stiffness: 45, damping: 18, mass: 1.2 })
  const spotY = useSpring(pointerY, { stiffness: 45, damping: 18, mass: 1.2 })

  // The glow starts parked at 0,0, so it only enters after the first pointer move.
  const [pointerSeen, setPointerSeen] = useState(false)
  const seen = useRef(false)

  // Reload restores the last position after the first layout instead of
  // letting the browser scroll an empty document and flash the hero.
  useLayoutEffect(() => {
    const saved = sessionStorage.getItem('scroll-y')
    if (saved !== null) {
      sessionStorage.removeItem('scroll-y')
      // The stylesheet sets scroll-behavior: smooth, which window.scrollTo
      // obeys — a plain restore would glide from the top instead of landing.
      window.scrollTo({ top: Number(saved), behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    const save = () => sessionStorage.setItem('scroll-y', String(window.scrollY))
    window.addEventListener('pagehide', save)
    return () => window.removeEventListener('pagehide', save)
  }, [])

  useEffect(() => {
    if (reduced) return
    const onMove = (event: PointerEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      if (!seen.current) {
        seen.current = true
        setPointerSeen(true)
      }
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [pointerX, pointerY, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <LangContext.Provider value={lang}>
      <div className="relative">
        <div className="grain" aria-hidden="true" />

        {!reduced && pointerSeen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ x: spotX, y: spotY }}
            className="spotlight hidden md:block"
            aria-hidden="true"
          />
        )}

        <Header theme={theme} menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} />

        {/* The mobile menu covers the page without sitting above it in the DOM,
            so the rest of the document has to stop taking focus and input. */}
        <div inert={menuOpen}>
          <main className="relative z-10">
            <Intro />
            <Ticker />
            <Work />
            <About />
            <Skills />
          </main>

          <Contact />
        </div>
      </div>
      </LangContext.Provider>
    </MotionConfig>
  )
}
