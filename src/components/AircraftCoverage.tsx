import { ArrowRight, Plus } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Container, Section, SectionHeading } from './ui/primitives'
import { Reveal } from './ui/Reveal'

export default function AircraftCoverage() {
  const { t } = useLanguage()
  return (
    <Section id="aircraft" className="bg-white">
      <Container>
        <SectionHeading
          eyebrow={t.aircraft.eyebrow}
          title={t.aircraft.title}
          subtitle={t.aircraft.subtitle}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.aircraft.items.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.07}>
              <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface-page p-6 transition-all duration-200 hover:border-brand-200 hover:shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden>
                    {a.flag}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                    {a.category}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink-900">{a.name}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-600">
                  {a.note}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  {t.cta.learnMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-muted-600">
          <Plus className="h-4 w-4 text-brand-600" />
          {t.aircraft.footnote}
        </p>
      </Container>
    </Section>
  )
}
