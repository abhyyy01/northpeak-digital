import Image from 'next/image'
import { Star } from 'lucide-react'
import { testimonials } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 py-16 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-96 w-[42rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="text-sm font-medium tracking-wide text-accent">
              Testimonials
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="testimonials-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl"
            >
              The results speak for the partnership
            </h2>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 100}>
              <figure className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                <div
                  className="flex items-center gap-1 text-accent"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                  “{t.feedback}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={`${t.name}, ${t.company}`}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="size-11 rounded-full object-cover ring-2 ring-border"
                  />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.company}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
