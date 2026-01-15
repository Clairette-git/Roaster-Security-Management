import { Suspense } from "react"
import { ShiftList } from "@/components/shifts/shift-list"
import { AddShiftDialog } from "@/components/shifts/add-shift-dialog"
import { Button } from "@/components/ui/button"
import { Plus, ArrowLeft, Calendar } from "lucide-react"
import Link from "next/link"

export default function ShiftsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-card-foreground">Shift Scheduling</h1>
                <p className="text-muted-foreground mt-1">Manage security shifts and schedules</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href="/shifts/calendar">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Calendar className="h-4 w-4" />
                  Calendar View
                </Button>
              </Link>
              <AddShiftDialog>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Shift
                </Button>
              </AddShiftDialog>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<div className="text-center py-8">Loading shifts...</div>}>
          <ShiftList />
        </Suspense>
      </main>
    </div>
  )
}
