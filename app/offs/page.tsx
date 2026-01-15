import { Suspense } from "react"
import { OffsList } from "@/components/offs/offs-list"
import { Skeleton } from "@/components/ui/skeleton"

export default function OffsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-card-foreground">Offs Management</h1>
          <p className="text-muted-foreground mt-2">Manage employee time off requests and approvals</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <OffsList />
        </Suspense>
      </main>
    </div>
  )
}
