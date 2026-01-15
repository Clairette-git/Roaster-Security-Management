import { type NextRequest, NextResponse } from "next/server"

// Mock data - in a real app, this would connect to your database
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
    emergency_contact_name: "Jane Smith",
    emergency_contact_phone: "555-0201",
  },
  {
    id: 2,
    employee_id: "EMP002",
    first_name: "Sarah",
    last_name: "Johnson",
    email: "sarah.johnson@securityco.com",
    phone: "555-0102",
    position: "Senior Guard",
    hire_date: "2023-08-20",
    status: "active",
    hourly_rate: 22.0,
    certifications: ["Basic Security", "CPR Certified", "Armed Security"],
    emergency_contact_name: "Mike Johnson",
    emergency_contact_phone: "555-0202",
  },
  {
    id: 3,
    employee_id: "EMP003",
    first_name: "Mike",
    last_name: "Davis",
    email: "mike.davis@securityco.com",
    phone: "555-0103",
    position: "Security Guard",
    hire_date: "2024-02-01",
    status: "active",
    hourly_rate: 19.0,
    certifications: ["Basic Security"],
    emergency_contact_name: "Lisa Davis",
    emergency_contact_phone: "555-0203",
  },
  {
    id: 4,
    employee_id: "EMP004",
    first_name: "Lisa",
    last_name: "Wilson",
    email: "lisa.wilson@securityco.com",
    phone: "555-0104",
    position: "Supervisor",
    hire_date: "2022-11-10",
    status: "active",
    hourly_rate: 25.0,
    certifications: ["Basic Security", "CPR Certified", "Management Training"],
    emergency_contact_name: "Tom Wilson",
    emergency_contact_phone: "555-0204",
  },
  {
    id: 5,
    employee_id: "EMP005",
    first_name: "David",
    last_name: "Brown",
    email: "david.brown@securityco.com",
    phone: "555-0105",
    position: "Security Guard",
    hire_date: "2024-03-05",
    status: "on_leave",
    hourly_rate: 18.5,
    certifications: ["Basic Security", "First Aid"],
    emergency_contact_name: "Mary Brown",
    emergency_contact_phone: "555-0205",
  },
]

export async function GET() {
  return NextResponse.json(mockEmployees)
}

export async function POST(request: NextRequest) {
  try {
    const employeeData = await request.json()

    // In a real app, you would save to database here
    const newEmployee = {
      id: mockEmployees.length + 1,
      ...employeeData,
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockEmployees.push(newEmployee)

    return NextResponse.json(newEmployee, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create employee" }, { status: 500 })
  }
}
