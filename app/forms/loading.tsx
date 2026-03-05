export default function FormsLoading() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <div className="h-6 w-28 bg-muted animate-pulse rounded" />
        <div className="h-8 w-20 bg-muted animate-pulse rounded" />
      </header>
      <main className="px-6 py-8 max-w-4xl mx-auto">
        <div className="h-8 w-24 bg-muted animate-pulse rounded mb-6" />
        <div className="h-9 w-48 bg-muted animate-pulse rounded mb-4" />
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-muted/50 h-10 border-b" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-4 px-4 py-3 border-b last:border-0">
              <div className="h-4 w-40 bg-muted animate-pulse rounded" />
              <div className="h-4 w-16 bg-muted animate-pulse rounded" />
              <div className="h-4 w-8 bg-muted animate-pulse rounded" />
              <div className="h-4 w-24 bg-muted animate-pulse rounded" />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
