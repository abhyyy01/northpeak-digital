import { services } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-accent">
            What we do
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl"
          >
            One team for every stage of your digital growth
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
            Strategy, design, engineering and marketing under one roof — so the
            people who plan your product are the ones who ship it.
          </p>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon
          return (
            <Reveal as="li" key={service.title} delay={(i % 3) * 90}>
              <article className="group glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
