import { useLanguage } from '../i18n/LanguageContext'
import { Container, Section } from './ui/primitives'
import { Reveal } from './ui/Reveal'

export default function TrainingFormula() {
  const { t } = useLanguage()
  return (
    <Section id="training" className="bg-brand-900 text-white">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-100">
            {t.formula.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t.formula.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            {t.formula.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {t.formula.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl bg-white/5 p-8 text-center ring-1 ring-white/10">
                <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm font-medium text-white/70">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
