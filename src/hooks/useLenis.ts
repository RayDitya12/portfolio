import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

/** Inertial scroll. Skipped entirely when the visitor asks for less motion. */
export function useLenis(): void {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 1, anchors: true })

    // Lenis 1.3 leaves the animation loop to the host: without this raf call the
    // wheel event is captured and smoothed into nothing.
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    })

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reduced])
}
