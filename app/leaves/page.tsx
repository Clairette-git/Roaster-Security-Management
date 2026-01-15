import { Suspense } from "react"
import { LeavesList } from "@/components/leaves/leaves-list"
import { LeaveBalances } from "@/components/leaves/leave-balances"
import { Skeleton } from "@/components/ui/skeleton"

export default function LeavesPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-card-foreground">Leave Management</h1>
          <p className="text-muted-foreground mt-2">Manage employee leave requests and track leave balances</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <Suspense fallback={<Skeleton className="h-48 w-full" />}>
            <LeaveBalances />
          </Suspense>

          <Suspense fallback={<Skeleton className="h-96 w-full" />}>
            <LeavesList />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
