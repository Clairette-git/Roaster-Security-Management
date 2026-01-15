import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock guard activity data - replace with actual database queries
    const activity = [
      {
        type: "checkpoint",
        description: "Checkpoint scan completed at main entrance",
        guard_name: "John Smith",
        location: "Main Entrance",
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      },
      {
        type: "patrol",
        description: "Perimeter patrol completed successfully",
        guard_name: "Jane Doe",
        location: "Building Perimeter",
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      },
      {
        type: "incident",
        description: "Investigated suspicious activity report",
        guard_name: "Mike Wilson",
        location: "Parking Lot A",
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      },
      {
        type: "checkpoint",
        description: "Emergency exit check completed",
        guard_name: "Sarah Johnson",
        location: "Emergency Exit B",
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      },
    ]

    return NextResponse.json(activity)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch activity" }, { status: 500 })
  }
}
