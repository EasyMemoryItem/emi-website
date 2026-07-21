import { STORE_LINKS } from '../../i18n/content'
import { cx } from './primitives'

// Self-contained store badges (no external images) so the build stays offline-safe.
// TODO: swap for the official Apple / Google marketing badges if desired.

function Badge({
  href,
  top,
  bottom,
  icon,
}: {
  href: string
  top: string
  bottom: string
  icon: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cx(
        'inline-flex items-center gap-3 rounded-xl bg-ink-900 px-4 py-2.5 text-white',
        'transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink-800',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2',
      )}
    >
      <span className="shrink-0">{icon}</span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-medium uppercase tracking-wide text-white/70">
          {top}
        </span>
        <span className="text-sm font-semibold">{bottom}</span>
      </span>
    </a>
  )
}

export function StoreBadges({ className }: { className?: string }) {
  return (
    <div className={cx('flex flex-wrap items-center gap-3', className)}>
      <Badge
        href={STORE_LINKS.apple}
        top="Download on the"
        bottom="App Store"
        icon={
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
            <path d="M16.365 1.43c0 1.14-.42 2.05-1.26 2.98-.98 1.08-2.16 1.71-3.44 1.6-.13-1.12.42-2.28 1.2-3.09.86-.9 2.36-1.57 3.5-1.49zM20.5 17.02c-.55 1.27-.82 1.84-1.53 2.96-.99 1.57-2.39 3.52-4.12 3.53-1.54.01-1.93-1-4.02-.99-2.08.01-2.51 1.01-4.05.99-1.73-.02-3.06-1.79-4.05-3.35C-.02 15.9-.26 10.72 1.4 8.32c1.14-1.7 2.94-2.69 4.63-2.69 1.72 0 2.8 1 4.22 1 1.38 0 2.22-1 4.21-1 1.5 0 3.09.82 4.22 2.23-3.71 2.03-3.11 7.32.82 9.16z" />
          </svg>
        }
      />
      <Badge
        href={STORE_LINKS.google}
        top="Get it on"
        bottom="Google Play"
        icon={
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
            <path fill="#EA4335" d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1L13 12.1v-.2L3.7 2.1l-.1.1z" />
            <path fill="#FBBC04" d="M16.1 15.2l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.8 2.1-.1-.1z" />
            <path fill="#34A853" d="M16.2 15.1L13 11.9 3.6 21.8c.4.4 1 .4 1.7.1l10.9-6.8z" />
            <path fill="#4285F4" d="M16.2 8.9L5.3 2.1C4.6 1.7 4 1.8 3.6 2.2L13 11.9l3.2-3z" />
          </svg>
        }
      />
    </div>
  )
}
