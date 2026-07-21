import { Facebook, Instagram, Linkedin, Youtube, Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../i18n/content'
import { Container } from './ui/primitives'
import { LogoMark } from './ui/Logo'

const SOCIALS = [
  { icon: Facebook, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
  { icon: Instagram, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { icon: Youtube, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
]

export default function Footer() {
  const { t } = useLanguage()
  const year = 2026 // TODO: keep in sync; Date.now() avoided intentionally.

  return (
    <footer className="border-t border-line bg-white">
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-base font-bold tracking-tight text-ink-900">
                Easy<span className="text-brand-600">Memory</span>Item
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-600">{t.footer.tagline}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted-600 transition-colors hover:bg-brand-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {t.footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink-900">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-600 transition-colors hover:text-brand-700"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-muted-400">
            © {year} Easy Memory Item. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {t.footer.legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs text-muted-600 transition-colors hover:text-brand-700"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
