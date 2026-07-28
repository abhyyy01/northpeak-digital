'use client'

import { stats, type Stat } from '@/lib/site-data'
import { useCountUp } from '@/hooks/use-count-up'

export function Stats() {
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 lg:py-20"
    >
      <h2 id="results-heading" className="sr-only">
        Trusted results
      </h2>
      <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4">
        {stats.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  )
}

function StatItem({ stat }: { stat: Stat }) {
  const { value, ref } = useCountUp(stat.value)
  return (
    <div className="flex flex-col items-center gap-2 bg-white/[0.015] px-6 py-8 text-center sm:py-10">
      <span
        ref={ref}
        className="text-4xl font-semibold tracking-tight text-gradient sm:text-5xl"
      >
        {value}
        {stat.suffix}
      </span>
      <span className="text-sm text-muted-foreground">{stat.label}</span>
    </div>
  )
}
