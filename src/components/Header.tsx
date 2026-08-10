import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Logo } from './ui/Logo'
import { Button as CtaButton } from './ui/primitives'
import { cn } from '@/lib/utils'

function LangToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage()
  return (
    <div
      className={cn(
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
          className={cn(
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

  return (
    <header
      id="top"
      className={cn(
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
          <CtaButton href="#download">{t.cta.download}</CtaButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs gap-0 p-0">
              <SheetHeader className="border-b border-line px-5 py-4">
                <SheetTitle className="font-bold tracking-tight">
                  Easy<span className="text-brand-600">Memory</span>Item
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-3 py-3" aria-label="Mobile">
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
                <CtaButton
                  href="#download"
                  className="mt-3 w-full"
                  onClick={() => setOpen(false)}
                >
                  {t.cta.download}
                </CtaButton>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
