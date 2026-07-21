import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { content, type Locale, type Content } from './content'

interface LanguageContextValue {
  locale: Locale
  setLocale: (l: Locale) => void
  toggle: () => void
  t: Content
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'emi-locale'

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'de'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'de' || stored === 'en') return stored
  // Default to German (matches the reference /de site); fall back to browser.
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'de'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale)
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      toggle: () => setLocaleState((l) => (l === 'de' ? 'en' : 'de')),
      t: content[locale],
    }),
    [locale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
