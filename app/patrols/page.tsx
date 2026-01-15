import { Suspense } from "react"
import { PatrolsList } from "@/components/patrols/patrols-list"
import { PatrolStats } from "@/components/patrols/patrol-stats"
import { Skeleton } from "@/components/ui/skeleton"

export default function PatrolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-card-foreground">Patrol Management</h1>
          <p className="text-muted-foreground mt-2">Schedule and track security patrol operations</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <Suspense fallback={<Skeleton className="h-32 w-full" />}>
            <PatrolStats />
          </Suspense>

          <Suspense fallback={<Skeleton className="h-96 w-full" />}>
            <PatrolsList />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
