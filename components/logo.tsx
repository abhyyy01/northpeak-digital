import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="size-[70%]" fill="none">
        <path
          d="M16 6 L26 26 H20 L16 17 L12 26 H6 Z"
          fill="var(--primary-foreground)"
        />
      </svg>
    </span>
  )
}
