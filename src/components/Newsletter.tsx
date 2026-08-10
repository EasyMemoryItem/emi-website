import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { Input } from '@/components/ui/input'
import { Button, Container, Section } from './ui/primitives'

export default function Newsletter() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    // TODO: wire up to the real newsletter provider (e.g. Mailchimp) endpoint.
    if (email.trim()) setDone(true)
  }

  return (
    <Section id="newsletter" className="bg-white">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface-page p-8 text-center sm:p-12">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
            {t.newsletter.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-600">{t.newsletter.text}</p>

          {done ? (
            <p className="mt-7 rounded-full bg-success/10 px-5 py-3 text-sm font-semibold text-success">
              {t.newsletter.success}
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label className="sr-only" htmlFor="nl-email">
                {t.newsletter.placeholder}
              </label>
              <Input
                id="nl-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletter.placeholder}
                className="h-11 flex-1 rounded-full border-line bg-white px-5 text-sm text-ink-900 placeholder:text-muted-400 focus-visible:border-brand-400 focus-visible:ring-brand-100"
              />
              <Button type="submit" className="shrink-0">
                {t.newsletter.button}
              </Button>
            </form>
          )}
          <p className="mt-4 text-xs text-muted-400">{t.newsletter.disclaimer}</p>
        </div>
      </Container>
    </Section>
  )
}
