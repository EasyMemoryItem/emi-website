import { Check, Building2 } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { CONTACT_EMAIL } from '../i18n/content'
import { Button, Container, Eyebrow, Section } from './ui/primitives'
import { Reveal } from './ui/Reveal'

export default function Business() {
  const { t } = useLanguage()
  return (
    <Section id="contact" className="bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{t.business.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {t.business.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-600">
              {t.business.text}
            </p>
            <ul className="mt-7 space-y-3">
              {t.business.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink-800">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] font-medium">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={`mailto:${CONTACT_EMAIL}`}>{t.business.cta}</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-10 text-white">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-600/40 blur-2xl"
              />
              <Building2 className="h-10 w-10 text-brand-100" />
              <p className="mt-6 text-2xl font-bold leading-snug">
                {t.business.cta} —{' '}
                <span className="text-brand-100">{CONTACT_EMAIL}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {t.business.text}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
