import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { validateEnquiry } from "./enquiry"

const base = {
  name: "Ada Gee",
  phone: "07359 456528",
  email: "ada@example.com",
  village: "Grantham",
  collection: "50 rock LPs in Grantham",
}

describe("validateEnquiry", () => {
  it("accepts a short genuine note with an email and no phone", () => {
    const result = validateEnquiry({ ...base, phone: "" })
    assert.equal(result.ok, true)
    if (result.ok) assert.equal(result.village, "Grantham")
  })

  it("accepts a phone number and no email", () => {
    const result = validateEnquiry({ ...base, email: "  " })
    assert.equal(result.ok, true)
  })

  it("accepts both a phone number and an email", () => {
    const result = validateEnquiry(base)
    assert.equal(result.ok, true)
  })

  it("asks for a phone number or an email when both are missing", () => {
    const result = validateEnquiry({ ...base, phone: "", email: "" })
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.equal(result.field, "contact")
      assert.match(result.message, /phone/i)
      assert.match(result.message, /email/i)
    }
  })

  it("does not block a short collection such as 50 LPs", () => {
    const result = validateEnquiry({ ...base, collection: "50 LPs" })
    assert.equal(result.ok, true)
  })

  it("still rejects an empty note about the records", () => {
    const result = validateEnquiry({ ...base, collection: "  hi " })
    assert.equal(result.ok, false)
    if (!result.ok) assert.equal(result.field, "collection")
  })

  it("rejects a half-written email even when the phone is valid", () => {
    const result = validateEnquiry({ ...base, email: "ada@" })
    assert.equal(result.ok, false)
    if (!result.ok) assert.equal(result.field, "email")
  })

  it("rejects a phone number that is too short to ring", () => {
    const result = validateEnquiry({ ...base, phone: "12345" })
    assert.equal(result.ok, false)
    if (!result.ok) assert.equal(result.field, "phone")
  })
})
