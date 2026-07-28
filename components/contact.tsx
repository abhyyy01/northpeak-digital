'use client'

import { useId, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Mail, Clock, MapPin, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const contactDetails: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Mail, label: 'Email us', value: 'hello@northpeak.digital' },
  { icon: Clock, label: 'Response time', value: 'Within 1 business day' },
  { icon: MapPin, label: 'Working worldwide', value: 'Remote-first, 30+ countries' },
]

type Fields = 'name' | 'email' | 'company' | 'message'
type FormState = Record<Fields, string>
type Errors = Partial<Record<Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initial: FormState = { name: '', email: '', company: '', message: '' }

function validate(values: FormState): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!values.message.trim()) errors.message = 'Please tell us about your project.'
  else if (values.message.trim().length < 10)
    errors.message = 'Message should be at least 10 characters.'
  return errors
}

export function Contact() {
  const uid = useId()
  const [values, setValues] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Fields, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const update = (field: Fields, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (touched[field]) {
      setErrors(validate({ ...values, [field]: value }))
    }
  }

  const blur = (field: Fields) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, company: true, message: true })
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    // Simulated client-side submission (no backend required)
    window.setTimeout(() => {
      setStatus('success')
      setValues(initial)
      setTouched({})
    }, 900)
  }

  const fields: { name: Fields; label: string; type: string; required: boolean; full?: boolean }[] = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'company', label: 'Company', type: 'text', required: false, full: true },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:px-6 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-md">
          <Reveal>
            <p className="text-sm font-medium tracking-wide text-accent">
              Get in touch
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl"
            >
              Let&apos;s build something worth talking about
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              Share a few details about your project and we&apos;ll reply within
              one business day with clear, honest next steps.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex items-center gap-3.5">
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="text-sm font-medium">{item.value}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="glass rounded-3xl p-6 sm:p-8">
            {status === 'success' ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center gap-3 py-10 text-center"
              >
                <CheckCircle2 className="size-12 text-accent" aria-hidden="true" />
                <h3 className="text-lg font-semibold">Message sent!</h3>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Thanks for reaching out. Our team will be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <Field
                    key={field.name}
                    id={`${uid}-${field.name}`}
                    label={field.label}
                    type={field.type}
                    required={field.required}
                    value={values[field.name]}
                    error={touched[field.name] ? errors[field.name] : undefined}
                    onChange={(v) => update(field.name, v)}
                    onBlur={() => blur(field.name)}
                    className={field.full ? 'sm:col-span-2' : ''}
                  />
                ))}

                <div className="sm:col-span-2">
                  <FieldLabel htmlFor={`${uid}-message`} required>
                    Message
                  </FieldLabel>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    aria-invalid={touched.message && !!errors.message}
                    aria-describedby={
                      touched.message && errors.message
                        ? `${uid}-message-error`
                        : undefined
                    }
                    onChange={(e) => update('message', e.target.value)}
                    onBlur={() => blur('message')}
                    className={inputClasses(touched.message && !!errors.message)}
                    placeholder="Tell us about your goals and timeline…"
                  />
                  <FieldError id={`${uid}-message-error`} message={touched.message ? errors.message : undefined} />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-70 sm:col-span-2"
                >
                  {status === 'submitting' && (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  )}
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function inputClasses(invalid?: boolean) {
  return cn(
    'w-full rounded-xl border bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200 focus:bg-muted/50 focus:ring-4',
    invalid
      ? 'border-destructive focus:border-destructive focus:ring-destructive/15'
      : 'border-border focus:border-primary focus:ring-primary/15',
  )
}

function FieldLabel({
  children,
  htmlFor,
  required,
}: {
  children: React.ReactNode
  htmlFor: string
  required?: boolean
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium">
      {children}
      {required && <span className="ml-0.5 text-accent" aria-hidden="true">*</span>}
    </label>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  )
}

function Field({
  id,
  label,
  type,
  required,
  value,
  error,
  onChange,
  onBlur,
  className,
}: {
  id: string
  label: string
  type: string
  required: boolean
  value: string
  error?: string
  onChange: (v: string) => void
  onBlur: () => void
  className?: string
}) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={inputClasses(!!error)}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}
