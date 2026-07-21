import { Check, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import { Container, Eyebrow } from './ui/primitives'
import { StoreBadges } from './ui/StoreBadges'
import { PhoneMockup } from './ui/PhoneMockup'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-grid">
      {/* soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-brand-100 blur-3xl"
      />
      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {t.hero.title}
            <br />
            <span className="text-brand-600">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-600">
            {t.hero.subtitle}
          </p>

          <ul className="mt-7 flex flex-col gap-2.5">
            {t.hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-ink-800">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] font-medium">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <StoreBadges />
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-600">
            <span className="flex text-amber">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span>{t.hero.ratingNote}</span>
          </div>
        </motion.div>

        <motion.div
          className="relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 mx-auto my-auto h-72 w-72 rounded-full bg-brand-200/50 blur-3xl"
          />
          <PhoneMockup />
        </motion.div>
      </Container>
    </section>
  )
}
