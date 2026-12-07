"use client"

import { useId, useState, type FormEvent } from "react"

type Status = "idle" | "invalid" | "notConnected"

type NewsletterFormProps = {
  // Visually larger version for the Blog page signup section.
  size?: "default" | "large"
}

// Email signup used in the footer and on the Blog page.
// DRAFT: not connected to an email service yet, so it only validates the
// address and tells the visitor honestly that signup is not live.
export default function NewsletterForm({ size = "default" }: NewsletterFormProps) {
  const [status, setStatus] = useState<Status>("idle")
  const id = useId()
  const inputId = `${id}-email`
  const messageId = `${id}-message`

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get("email")
    const valid = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    // TODO: send to the newsletter provider once one is chosen.
    setStatus(valid ? "notConnected" : "invalid")
  }

  const large = size === "large"

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className={`flex ${large ? "flex-col gap-3 sm:flex-row" : "gap-2"}`}>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          required
          aria-invalid={status === "invalid"}
          aria-describedby={status !== "idle" ? messageId : undefined}
          className={`min-w-0 flex-1 rounded-sm border-[1.5px] border-steel-700 bg-charcoal px-3.5 text-base text-white placeholder:text-steel-300 focus:border-amber focus:outline-none ${
            large ? "min-h-[60px]" : "min-h-12"
          }`}
        />
        <button
          type="submit"
          className={`rounded-sm bg-orange font-display font-bold uppercase tracking-[0.06em] text-charcoal transition-colors hover:bg-amber ${
            large ? "min-h-[60px] px-8 text-sm" : "min-h-12 px-[18px] text-[13px]"
          }`}
        >
          Subscribe
        </button>
      </div>
      <p id={messageId} role="status" className="mt-3 min-h-[1.5em] text-sm text-amber">
        {status === "invalid" && "Please enter a full email address, like name@example.com."}
        {status === "notConnected" && "Newsletter signup isn't live yet. Check back soon."}
      </p>
    </form>
  )
}
