import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { ShiftCoverage } from "@/components/dashboard/shift-coverage"
import { EmployeeStatus } from "@/components/dashboard/employee-status"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { UpcomingShifts } from "@/components/dashboard/upcoming-shifts"
import { EmployeeRoster } from "@/components/dashboard/employee-roster"
import { ReportsOverview } from "@/components/dashboard/reports-overview"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-card-foreground">Security Roster Management</h1>
          <p className="text-muted-foreground mt-2">Professional staff scheduling and site management dashboard</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Key Metrics */}
          <DashboardStats />

          {/* Quick Actions */}
          <QuickActions />

          <EmployeeRoster />

          <ReportsOverview />

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts and Analytics */}
            <div className="lg:col-span-2 space-y-6">
              <ShiftCoverage />
              <EmployeeStatus />
            </div>

            {/* Right Column - Activity and Upcoming */}
            <div className="space-y-6">
              <UpcomingShifts />
              <RecentActivity />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
