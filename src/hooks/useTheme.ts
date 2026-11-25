import { useCallback, useEffect, useState } from 'react'

export type ThemeMode = 'light' | 'dark'

const CANVAS_COLOR: Record<ThemeMode, string> = { light: '#f5f4f0', dark: '#09090b' }

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(() =>
    localStorage.getItem('theme-mode') === 'light' ? 'light' : 'dark',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', CANVAS_COLOR[mode])
    localStorage.setItem('theme-mode', mode)
  }, [mode])

  const toggle = useCallback(() => {
    setMode((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { mode, toggle }
}

export type Theme = ReturnType<typeof useTheme>
