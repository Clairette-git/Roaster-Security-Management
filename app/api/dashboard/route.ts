import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock dashboard statistics - in a real app, this would aggregate data from the database
    const dashboardStats = {
      totalEmployees: 24,
      activeEmployees: 22,
      totalSites: 8,
      activeSites: 8,
      todayShifts: 12,
      coverageRate: 98,
      pendingAssignments: 15,
      alerts: 2,
      weeklyStats: {
        shiftsCompleted: 84,
        hoursWorked: 672,
        averageResponseTime: "2.3 minutes",
        incidentReports: 1,
      },
    }

    return NextResponse.json(dashboardStats)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
