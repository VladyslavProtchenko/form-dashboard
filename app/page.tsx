import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Forms Dashboard — Manage Your Forms",
  description: "Create, manage, and analyze your forms in one place. Fast, simple, and powerful.",
  openGraph: {
    title: "Forms Dashboard",
    description: "Create, manage, and analyze your forms in one place.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forms Dashboard",
    description: "Create, manage, and analyze your forms in one place.",
  },
}

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <nav className="border-b px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-lg">FormsDash</span>
        <Link href="/login">
          <Button variant="outline" size="sm">Login</Button>
        </Link>
      </nav>

      <section className="relative flex-1 flex items-center justify-center text-center">
        <Image
          src="https://picsum.photos/seed/formsdash/1920/1080"
          alt="Forms Dashboard preview"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 px-6">
          <h1 className="text-5xl font-bold tracking-tight text-white max-w-2xl mb-4">
            Manage your forms, effortlessly.
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
            Create, edit, and track form submissions — all in one clean dashboard.
          </p>
          <Link href="/login">
            <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent border-white text-white hover:bg-white/10 hover:text-white">Get started</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t px-6 py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} FormsDash
      </footer>
    </main>
  )
}
