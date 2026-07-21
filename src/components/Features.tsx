import {
  BookOpenText,
  CalendarClock,
  ListChecks,
  PenLine,
  TrendingUp,
  WifiOff,
  type LucideIcon,
} from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Container, Section, SectionHeading } from './ui/primitives'
import { Reveal } from './ui/Reveal'

const ICONS: Record<string, LucideIcon> = {
  CalendarClock,
  ListChecks,
  BookOpenText,
  PenLine,
  WifiOff,
  TrendingUp,
}

export default function Features() {
  const { t } = useLanguage()
  return (
    <Section id="features">
      <Container>
        <SectionHeading
          eyebrow={t.features.eyebrow}
          title={t.features.title}
          subtitle={t.features.subtitle}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => {
            const Icon = ICONS[f.icon] ?? ListChecks
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink-900">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-600">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
