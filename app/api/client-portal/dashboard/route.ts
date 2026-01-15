import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock dashboard data - replace with actual database queries
    const dashboardData = {
      total_incidents: 3,
      active_guards: 8,
      completed_checkpoints: 156,
      total_hours: 320.5,
      coverage_percentage: 98.2,
      response_time_avg: 2.3,
      uptime_percentage: 99.2,
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
