import { navLinks, socials } from '@/lib/site-data'
import { Logo } from '@/components/logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Logo className="size-7" />
              <span className="text-base font-semibold tracking-tight">
                NorthPeak Digital
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A premium digital agency helping startups and businesses scale
              through better digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <nav aria-label="Footer">
              <h2 className="text-sm font-semibold">Navigation</h2>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold">Connect</h2>
              <ul className="mt-4 space-y-2.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {year} NorthPeak Digital. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built for{' '}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              Digital Heroes
            </a>{' '}
            Training Task
          </p>
        </div>
      </div>
    </footer>
  )
}
