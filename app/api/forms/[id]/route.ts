import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { getFormById, updateForm, deleteForm } from "@/lib/forms-store"
import { formSchema } from "@/schemas/formSchema"

type Params = { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Params) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const form = getFormById(id)
  if (!form) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(form)
}

export async function PUT(request: NextRequest, { params }: Params) {
  const session = await auth()
  if (session?.user?.role !== "Admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { id } = await params
  const body = await request.json()
  const parsed = formSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })
  }

  const updated = updateForm(id, {
    title: parsed.data.title,
    description: parsed.data.description ?? "",
    fieldsCount: parsed.data.fieldsCount,
    status: parsed.data.status,
  })

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await auth()
  if (session?.user?.role !== "Admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { id } = await params
  const deleted = deleteForm(id)
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return new NextResponse(null, { status: 204 })
}