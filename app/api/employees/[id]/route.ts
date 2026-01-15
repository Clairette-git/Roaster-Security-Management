import { type NextRequest, NextResponse } from "next/server"

// This would connect to your database in a real app
const mockEmployees = [
  {
    id: 1,
    employee_id: "EMP001",
    first_name: "John",
    last_name: "Smith",
    email: "john.smith@securityco.com",
    phone: "555-0101",
    position: "Security Guard",
    hire_date: "2024-01-15",
    status: "active",
    hourly_rate: 18.5,
    certifications: ["Basic Security", "CPR Certified"],
  },
  // ... other employees
]

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const employeeData = await request.json()
    const employeeId = Number.parseInt(params.id)

    // In a real app, you would update the database here
    const employeeIndex = mockEmployees.findIndex((emp) => emp.id === employeeId)

    if (employeeIndex === -1) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    mockEmployees[employeeIndex] = {
      ...mockEmployees[employeeIndex],
      ...employeeData,
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json(mockEmployees[employeeIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update employee" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const employeeId = Number.parseInt(params.id)

    // In a real app, you would delete from database here
    const employeeIndex = mockEmployees.findIndex((emp) => emp.id === employeeId)

    if (employeeIndex === -1) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    mockEmployees.splice(employeeIndex, 1)

    return NextResponse.json({ message: "Employee deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete employee" }, { status: 500 })
  }
}
