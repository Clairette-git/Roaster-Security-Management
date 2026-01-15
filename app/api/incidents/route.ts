import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with your actual database
const incidents: any[] = []
let nextId = 1

export async function GET() {
  try {
    // In a real app, this would be a database query with JOINs
    const incidentsWithDetails = incidents.map((incident) => ({
      ...incident,
      site_name: `Site ${incident.site_id}`,
      reported_by_name: `Employee ${incident.reported_by}`,
      category_name: "Security Breach", // Would be looked up from categories
      category_color: "#ef4444",
    }))

    return NextResponse.json(incidentsWithDetails)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch incidents" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const newIncident = {
      id: nextId++,
      incident_number: `2024-${String(nextId).padStart(4, "0")}`,
      ...data,
      status: "open",
      reported_time: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    incidents.push(newIncident)

    return NextResponse.json(newIncident, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create incident" }, { status: 500 })
  }
}
