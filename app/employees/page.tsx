import { Suspense } from "react"
import { EmployeeList } from "@/components/employees/employee-list"
import { AddEmployeeDialog } from "@/components/employees/add-employee-dialog"
import { Button } from "@/components/ui/button"
import { Plus, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function EmployeesPage() {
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
                <h1 className="text-3xl font-bold text-card-foreground">Employee Management</h1>
                <p className="text-muted-foreground mt-1">Manage security personnel and staff</p>
              </div>
            </div>
            <AddEmployeeDialog>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Employee
              </Button>
            </AddEmployeeDialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<div className="text-center py-8">Loading employees...</div>}>
          <EmployeeList />
        </Suspense>
      </main>
    </div>
  )
}
