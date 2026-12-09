"use client"

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react"
import { Placeholder } from "@/lib/components/placeholder"
import { services } from "@/lib/content"
import { clientFacts, showDrafts } from "@/lib/drafts"
import { site } from "@/lib/site"

type Variant = "compact" | "full"

type EstimateFormProps = {
  // "compact" on the homepage; "full" on the Contact page adds property type and photos.
  variant?: Variant
  // Preselects a service, e.g. when arriving from a Services page button.
  defaultService?: string
}

type FieldName = "name" | "phone" | "email" | "address"
type Errors = Partial<Record<FieldName, string>>

const propertyTypes = [
  "Family house",
  "Commercial building",
  "Apartment building",
  "Office or tower",
  "Public building",
  "Sports or arts facility",
  "Other",
]

// "Violation" is left out of the urgent option until CHK confirms they do violation work.
const timelines = ["Planning ahead", "In the next few weeks", "Urgent (leak or emergency)"]

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const value = (key: FieldName) => String(data.get(key) ?? "").trim()

  if (!value("name")) errors.name = "Please enter your name."
  if (value("phone").replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a phone number with area code, like 718 555 0123."
  }
  const email = value("email")
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "That email doesn't look complete. Check it, or leave it blank."
  }
  if (!value("address")) errors.address = "Please enter the property address so we know where the job is."
  return errors
}

const labelClass = "font-display text-sm font-bold uppercase tracking-[0.1em] text-charcoal"
// One field style everywhere: boxed inputs, selects and textarea.
const inputClass =
  "mt-2 w-full rounded-sm border-[1.5px] border-steel-300 bg-white px-3.5 py-3 text-base text-charcoal transition-colors hover:border-steel-500 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/30 aria-[invalid=true]:border-[#B42318]"

type FieldProps = {
  name: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode
}

function Field({ name, label, required, hint, error, className = "", children }: FieldProps) {
  const id = `estimate-${name}`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && (
          <span className="text-orange-deep" aria-hidden="true">
            {" "}
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-[15px] text-steel-600">
          {hint}
        </p>
      )}
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  )
}

// A numbered group of fields, e.g. "1 About you".
// "wide" (Contact page) lays fields out in three columns on large screens.
function Group({ step, title, wide, children }: { step: number; title: string; wide: boolean; children: ReactNode }) {
  return (
    <fieldset className={`grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 ${wide ? "lg:grid-cols-3" : ""}`}>
      <legend className="mb-5 flex w-full items-center gap-3 border-b border-steel-200 pb-3 font-display text-lg font-extrabold uppercase">
        <span className="grid h-8 w-8 shrink-0 place-items-center bg-orange text-sm text-charcoal">{step}</span>
        {title}
      </legend>
      {children}
    </fieldset>
  )
}

