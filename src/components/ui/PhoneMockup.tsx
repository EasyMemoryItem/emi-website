import { Check, ListChecks, TrendingUp } from 'lucide-react'
import { cx } from './primitives'

/**
 * Lightweight in-app screenshot mockup rendered purely in markup — no image asset.
 * TODO: replace with real app screenshots from the rebuilt EMI app.
 */
export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cx(
        'relative mx-auto w-[270px] rounded-[2.5rem] border-[10px] border-ink-900 bg-ink-900 shadow-lift',
        className,
      )}
    >
      {/* notch */}
      <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink-900" />
      <div className="overflow-hidden rounded-[1.8rem] bg-surface-page">
        {/* app header */}
        <div className="bg-brand-900 px-5 pb-5 pt-8 text-white">
          <p className="text-xs font-medium text-white/70">Memory Item</p>
          <p className="mt-1 text-lg font-bold">Engine Fire in Flight</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
            <span className="rounded-full bg-white/15 px-2 py-0.5">SEP</span>
            <span className="rounded-full bg-white/15 px-2 py-0.5">Emergency</span>
          </div>
        </div>

        {/* checklist steps */}
        <div className="space-y-2.5 px-4 py-5">
          {[
            'Throttle — IDLE',
            'Fuel Selector — OFF',
            'Mixture — CUT-OFF',
            'Master — OFF',
          ].map((step, i) => (
            <div
              key={step}
              className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 shadow-sm"
            >
              <span
                className={cx(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white',
                  i < 2 ? 'bg-success' : 'bg-line',
                )}
              >
                {i < 2 ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <span className="text-[11px] font-semibold text-muted-600">
                    {i + 1}
                  </span>
                )}
              </span>
              <span className="text-sm font-medium text-ink-800">{step}</span>
            </div>
          ))}
        </div>

        {/* progress footer */}
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-600">
            <ListChecks className="h-4 w-4 text-brand-600" /> 2 / 4
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-success">
            <TrendingUp className="h-4 w-4" /> +12%
          </div>
        </div>
      </div>
    </div>
  )
}
