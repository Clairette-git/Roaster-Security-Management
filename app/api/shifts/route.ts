import { type NextRequest, NextResponse } from "next/server"

// Mock data - in a real app, this would connect to your database
const mockShifts = [
  {
    id: 1,
    site_id: 1,
    site_name: "Downtown Office Complex",
    shift_name: "Day Shift",
    start_time: "08:00:00",
    end_time: "16:00:00",
    days_of_week: [1, 2, 3, 4, 5],
    required_guards: 1,
    hourly_rate: 20.0,
    special_requirements: null,
    status: "active",
  },
  {
    id: 2,
    site_id: 1,
    site_name: "Downtown Office Complex",
    shift_name: "Night Shift",
    start_time: "00:00:00",
    end_time: "08:00:00",
    days_of_week: [1, 2, 3, 4, 5, 6, 0],
    required_guards: 1,
    hourly_rate: 22.0,
    special_requirements: "Must have night vision equipment",
    status: "active",
  },
  {
    id: 3,
    site_id: 2,
    site_name: "Westside Shopping Mall",
    shift_name: "Mall Day Shift",
    start_time: "10:00:00",
    end_time: "18:00:00",
    days_of_week: [1, 2, 3, 4, 5, 6, 0],
    required_guards: 2,
    hourly_rate: 19.0,
    special_requirements: "Customer service skills required",
    status: "active",
  },
  {
    id: 4,
    site_id: 2,
    site_name: "Westside Shopping Mall",
    shift_name: "Mall Evening Shift",
    start_time: "18:00:00",
    end_time: "02:00:00",
    days_of_week: [5, 6],
    required_guards: 1,
    hourly_rate: 21.0,
    special_requirements: null,
    status: "active",
  },
  {
    id: 5,
    site_id: 3,
    site_name: "Industrial Warehouse District",
    shift_name: "Warehouse Security",
    start_time: "18:00:00",
    end_time: "06:00:00",
    days_of_week: [1, 2, 3, 4, 5],
    required_guards: 1,
    hourly_rate: 20.5,
    special_requirements: "Must be comfortable with industrial environment",
    status: "active",
  },
  {
    id: 6,
    site_id: 4,
    site_name: "Residential Community",
    shift_name: "Community Patrol",
    start_time: "22:00:00",
    end_time: "06:00:00",
    days_of_week: [1, 2, 3, 4, 5, 6, 0],
    required_guards: 1,
    hourly_rate: 19.5,
    special_requirements: "Vehicle patrol required",
    status: "active",
  },
  {
    id: 7,
    site_id: 5,
    site_name: "Corporate Headquarters",
    shift_name: "Corporate Day",
    start_time: "07:00:00",
    end_time: "19:00:00",
    days_of_week: [1, 2, 3, 4, 5],
    required_guards: 1,
    hourly_rate: 23.0,
    special_requirements: "Professional appearance required",
    status: "active",
  },
]

export async function GET() {
  return NextResponse.json(mockShifts)
}

export async function POST(request: NextRequest) {
  try {
    const shiftData = await request.json()

    // In a real app, you would save to database here
    const newShift = {
      id: mockShifts.length + 1,
      ...shiftData,
      site_name: "Site Name", // Would be fetched from sites table
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockShifts.push(newShift)

    return NextResponse.json(newShift, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create shift" }, { status: 500 })
  }
}
