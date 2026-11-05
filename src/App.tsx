import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Intro } from './components/Intro'
import { Skills } from './components/Skills'
import { Ticker } from './components/Ticker'
import { Work } from './components/Work'
import { useLenis } from './hooks/useLenis'
import { useTheme } from './hooks/useTheme'

export default function App() {
  useLenis()
  const theme = useTheme()
  const reduced = useReducedMotion() ?? false

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const spotX = useSpring(pointerX, { stiffness: 45, damping: 18, mass: 1.2 })
  const spotY = useSpring(pointerY, { stiffness: 45, damping: 18, mass: 1.2 })

  // The glow starts parked at 0,0, so it only enters after the first pointer move.
  const [pointerSeen, setPointerSeen] = useState(false)
  const seen = useRef(false)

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

      <Header theme={theme} />

      <main className="relative z-10">
        <Intro />
        <Ticker />
        <Work />
        <About />
        <Skills />
      </main>

      <Contact />
    </div>
  )
}
