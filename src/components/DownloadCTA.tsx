import { useLanguage } from '../i18n/LanguageContext'
import { Container, Section } from './ui/primitives'
import { StoreBadges } from './ui/StoreBadges'
import { PhoneMockup } from './ui/PhoneMockup'
import { Reveal } from './ui/Reveal'

export default function DownloadCTA() {
  const { t } = useLanguage()
  return (
    <Section id="download" className="bg-brand-900 text-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t.downloadCta.title}
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">
              {t.downloadCta.text}
            </p>
            <StoreBadges className="mt-8" />
          </Reveal>
          <Reveal delay={0.1} className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
