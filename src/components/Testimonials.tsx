import { Quote } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Container, Section, SectionHeading } from './ui/primitives'
import { Reveal } from './ui/Reveal'

export default function Testimonials() {
  const { t } = useLanguage()
  return (
    <Section id="testimonials">
      <Container>
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.company} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card">
                <Quote className="h-8 w-8 text-brand-200" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-800">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                    {item.company.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-ink-900">
                      {item.name}
                    </span>
                    <span className="block text-xs text-muted-600">
                      {item.role} · {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
