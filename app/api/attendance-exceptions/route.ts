import { NextResponse } from "next/server"

// Mock exceptions data
const exceptions = [
  {
    id: 1,
    employee_id: 1,
    employee_name: "John Smith",
    exception_type: "late_arrival",
    description: "Arrived 15 minutes late for scheduled shift",
    severity: "low",
    status: "open",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    employee_id: 2,
    employee_name: "Jane Doe",
    exception_type: "missed_clock_out",
    description: "Failed to clock out at end of shift",
    severity: "medium",
    status: "open",
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
]

export async function GET() {
  try {
    return NextResponse.json(exceptions)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch exceptions" }, { status: 500 })
  }
}
