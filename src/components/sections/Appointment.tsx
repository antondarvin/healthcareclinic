import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Clock, Mail, Phone } from 'lucide-react'
import { clinic, services, timeSlots } from '../../data/site'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

type Status = 'idle' | 'submitting' | 'done'

interface FormValues {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  message: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
  consent: false,
}

function todayISO(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a phone number we can reach you on.'
  }
  if (!values.service) {
    errors.service = 'Please choose a treatment.'
  }
  if (!values.date) {
    errors.date = 'Please choose a preferred date.'
  } else if (values.date < todayISO()) {
    errors.date = 'Please choose today or a future date.'
  }
  if (!values.time) {
    errors.time = 'Please choose a time of day.'
  }
  if (!values.consent) {
    errors.consent = 'Please confirm we may contact you about this request.'
  }

  return errors
}

const inputBase =
  'w-full rounded-xl border bg-porcelain/50 px-4 py-3 text-[0.95rem] text-pine placeholder:text-muted/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine/15'

function inputClass(hasError: boolean): string {
  return cn(inputBase, hasError ? 'border-red-400' : 'border-line focus:border-pine')
}

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}

function Field({ id, label, error, hint, children, className }: FieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-pine">
        {label}
      </label>
      <div className="mt-2" data-describedby={describedBy}>
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function Appointment() {
  const uid = useId()
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(first)?.focus()
      return
    }

    setStatus('submitting')
    window.setTimeout(() => setStatus('done'), 700)
  }

  const reset = () => {
    setValues(emptyValues)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section id="book" className="scroll-mt-24 bg-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid overflow-hidden rounded-[28px] ring-1 ring-pine/10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-pine p-8 text-porcelain sm:p-10 lg:p-12">
            <h2 className="font-display text-[clamp(2rem,3vw,2.7rem)] leading-[1.08] text-balance">
              Book an appointment.
            </h2>
            <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed text-enamel/85">
              Tell us a little about what you need. We will confirm the time by phone or email,
              usually within one working day.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <a
                href={clinic.phoneHref}
                className="flex items-center gap-3 text-enamel/90 transition-colors hover:text-porcelain"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                  <Phone size={16} aria-hidden="true" />
                </span>
                {clinic.phone}
              </a>
              <a
                href={`mailto:${clinic.email}`}
                className="flex items-center gap-3 text-enamel/90 transition-colors hover:text-porcelain"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                  <Mail size={16} aria-hidden="true" />
                </span>
                {clinic.email}
              </a>
            </div>

            <p className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-enamel/70">
              <Clock size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              This is a front-end demonstration form. Nothing is sent and no appointment is
              actually booked.
            </p>
          </div>

          <div className="bg-chalk p-6 sm:p-10 lg:p-12">
            {status === 'done' ? (
              <div className="flex h-full flex-col items-start justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-enamel text-pine">
                  <CheckCircle2 size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-pine">Request received</h3>
                <p className="mt-3 max-w-md text-[0.97rem] leading-relaxed text-muted">
                  Thanks{values.name ? `, ${values.name.split(' ')[0]}` : ''}. In a live site this
                  request would reach the clinic's booking inbox. Here it was only validated in
                  your browser, so no appointment has been made.
                </p>
                <Button className="mt-7" onClick={reset} variant="outline">
                  Make another request
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} aria-describedby={`${uid}-form-note`}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" error={errors.name} className="sm:col-span-2">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={inputClass(Boolean(errors.name))}
                      placeholder="Jamie Rivera"
                    />
                  </Field>

                  <Field id="email" label="Email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputClass(Boolean(errors.email))}
                      placeholder="you@example.com"
                    />
                  </Field>

                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={inputClass(Boolean(errors.phone))}
                      placeholder="(555) 000-0000"
                    />
                  </Field>

                  <Field
                    id="service"
                    label="Treatment"
                    error={errors.service}
                    className="sm:col-span-2"
                  >
                    <select
                      id="service"
                      name="service"
                      value={values.service}
                      onChange={(e) => update('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className={inputClass(Boolean(errors.service))}
                    >
                      <option value="">Choose a treatment</option>
                      {services.map((service) => (
                        <option key={service.title} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </Field>

                  <Field id="date" label="Preferred date" error={errors.date}>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={todayISO()}
                      value={values.date}
                      onChange={(e) => update('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                      className={inputClass(Boolean(errors.date))}
                    />
                  </Field>

                  <Field id="time" label="Time of day" error={errors.time}>
                    <select
                      id="time"
                      name="time"
                      value={values.time}
                      onChange={(e) => update('time', e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? 'time-error' : undefined}
                      className={inputClass(Boolean(errors.time))}
                    >
                      <option value="">Choose a time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    id="message"
                    label="Anything we should know?"
                    hint="Optional. Symptoms, nerves, accessibility needs — all helpful."
                    className="sm:col-span-2"
                  >
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      maxLength={500}
                      value={values.message}
                      onChange={(e) => update('message', e.target.value)}
                      aria-describedby="message-hint"
                      className={cn(inputClass(false), 'resize-y')}
                      placeholder="A short note if you like"
                    />
                  </Field>
                </div>

                <div className="mt-6">
                  <label htmlFor="consent" className="flex items-start gap-3 text-sm text-pine">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => update('consent', e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-pine"
                    />
                    <span>
                      I agree to be contacted about this request. I understand this is a
                      demonstration form and no appointment is booked.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <p id={`${uid}-form-note`} className="sr-only">
                  All fields except the message are required. Submitting only validates the form
                  in the browser.
                </p>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-6 w-full sm:w-auto"
                  disabled={status === 'submitting'}
                  aria-busy={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending request…' : 'Request appointment'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
