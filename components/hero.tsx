import { ArrowRight, Zap, BarChart3, Palette } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      {/* Premium CSS-only abstract background (decorative) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-backdrop absolute inset-0" />
        <div className="hero-grid absolute inset-0" />
        <div className="animate-float-slower absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="animate-float-slow absolute top-40 -right-24 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-10">
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-accent" />
              A digital studio for ambitious teams
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Helping Businesses Scale Through{' '}
              <span className="text-gradient">Better Digital Experiences</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              NorthPeak Digital designs, builds and grows the products behind
              modern brands — pairing beautiful websites with the branding and
              strategy that turn visitors into customers.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
              >
                Book a Free Consultation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-border bg-muted/30 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted/60"
              >
                View Our Work
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-block size-1.5 rounded-full bg-accent" />
              Trusted by 150+ teams across 30+ countries
            </p>
          </Reveal>
        </div>

        {/* CSS-only hero illustration */}
        <Reveal delay={200} className="relative">
          <HeroIllustration />
        </Reveal>
      </div>
    </section>
  )
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      {/* Core gradient orb */}
      <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-accent/30 blur-2xl" />

      {/* Main glass panel */}
      <div className="glass absolute inset-6 flex flex-col justify-between rounded-3xl p-6 shadow-2xl shadow-primary/10">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <span className="rounded-full bg-accent/15 px-2 py-1 text-[10px] font-medium text-accent">
            Live
          </span>
        </div>

        <div className="space-y-3">
          <div className="h-2.5 w-3/4 rounded-full bg-white/15" />
          <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[70, 45, 90].map((h, i) => (
              <div
                key={i}
                className="flex h-24 items-end rounded-xl bg-white/5 p-2"
              >
                <div
                  className="w-full rounded-md bg-gradient-to-t from-primary to-accent"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating card: performance */}
      <div className="glass animate-float-slow absolute -top-2 -left-4 flex items-center gap-3 rounded-2xl p-3.5 shadow-xl shadow-black/20">
        <span className="flex size-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Zap className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-semibold">99 / 100</p>
          <p className="text-[10px] text-muted-foreground">Performance</p>
        </div>
      </div>

      {/* Floating card: growth */}
      <div className="glass animate-float-slower absolute -right-4 top-1/3 flex items-center gap-3 rounded-2xl p-3.5 shadow-xl shadow-black/20">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <BarChart3 className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-semibold">+40%</p>
          <p className="text-[10px] text-muted-foreground">Conversions</p>
        </div>
      </div>

      {/* Floating card: design */}
      <div className="glass animate-float-slow absolute -bottom-3 left-8 flex items-center gap-3 rounded-2xl p-3.5 shadow-xl shadow-black/20">
        <span className="flex size-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Palette className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-semibold">Pixel-perfect</p>
          <p className="text-[10px] text-muted-foreground">Design system</p>
        </div>
      </div>
    </div>
  )
}
