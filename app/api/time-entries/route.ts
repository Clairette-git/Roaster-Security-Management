import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with your actual database
const timeEntries: any[] = []
let nextId = 1

export async function GET() {
  try {
    // In a real app, this would be a database query with JOINs
    const entriesWithDetails = timeEntries.map((entry) => ({
      ...entry,
      employee_name: `Employee ${entry.employee_id}`,
      site_name: `Site ${entry.site_id}`,
    }))

    return NextResponse.json(entriesWithDetails)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch time entries" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const newEntry = {
      id: nextId++,
      ...data,
      clock_in_time: new Date().toISOString(),
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    timeEntries.push(newEntry)

    return NextResponse.json(newEntry, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create time entry" }, { status: 500 })
  }
}
