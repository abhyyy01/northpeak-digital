import { Check } from 'lucide-react'
import { plans } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-accent">Pricing</p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl"
          >
            Straightforward pricing, scoped to your ambition
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
            Transparent project pricing with no hidden fees. Every engagement
            includes a dedicated point of contact.
          </p>
        </Reveal>
      </div>

      <ul className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal as="li" key={plan.name} delay={i * 100}>
            <article
              className={cn(
                'glass relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300',
                plan.featured
                  ? 'border-primary/50 bg-primary/[0.06] shadow-2xl shadow-primary/20 ring-1 ring-primary/30 lg:-translate-y-3 lg:scale-[1.02]'
                  : 'hover:-translate-y-1.5 hover:border-primary/30',
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/30">
                  Most Popular
                </span>
              )}

              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-2 border-b border-border pb-6">
                <span className="text-4xl font-semibold tracking-tight text-balance">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {plan.cadence}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent"
                      aria-hidden="true"
                    >
                      <Check className="size-3.5" />
                    </span>
                    <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  'mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all',
                  plan.featured
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5'
                    : 'border border-border bg-muted/30 text-foreground hover:bg-muted/60',
                )}
              >
                {plan.cta}
              </a>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
