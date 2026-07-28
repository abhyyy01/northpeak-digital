import { features } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function WhyChoose() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative scroll-mt-24 py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-1/2 top-0 h-80 w-[40rem] max-w-full translate-x-1/2 rounded-full bg-accent/8 blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1.35fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="text-sm font-medium tracking-wide text-accent">
                Why NorthPeak
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="why-us-heading"
                className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl"
              >
                A partner that treats your growth like our own
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground text-pretty">
                We&apos;re a compact, senior team that ships thoughtful work and
                sticks around to see it perform. Here&apos;s what that looks like
                in practice.
              </p>
            </Reveal>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <Reveal as="li" key={feature.title} delay={(i % 2) * 90}>
                  <article className="group glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-primary/20 text-accent transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-5.5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
