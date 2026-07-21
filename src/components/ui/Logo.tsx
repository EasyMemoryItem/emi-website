import { cx } from './primitives'

/** Recreated EMI mark: white paper-plane / check on a blue rounded tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cx('h-9 w-9', className)}
      role="img"
      aria-label="Easy Memory Item"
    >
      <rect width="64" height="64" rx="16" fill="#0E4EA8" />
      <path
        d="M20 33 L44 25 L34 50 L29 39 L20 34 Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cx('inline-flex items-center gap-2.5', className)}
      aria-label="Easy Memory Item — home"
    >
      <LogoMark />
      <span className="text-base font-bold leading-tight tracking-tight text-ink-900">
        Easy<span className="text-brand-600">Memory</span>Item
      </span>
    </a>
  )
}
