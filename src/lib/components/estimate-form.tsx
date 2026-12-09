"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { services } from "@/lib/content"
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
const inputClass =
  "mt-1 w-full border-0 border-b-[1.5px] border-charcoal bg-transparent py-3 text-base text-charcoal focus:border-orange focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#B42318]"

type FieldProps = {
  name: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode
}

function Field({ name, label, required, error, className = "", children }: FieldProps) {
  const id = `estimate-${name}`
  const errorId = `${id}-error`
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
      {children({ id, describedBy: error ? errorId : undefined, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  )
}

// Estimate request form. DRAFT: not connected to email yet. It validates the
// fields and then tells the visitor to call or email instead.
export default function EstimateForm({ variant = "compact", defaultService }: EstimateFormProps) {
  const [errors, setErrors] = useState<Errors>({})
  const [notConnected, setNotConnected] = useState(false)
  const full = variant === "full"

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const found = validate(new FormData(form))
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

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="estimate-form-title"
      className="grid grid-cols-1 gap-x-8 gap-y-7 border-t-4 border-orange bg-white p-6 shadow-[0_1px_0_#C9CDD2] sm:grid-cols-2 sm:p-10"
    >
      <div className="flex flex-wrap justify-between gap-2 border-b border-dashed border-steel-500 pb-4 font-display text-xs font-bold uppercase tracking-label text-steel-600 sm:col-span-2">
        <h3 id="estimate-form-title">Estimate request</h3>
        <span aria-hidden="true">* Required</span>
      </div>

      <Field name="name" label="Name" required error={errors.name}>
        {(p) => (
          <input id={p.id} name="name" type="text" autoComplete="name" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
        )}
      </Field>

      <Field name="phone" label="Phone" required error={errors.phone}>
        {(p) => (
          <input id={p.id} name="phone" type="tel" autoComplete="tel" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
        )}
      </Field>

      <Field name="email" label="Email" error={errors.email}>
        {(p) => (
          <input id={p.id} name="email" type="email" autoComplete="email" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
        )}
      </Field>

      <Field name="service" label="Service">
        {(p) => (
          <select id={p.id} name="service" defaultValue={defaultService ?? services[0].title} className={inputClass}>
            {services.map((service) => (
              <option key={service.id}>{service.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        )}
      </Field>

      <Field name="address" label="Property address" required error={errors.address} className="sm:col-span-2">
        {(p) => (
          <input id={p.id} name="address" type="text" autoComplete="street-address" aria-required="true" aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputClass} />
        )}
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>How soon?</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {timelines.map((timeline, index) => (
            <label
              key={timeline}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 border-[1.5px] border-steel-300 px-4 py-2 text-[15px] transition-colors hover:border-charcoal has-[:checked]:border-orange has-[:checked]:bg-orange/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange"
            >
              <input
                type="radio"
                name="timeline"
                value={timeline}
                defaultChecked={index === 0}
                className="h-4 w-4 accent-[#A65208]"
              />
              {timeline}
            </label>
          ))}
        </div>
      </fieldset>

      {full && (
        <Field name="property-type" label="Property type" className="sm:col-span-2">
          {(p) => (
            <select id={p.id} name="property-type" className={inputClass}>
              {propertyTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          )}
        </Field>
      )}

      <Field name="message" label="What's going on?" className="sm:col-span-2">
        {(p) => <textarea id={p.id} name="message" rows={3} className={`${inputClass} resize-y`} />}
      </Field>

      {full && (
        <Field name="photos" label="Photos (optional)" className="sm:col-span-2">
          {(p) => (
            <input
              id={p.id}
              name="photos"
              type="file"
              accept="image/*"
              multiple
              className="mt-3 block w-full border border-dashed border-steel-500 bg-paper p-4 text-sm file:mr-4 file:border-0 file:bg-charcoal file:px-4 file:py-2 file:font-display file:text-xs file:font-bold file:uppercase file:tracking-[0.08em] file:text-white"
            />
          )}
        </Field>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-sm bg-orange px-8 py-[18px] font-display text-[15px] font-bold uppercase tracking-[0.05em] text-charcoal transition-colors hover:bg-amber"
        >
          Send request →
        </button>
        <p role="status" className="mt-4 text-[15px] leading-relaxed text-charcoal">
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
