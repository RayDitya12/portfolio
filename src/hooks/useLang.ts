import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { bundles, type Lang, type SiteCopy } from '../data/content'

const STORAGE_KEY = 'lang'

function detect(): Lang {
  return (navigator.language ?? '').toLowerCase().startsWith('id') ? 'id' : 'en'
}

export interface LangState {
  lang: Lang
  copy: SiteCopy
  toggle: () => void
}

export const LangContext = createContext<LangState | null>(null)

export function useLang(): LangState {
  const state = useContext(LangContext)
  if (!state) throw new Error('useLang needs a LangContext.Provider above it')
  return state
}

export function useLangState(): LangState {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'id' || stored === 'en' ? stored : detect()
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = useCallback(() => {
    setLang((current) => (current === 'id' ? 'en' : 'id'))
  }, [])

  return { lang, copy: bundles[lang], toggle }
}
