import { validateEnquiry, type EnquiryField } from "@/lib/enquiry"
import { contact } from "@/lib/site"

/** Ajax endpoint. The address in the path is where FormSubmit delivers the note. */
export const formSubmitUrl = `https://formsubmit.co/ajax/${contact.email}`

export const enquirySentMessage = `Thank you. Your note has been sent to me. I will read it and reply. If you would rather talk now, call ${contact.phoneDisplay} or email ${contact.email}.`

const enquiryFailedMessage = `The note was not sent. Call ${contact.phoneDisplay} or email ${contact.email}.`

export type EnquiryDraft = {
  name: string
  phone: string
  email: string
  village: string
  collection: string
  pageLabel: string
  pagePath: string
  honey?: string
}

export type SendResult =
  | { ok: true; message: string; sent: boolean }
  | { ok: false; message: string; field?: EnquiryField }

export function buildFormSubmitRequest(input: EnquiryDraft) {
  const phone = input.phone.trim()
  const email = input.email.trim()
  const lines = [
    `Page: ${input.pageLabel} (${input.pagePath})`,
    `Location: ${input.village}`,
  ]
  if (phone) lines.push(`Phone: ${phone}`)
  if (email) lines.push(`Email: ${email}`)
  lines.push("", input.collection.trim())

  const body: Record<string, string> = {
    name: input.name.trim(),
    phone,
    location: input.village,
    message: lines.join("\n"),
    _subject: `Vinyl records in ${input.village} — enquiry from ${input.pageLabel}`,
    _honey: "",
    // Without this, FormSubmit answers with a captcha page and the inline confirmation never appears.
    _captcha: "false",
    _template: "table",
    page: input.pagePath,
  }
  if (email) {
    body.email = email
    body._replyto = email
  }
  return { url: formSubmitUrl, body }
}

export async function sendEnquiry(
  input: EnquiryDraft,
  fetchImpl: typeof fetch = fetch
): Promise<SendResult> {
  if ((input.honey ?? "").trim()) {
    return { ok: true, message: enquirySentMessage, sent: false }
  }

  const checked = validateEnquiry(input)
  if (!checked.ok) return checked

  const request = buildFormSubmitRequest({ ...input, village: checked.village })
  try {
    const response = await fetchImpl(request.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(request.body),
    })
    let success = false
    try {
      const data = (await response.json()) as { success?: boolean | string }
      success = data.success === true || data.success === "true"
    } catch {
      success = false
    }
    if (!response.ok || !success) {
      return { ok: false, message: enquiryFailedMessage }
    }
    return { ok: true, message: enquirySentMessage, sent: true }
  } catch {
    return { ok: false, message: enquiryFailedMessage }
  }
}
