import { Check } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Button, Container, Section, SectionHeading, cx } from './ui/primitives'
import { Reveal } from './ui/Reveal'

function PlanCard({
  plan,
  highlight,
}: {
  plan: {
    badge: string
    name: string
    price: string
    period: string
    features: string[]
    cta: string
  }
  highlight?: boolean
}) {
  return (
    <div
      className={cx(
        'flex h-full flex-col rounded-3xl p-8',
        highlight
          ? 'bg-brand-900 text-white shadow-lift ring-1 ring-brand-900'
          : 'border border-line bg-white text-ink-900 shadow-card',
      )}
    >
      <span
        className={cx(
          'inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider',
          highlight ? 'bg-white/15 text-white' : 'bg-brand-100 text-brand-700',
        )}
      >
        {plan.badge}
      </span>
      <h3 className={cx('mt-5 text-xl font-bold', highlight && 'text-white')}>
        {plan.name}
      </h3>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
        <span className={cx('text-sm', highlight ? 'text-white/70' : 'text-muted-600')}>
          {plan.period}
        </span>
      </div>
      <ul className="mt-7 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <span
              className={cx(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                highlight ? 'bg-white/15 text-white' : 'bg-success/10 text-success',
              )}
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <span
              className={cx(
                'text-[15px]',
                highlight ? 'text-white/90' : 'text-ink-800',
              )}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>
      <Button
        href="#download"
        variant={highlight ? 'secondary' : 'primary'}
        className="mt-8 w-full"
      >
        {plan.cta}
      </Button>
    </div>
  )
}

export default function Pricing() {
  const { t } = useLanguage()
  return (
    <Section id="pricing">
      <Container>
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
        />
        <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          <Reveal>
            <PlanCard plan={t.pricing.free} highlight />
          </Reveal>
          <Reveal delay={0.08}>
            <PlanCard plan={t.pricing.premium} />
          </Reveal>
        </div>
        <p className="mt-8 text-center text-sm text-muted-600">{t.pricing.note}</p>
      </Container>
    </Section>
  )
}
