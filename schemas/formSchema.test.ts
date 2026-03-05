import { describe, it, expect } from "vitest"
import { formSchema } from "./formSchema"

describe("formSchema", () => {
  const valid = {
    title: "Customer Feedback",
    description: "A simple feedback form",
    fieldsCount: 5,
    status: "active" as const,
  }

  it("accepts valid data", () => {
    expect(formSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects title shorter than 3 characters", () => {
    const result = formSchema.safeParse({ ...valid, title: "Hi" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.title).toBeDefined()
    }
  })

  it("rejects fieldsCount above 50", () => {
    const result = formSchema.safeParse({ ...valid, fieldsCount: 51 })
    expect(result.success).toBe(false)
  })

  it("rejects negative fieldsCount", () => {
    const result = formSchema.safeParse({ ...valid, fieldsCount: -1 })
    expect(result.success).toBe(false)
  })

  it("rejects non-integer fieldsCount", () => {
    const result = formSchema.safeParse({ ...valid, fieldsCount: 3.5 })
    expect(result.success).toBe(false)
  })

  it("rejects invalid status", () => {
    const result = formSchema.safeParse({ ...valid, status: "unknown" })
    expect(result.success).toBe(false)
  })

  it("accepts all valid statuses", () => {
    for (const status of ["draft", "active", "archived"] as const) {
      expect(formSchema.safeParse({ ...valid, status }).success).toBe(true)
    }
  })

  it("accepts empty description", () => {
    expect(formSchema.safeParse({ ...valid, description: "" }).success).toBe(true)
  })

  it("accepts fieldsCount of 0 and 50 (boundary values)", () => {
    expect(formSchema.safeParse({ ...valid, fieldsCount: 0 }).success).toBe(true)
    expect(formSchema.safeParse({ ...valid, fieldsCount: 50 }).success).toBe(true)
  })
})
