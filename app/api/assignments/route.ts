import { type NextRequest, NextResponse } from "next/server"

// Mock assignments data
const mockAssignments = [
  {
    id: 1,
    employee_id: 1,
    employee_name: "John Smith",
    shift_id: 1,
    shift_name: "Day Shift",
    site_name: "Downtown Office Complex",
    assignment_date: "2024-12-09",
    start_time: "08:00:00",
    end_time: "16:00:00",
    status: "scheduled",
    notes: null,
  },
  {
    id: 2,
    employee_id: 2,
    employee_name: "Sarah Johnson",
    shift_id: 2,
    shift_name: "Night Shift",
    site_name: "Downtown Office Complex",
    assignment_date: "2024-12-09",
    start_time: "00:00:00",
    end_time: "08:00:00",
    status: "completed",
    check_in_time: "2024-12-09T00:00:00Z",
    check_out_time: "2024-12-09T08:00:00Z",
  },
  {
    id: 3,
    employee_id: 3,
    employee_name: "Mike Davis",
    shift_id: 3,
    shift_name: "Mall Day Shift",
    site_name: "Westside Shopping Mall",
    assignment_date: "2024-12-09",
    start_time: "10:00:00",
    end_time: "18:00:00",
    status: "scheduled",
  },
  {
    id: 4,
    employee_id: 4,
    employee_name: "Lisa Wilson",
    shift_id: 4,
    shift_name: "Mall Evening Shift",
    site_name: "Westside Shopping Mall",
    assignment_date: "2024-12-09",
    start_time: "18:00:00",
    end_time: "02:00:00",
    status: "scheduled",
  },
  {
    id: 5,
    employee_id: 5,
    employee_name: "David Brown",
    shift_id: 5,
    shift_name: "Warehouse Security",
    site_name: "Industrial Warehouse District",
    assignment_date: "2024-12-09",
    start_time: "18:00:00",
    end_time: "06:00:00",
    status: "no_show",
    notes: "Employee called in sick",
  },
]

export async function GET() {
  return NextResponse.json(mockAssignments)
}

export async function POST(request: NextRequest) {
  try {
    const assignmentData = await request.json()

    // In a real app, you would save to database and fetch related data
    const newAssignment = {
      id: mockAssignments.length + 1,
      ...assignmentData,
      employee_name: "Employee Name", // Would be fetched from employees table
      shift_name: "Shift Name", // Would be fetched from shifts table
      site_name: "Site Name", // Would be fetched from sites table
      start_time: "08:00:00", // Would be fetched from shifts table
      end_time: "16:00:00", // Would be fetched from shifts table
      status: "scheduled",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockAssignments.push(newAssignment)

    return NextResponse.json(newAssignment, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create assignment" }, { status: 500 })
  }
}
