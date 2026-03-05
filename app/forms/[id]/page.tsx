import { auth } from "@/auth"
import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import FormEditor from "@/app/forms/components/FormEditor"
import type { Form } from "@/lib/forms-store"

export const metadata = { title: "Edit Form | Dashboard" }

async function getForm(id: string): Promise<Form | null> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const res = await fetch(`${baseUrl}/api/forms/${id}`, { cache: "no-store" })
  if (res.status === 404) return null
  if (!res.ok) throw new Error("Failed to fetch form")
  return res.json()
}

export default async function EditFormPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (session?.user?.role !== "Admin") redirect("/forms")

  const { id } = await params
  const form = await getForm(id)
  if (!form) notFound()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4">
        <Link href="/forms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← Back to forms
        </Link>
      </header>
      <main className="px-6 py-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Edit Form</h1>
        <FormEditor form={form} />
      </main>
    </div>
  )
}
