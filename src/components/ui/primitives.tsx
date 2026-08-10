import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button as ShadcnButton, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** @deprecated Prefer `cn` from `@/lib/utils`. Kept for gradual migration. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return cn(...classes)
}

export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('container-page', className)}>{children}</div>
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('py-20 sm:py-24 lg:py-28', className)}>
      {children}
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <Badge
      variant="secondary"
      className="h-auto rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 hover:bg-brand-100"
    >
      {children}
    </Badge>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-muted-600">{subtitle}</p>
      )}
    </div>
  )
}

type ButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  target?: string
  rel?: string
  'aria-label'?: string
}

/** Marketing-site Button wrapper over shadcn Button (pill CTAs). */
export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
  target,
  rel,
  ...rest
}: ButtonProps) {
  const mapped =
    variant === 'primary'
      ? 'default'
      : variant === 'secondary'
        ? 'outline'
        : 'ghost'

  if (href) {
    return (
      <ShadcnButton variant={mapped} className={className} asChild {...rest}>
        <a href={href} target={target} rel={rel} onClick={onClick}>
          {children}
        </a>
      </ShadcnButton>
    )
  }

  return (
    <ShadcnButton
      type={type}
      variant={mapped}
      className={className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </ShadcnButton>
  )
}

export { buttonVariants }
