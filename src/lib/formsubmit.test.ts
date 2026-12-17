import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { contact } from "./site"
import { buildFormSubmitRequest, formSubmitUrl, sendEnquiry } from "./formsubmit"

const draft = {
  name: "Ada Gee",
  phone: "",
  email: "ada@example.com",
  village: "Grantham",
  collection: "50 rock LPs in Grantham",
  pageLabel: "Grantham",
  pagePath: "/sell-vinyl-records/grantham/",
  honey: "",
}

describe("FormSubmit payload", () => {
  it("targets Steven's ajax endpoint and not a mailto link", () => {
    assert.equal(formSubmitUrl, "https://formsubmit.co/ajax/diotima2003@yahoo.co.uk")
    assert.equal(formSubmitUrl, `https://formsubmit.co/ajax/${contact.email}`)
  })

  it("sends an empty honeypot and a subject that names the town and the page", () => {
    const { url, body } = buildFormSubmitRequest(draft)
    assert.equal(url, formSubmitUrl)
    assert.equal(body._honey, "")
    assert.equal(body._captcha, "false")
    assert.equal(body._subject, "Vinyl records in Grantham — enquiry from Grantham")
    assert.match(body.message, /50 rock LPs in Grantham/)
    assert.match(body.message, /\/sell-vinyl-records\/grantham\//)
    assert.equal(body.email, "ada@example.com")
    assert.equal(JSON.stringify(body).includes("mailto:"), false)
  })

  it("omits email when the seller leaves only a phone number", () => {
    const { body } = buildFormSubmitRequest({
      ...draft,
      email: "",
      phone: "07359 111222",
      village: "Lincoln",
      pageLabel: "Home",
      pagePath: "/",
    })
    assert.equal("email" in body, false)
    assert.match(body.message, /07359 111222/)
    assert.equal(body._subject, "Vinyl records in Lincoln — enquiry from Home")
  })
})

describe("sendEnquiry", () => {
  it("does not call fetch when the honeypot is filled", async () => {
    let called = false
    const result = await sendEnquiry(
      { ...draft, name: "", honey: "buy followers" },
      async () => {
        called = true
        return new Response("{}", { status: 200 })
      }
    )
    assert.equal(called, false)
    assert.equal(result.ok, true)
    if (result.ok) assert.equal(result.sent, false)
  })

  it("posts json for a short note and never opens mailto", async () => {
    let seen: { url: string; init: RequestInit } | undefined
    const result = await sendEnquiry(
      { ...draft, phone: "07359456528", collection: "50 LPs" },
      async (url, init) => {
        seen = { url: String(url), init: init ?? {} }
        return Response.json({ success: "true" })
      }
    )
    assert.equal(result.ok, true)
    if (result.ok) assert.equal(result.sent, true)
    assert.ok(seen)
    assert.equal(seen.url, "https://formsubmit.co/ajax/diotima2003@yahoo.co.uk")
    assert.equal(seen.init.method, "POST")
    const headers = new Headers(seen.init.headers)
    assert.equal(headers.get("content-type"), "application/json")
    assert.equal(headers.get("accept"), "application/json")
    const payload = JSON.parse(String(seen.init.body)) as Record<string, string>
    assert.equal(payload._honey, "")
    assert.equal(payload._subject, "Vinyl records in Grantham — enquiry from Grantham")
    assert.match(payload.message, /50 LPs/)
    assert.equal(JSON.stringify(payload).includes("mailto:"), false)
  })

  it("does not post when the note is too thin to be a real collection", async () => {
    let called = false
    const result = await sendEnquiry({ ...draft, collection: "hi" }, async () => {
      called = true
      return Response.json({ success: "true" })
    })
    assert.equal(called, false)
    assert.equal(result.ok, false)
  })
})
