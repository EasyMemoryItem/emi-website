import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Logo } from './ui/Logo'
import { Button, cx } from './ui/primitives'

function LangToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage()
  return (
    <div
      className={cx(
        'inline-flex items-center rounded-full bg-surface p-0.5 text-xs font-semibold',
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {(['de', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={cx(
            'rounded-full px-2.5 py-1 uppercase transition-colors',
            locale === l ? 'bg-white text-brand-700 shadow-sm' : 'text-muted-600',
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export default function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Prevent body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      id="top"
      className={cx(
        'sticky top-0 z-50 transition-all duration-200',
        scrolled
          ? 'border-b border-line bg-white/85 backdrop-blur-md'
          : 'border-b border-transparent bg-surface-page/60 backdrop-blur-sm',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-ink-800 transition-colors hover:text-brand-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <Button href="#download">{t.cta.download}</Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-900 hover:bg-surface"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <nav
            className="container-page flex flex-col gap-1 border-t border-line bg-white pb-6 pt-2"
            aria-label="Mobile"
          >
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink-800 hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <Button href="#download" className="mt-3 w-full" >
              {t.cta.download}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
