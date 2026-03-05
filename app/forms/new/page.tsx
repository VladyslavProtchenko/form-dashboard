import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import FormEditor from "@/app/forms/components/FormEditor"

export const metadata = { title: "New Form | Dashboard" }

export default async function NewFormPage() {
  const session = await auth()
  if (session?.user?.role !== "Admin") redirect("/forms")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4">
        <Link href="/forms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← Back to forms
        </Link>
      </header>
      <main className="px-6 py-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">New Form</h1>
        <FormEditor />
      </main>
    </div>
  )
}
