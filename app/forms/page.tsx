import { auth } from "@/auth"
import { logoutAction } from "@/app/actions/logoutAction"
import { Button } from "@/components/ui/button"
import FormsTable from "@/app/forms/components/FormsTable"
import type { Form } from "@/lib/forms-store"

export const metadata = {
  title: "Forms | Dashboard",
  description: "Manage all your forms in one place.",
}

async function getForms(): Promise<Form[]> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  const res = await fetch(`${baseUrl}/api/forms`, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to fetch forms")
  return res.json()
}

export default async function FormsPage() {
  const session = await auth()
  const email = session?.user?.email ?? ""
  const role = session?.user?.role ?? "Unknown"
  const forms = await getForms()
  const isAdmin = role === "Admin"

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
        <span className="font-semibold text-lg shrink-0">FormsDash</span>
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <span className="text-sm text-muted-foreground truncate hidden sm:block">{email}</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium shrink-0">{role}</span>
          <form action={logoutAction}>
            <Button variant="outline" size="sm" type="submit">Logout</Button>
          </form>
        </div>
      </header>

      <main className="px-4 sm:px-6 py-6 sm:py-8 max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Forms</h1>
        <FormsTable forms={forms} isAdmin={isAdmin} />
      </main>
    </div>
  )
}
