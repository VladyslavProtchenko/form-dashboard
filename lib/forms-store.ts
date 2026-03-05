export type FormStatus = "draft" | "active" | "archived"

export type Form = {
  id: string
  title: string
  description: string
  fieldsCount: number
  status: FormStatus
  createdAt: string
  updatedAt: string
}

const now = new Date()
const d = (offsetDays: number) =>
  new Date(now.getTime() - offsetDays * 86400000).toISOString()

let forms: Form[] = [
  {
    id: "1",
    title: "Customer Feedback",
    description: "Collect feedback from customers after purchase.",
    fieldsCount: 8,
    status: "active",
    createdAt: d(30),
    updatedAt: d(2),
  },
  {
    id: "2",
    title: "Employee Survey",
    description: "Annual employee satisfaction survey.",
    fieldsCount: 15,
    status: "active",
    createdAt: d(20),
    updatedAt: d(5),
  },
  {
    id: "3",
    title: "Product Review",
    description: "Product review form for the store.",
    fieldsCount: 5,
    status: "archived",
    createdAt: d(60),
    updatedAt: d(30),
  },
  {
    id: "4",
    title: "Onboarding Checklist",
    description: "",
    fieldsCount: 12,
    status: "draft",
    createdAt: d(10),
    updatedAt: d(1),
  },
  {
    id: "5",
    title: "Bug Report",
    description: "Internal bug reporting form for the dev team.",
    fieldsCount: 7,
    status: "active",
    createdAt: d(15),
    updatedAt: d(3),
  },
]

export function getForms(): Form[] {
  return [...forms].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  )
}

export function getFormById(id: string): Form | undefined {
  return forms.find((f) => f.id === id)
}

export function createForm(data: Omit<Form, "id" | "createdAt" | "updatedAt">): Form {
  const form: Form = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  forms = [...forms, form]
  return form
}

export function updateForm(id: string, data: Omit<Form, "id" | "createdAt" | "updatedAt">): Form | null {
  const existing = forms.find((f) => f.id === id)
  if (!existing) return null
  const updated = { ...existing, ...data, updatedAt: new Date().toISOString() }
  forms = forms.map((f) => (f.id === id ? updated : f))
  return updated
}

export function deleteForm(id: string): boolean {
  const exists = forms.some((f) => f.id === id)
  if (!exists) return false
  forms = forms.filter((f) => f.id !== id)
  return true
}
