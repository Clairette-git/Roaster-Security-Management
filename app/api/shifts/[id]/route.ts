import { type NextRequest, NextResponse } from "next/server"

// Mock data - would connect to database in real app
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
    status: "active",
  },
  // ... other shifts
]

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const shiftData = await request.json()
    const shiftId = Number.parseInt(params.id)

    // In a real app, you would update the database here
    const shiftIndex = mockShifts.findIndex((shift) => shift.id === shiftId)

    if (shiftIndex === -1) {
      return NextResponse.json({ error: "Shift not found" }, { status: 404 })
    }

    mockShifts[shiftIndex] = {
      ...mockShifts[shiftIndex],
      ...shiftData,
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json(mockShifts[shiftIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update shift" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const shiftId = Number.parseInt(params.id)

    // In a real app, you would delete from database here
    const shiftIndex = mockShifts.findIndex((shift) => shift.id === shiftId)

    if (shiftIndex === -1) {
      return NextResponse.json({ error: "Shift not found" }, { status: 404 })
    }

    mockShifts.splice(shiftIndex, 1)

    return NextResponse.json({ message: "Shift deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete shift" }, { status: 500 })
  }
}
