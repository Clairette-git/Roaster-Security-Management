import { Suspense } from "react"
import { AssignmentManager } from "@/components/assignments/assignment-manager"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AssignmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-card-foreground">Assignment Management</h1>
              <p className="text-muted-foreground mt-1">Assign employees to shifts and manage schedules</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<div className="text-center py-8">Loading assignments...</div>}>
          <AssignmentManager />
        </Suspense>
      </main>
    </div>
  )
}
