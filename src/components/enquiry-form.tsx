"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { EmailLink } from "@/components/email-link"
import { sendEnquiry } from "@/lib/formsubmit"
import { contactPlaces } from "@/lib/places"
import { contact } from "@/lib/site"

type FormStatus =
  | { state: "idle" }
  | { state: "saving" }
  | { state: "success"; message: string }
  | { state: "error"; message: string; field?: string }

export function EnquiryForm({
  defaultPlace,
  pageLabel,
  pagePath,
}: {
  defaultPlace?: string
  pageLabel: string
  pagePath: string
}) {
  const places = contactPlaces()
  const initialPlace = places.some((place) => place.name === defaultPlace)
    ? defaultPlace!
    : (places[0]?.name ?? "")
  const [villageChoice, setVillageChoice] = useState(initialPlace)
  const [status, setStatus] = useState<FormStatus>({ state: "idle" })

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ state: "saving" })

    const data = new FormData(form)
    const choice = String(data.get("village") ?? "")
    const village = choice === "other" ? String(data.get("otherVillage") ?? "") : choice
    const result = await sendEnquiry({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      village,
      collection: String(data.get("collection") ?? ""),
      pageLabel,
      pagePath,
      honey: String(data.get("_honey") ?? ""),
    })

    if (!result.ok) {
      setStatus({ state: "error", message: result.message, field: result.field })
      return
    }

    form.reset()
    setVillageChoice(initialPlace)
    setStatus({ state: "success", message: result.message })
  }

  const showOther = villageChoice === "other"
  const errorId = status.state === "error" ? "enquiry-error" : undefined
  const contactInvalid =
    status.state === "error" && (status.field === "contact" || status.field === "phone" || status.field === "email")

  if (status.state === "success") {
    return (
      <div className="border-l-4 border-foreground bg-secondary px-4 py-4" role="status">
        <h3 className="text-xl">Note sent</h3>
        <p className="mt-2 leading-7">{status.message}</p>
        <p className="mt-3 leading-7">
          Or call{" "}
          <a className="font-semibold underline underline-offset-4" href={contact.phoneHref}>
            {contact.phoneDisplay}
          </a>
          <br />
          or email <EmailLink className="font-semibold" />.
        </p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold underline underline-offset-4"
          onClick={() => setStatus({ state: "idle" })}
        >
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-[minmax(0,1fr)] gap-4 [&_input]:min-w-0 [&_select]:w-full [&_select]:min-w-0 [&_textarea]:min-w-0" noValidate>
      <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="enquiry-honey">Leave this empty</label>
        <input id="enquiry-honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid min-w-0 gap-2">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={status.state === "error" && status.field === "name"}
          aria-describedby={status.state === "error" && status.field === "name" ? errorId : undefined}
          className="h-11 bg-card md:text-base"
        />
      </div>

      <p id="contact-hint" className="text-sm leading-6 text-muted-foreground">
        Phone or email is enough. Both is fine.
      </p>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={status.state === "error" && (status.field === "phone" || status.field === "contact")}
            aria-describedby={contactInvalid ? errorId : "contact-hint"}
            className="h-11 bg-card md:text-base"
          />
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={status.state === "error" && (status.field === "email" || status.field === "contact")}
            aria-describedby={contactInvalid ? errorId : "contact-hint"}
            className="h-11 bg-card md:text-base"
          />
        </div>
      </div>

      <div className="grid min-w-0 gap-2">
        <Label htmlFor="village">Your location</Label>
        <select
          id="village"
          name="village"
          value={villageChoice}
          onChange={(event) => setVillageChoice(event.target.value)}
          aria-invalid={status.state === "error" && status.field === "village"}
          aria-describedby={status.state === "error" && status.field === "village" ? errorId : undefined}
          className="h-11 w-full rounded-lg border border-input bg-card px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {places.map((place) => (
            <option key={place.name} value={place.name}>
              {place.name}, {place.county}
            </option>
          ))}
          <option value="other">My location is not in the list</option>
        </select>
      </div>

      {showOther ? (
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="otherVillage">Your location</Label>
          <Input
            id="otherVillage"
            name="otherVillage"
            required
            className="h-11 bg-card md:text-base"
          />
        </div>
      ) : null}

      <div className="grid min-w-0 gap-2">
        <Label htmlFor="collection">What you have</Label>
        <Textarea
          id="collection"
          name="collection"
          required
          placeholder="50 rock LPs in Grantham. A short note is enough."
          aria-invalid={status.state === "error" && status.field === "collection"}
          aria-describedby={status.state === "error" && status.field === "collection" ? errorId : undefined}
          className="min-h-28 bg-card md:text-base"
        />
      </div>

      <div aria-live="polite">
        {status.state === "error" ? (
          <p
            id="enquiry-error"
            className="border-l-4 border-destructive bg-secondary py-2 pl-3 text-base font-semibold text-foreground"
            role="alert"
          >
            Please check: {status.message}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status.state === "saving"}
        className="h-auto min-h-12 px-4 py-3 text-base whitespace-normal sm:w-fit sm:px-6"
      >
        {status.state === "saving" ? "Sending…" : "Get a quote"}
      </Button>
      <p className="text-sm leading-6 text-muted-foreground">
        Or call{" "}
        <a className="font-semibold text-foreground underline underline-offset-4" href={contact.phoneHref}>
          {contact.phoneDisplay}
        </a>
        <br />
        or email <EmailLink className="font-semibold text-foreground" />.
      </p>
    </form>
  )
}