// Estimate request form. DRAFT: not connected to email yet. It validates the
// fields and then tells the visitor to call or email instead.
export default function EstimateForm({ variant = "compact", defaultService }: EstimateFormProps) {
  const [errors, setErrors] = useState<Errors>({})
  const [notConnected, setNotConnected] = useState(false)
  const [photoCount, setPhotoCount] = useState(0)
  const full = variant === "full"

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    // Spam trap: people never see the "website" field, bots fill it in. Pretend it worked.
    if (String(data.get("website") ?? "")) {
      setNotConnected(true)
      return
    }
    const found = validate(data)
    setErrors(found)
    setNotConnected(false)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    // TODO: send the request (email service or form backend) once chosen.
    setNotConnected(true)
  }

  const handlePhotos = (event: ChangeEvent<HTMLInputElement>) => setPhotoCount(event.target.files?.length ?? 0)

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="estimate-form-title"
      className="relative border-t-4 border-orange bg-white shadow-[0_1px_0_#C9CDD2]"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 bg-charcoal px-6 py-6 text-white sm:px-10">
        <div>
          <h3 id="estimate-form-title" className="font-display text-2xl font-extrabold uppercase">
            Request an estimate
          </h3>
          <p className="mt-1 text-[15px] text-steel-100">Takes about two minutes. No obligation.</p>
        </div>
        <p className="font-display text-xs font-bold uppercase tracking-label text-steel-300">
          <span className="text-amber">*</span> Required
        </p>
      </div>

      <div className="grid gap-10 px-5 py-7 sm:px-10 sm:py-10">
        {/* Honeypot spam trap: hidden from people and screen readers, see handleSubmit. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="estimate-website">Website</label>
          <input id="estimate-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <Group step={1} title="About you" wide={full}>
          <Field name="name" label="Name" required error={errors.name}>
            {(p) => (
              <input id={p.id} name="name" required type="text" autoComplete="name" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
            )}
          </Field>

          <Field name="phone" label="Phone" required error={errors.phone}>
            {(p) => (
              <input id={p.id} name="phone" required type="tel" autoComplete="tel" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
            )}
          </Field>

          <Field name="email" label="Email" error={errors.email} className={full ? "sm:col-span-2 lg:col-span-1" : "sm:col-span-2"}>
            {(p) => (
              <input id={p.id} name="email" type="email" autoComplete="email" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
            )}
          </Field>
        </Group>

        <Group step={2} title="About the building" wide={full}>
          <Field name="address" label="Property address" required error={errors.address} className={full ? "sm:col-span-2 lg:col-span-1" : "sm:col-span-2"}>
            {(p) => (
              <input id={p.id} name="address" required type="text" autoComplete="street-address" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
            )}
          </Field>

          <Field name="service" label="Service" className={full ? "" : "sm:col-span-2"}>
            {(p) => (
              <select id={p.id} name="service" defaultValue={defaultService ?? ""} className={inputClass}>
                <option value="">Choose a service</option>
                {services.map((service) => (
                  <option key={service.id}>{service.title}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            )}
          </Field>

          {full && (
            <Field name="property-type" label="Property type">
              {(p) => (
                <select id={p.id} name="property-type" defaultValue="" className={inputClass}>
                  <option value="">Choose one</option>
                  {propertyTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              )}
            </Field>
          )}

          <fieldset className={full ? "sm:col-span-2 lg:col-span-3" : "sm:col-span-2"}>
            <legend className={labelClass}>How soon?</legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {timelines.map((timeline, index) => (
                <label
                  key={timeline}
                  className="flex min-h-12 cursor-pointer items-center gap-2.5 border-[1.5px] border-steel-300 px-4 py-2 text-[15px] leading-snug transition-colors hover:border-charcoal has-[:checked]:border-orange has-[:checked]:bg-orange/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange"
                >
                  <input
                    type="radio"
                    name="timeline"
                    value={timeline}
                    defaultChecked={index === 0}
                    className="h-4 w-4 shrink-0 accent-[#A65208]"
                  />
                  {timeline}
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            name="message"
            label="What's going on?"
            hint="For example: cracked bricks on the front, a roof leak over the top floor."
            className={full ? "sm:col-span-2 lg:col-span-2" : "sm:col-span-2"}
          >
            {(p) => <textarea id={p.id} name="message" rows={4} aria-describedby={p.describedBy} className={`${inputClass} resize-y`} />}
          </Field>

          {full && (
            <div className="flex flex-col sm:col-span-2 lg:col-span-1">
              <p className={labelClass} id="estimate-photos-label">
                Photos <span className="font-body text-sm font-normal normal-case tracking-normal text-steel-600">(optional)</span>
              </p>
              <label
                htmlFor="estimate-photos"
                className="mt-2 flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 border-2 border-dashed border-steel-300 bg-paper px-5 py-5 text-center transition-colors hover:border-orange has-[:focus-visible]:border-orange has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-orange-deep">
                  <path d="M4 7h3l2-2.5h6L17 7h3v12H4V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <span className="font-display text-sm font-bold uppercase tracking-[0.06em]">
                  {photoCount > 0 ? `${photoCount} photo${photoCount === 1 ? "" : "s"} added` : "Add photos"}
                </span>
                <span className="text-[15px] text-steel-600">A few phone photos help us quote faster.</span>
                <input
                  id="estimate-photos"
                  name="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotos}
                  aria-labelledby="estimate-photos-label"
                  className="sr-only"
                />
              </label>
            </div>
          )}
        </Group>

        <div className="flex flex-col gap-5 border-t border-steel-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="shrink-0 rounded-sm bg-orange px-8 py-[18px] font-display text-[15px] font-bold uppercase tracking-[0.05em] text-charcoal transition-colors hover:bg-amber"
          >
            Send request →
          </button>
          {/* Callback time from drafts.ts; without it the note makes no time promise. */}
          <p className="text-[15px] leading-relaxed text-steel-600 sm:max-w-[300px] sm:text-right">
            {clientFacts.callbackTime ? (
              `We'll call you within ${clientFacts.callbackTime}. `
            ) : showDrafts ? (
              <>
                We&apos;ll call you within <Placeholder>1 business day</Placeholder>.{" "}
              </>
            ) : (
              "We'll call you back to set up a site visit. "
            )}
            Prefer to talk now? Call{" "}
            <a href={site.phone.href} className="whitespace-nowrap font-semibold text-charcoal underline underline-offset-4">
              {site.phone.display}
            </a>
            .
          </p>
        </div>

        {/* The live region stays in the page (sr-only when empty) so screen readers announce the message. */}
        <p role="status" className={notConnected ? "-mt-4 text-[15px] leading-relaxed text-charcoal" : "sr-only"}>
          {notConnected && (
            <>
              Online requests aren&apos;t live yet. Please call{" "}
              <a href={site.phone.href} className="font-semibold underline">
                {site.phone.display}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold underline">
                {site.email}
              </a>{" "}
              and we&apos;ll set up a site visit.
            </>
          )}
        </p>
      </div>
    </form>
  )
}
