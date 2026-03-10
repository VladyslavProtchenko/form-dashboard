import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { getForms, createForm } from "@/lib/forms-store"
import { formSchema } from "@/schemas/formSchema"

export async function GET() {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json(getForms())
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (session?.user?.role !== "Admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const parsed = formSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })
  }

  const form = createForm({
    title: parsed.data.title,
    description: parsed.data.description ?? "",
    fieldsCount: parsed.data.fieldsCount,
    status: parsed.data.status,
  })

  return NextResponse.json(form, { status: 201 })
}