import { useLanguage } from '../i18n/LanguageContext'
import { Container } from './ui/primitives'

// Wordmark placeholders for customer airlines. TODO: swap for licensed logos.
const AIRLINES = ['Air Canada', 'easyJet', 'Juneyao Airlines', 'DG Aviation', 'TFC']

export default function TrustBar() {
  const { t } = useLanguage()
  return (
    <section className="border-y border-line bg-white">
      <Container className="py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-400">
          {t.trust.label}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {AIRLINES.map((name) => (
            <span
              key={name}
              className="text-lg font-bold tracking-tight text-muted-400 grayscale transition-colors hover:text-muted-600"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}
