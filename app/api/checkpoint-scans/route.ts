import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with your actual database
const checkpointScans: any[] = []
let nextId = 1

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const newScan = {
      id: nextId++,
      checkpoint_id: 1, // This would be determined by parsing scan_data
      employee_id: 1, // This would come from authentication
      assignment_id: 1, // This would be determined by current assignment
      scan_data: data.scan_data,
      scan_time: new Date().toISOString(),
      scan_type: data.scan_type,
      gps_latitude: data.gps_latitude,
      gps_longitude: data.gps_longitude,
      notes: data.notes,
      created_at: new Date().toISOString(),
    }

    checkpointScans.push(newScan)

    return NextResponse.json(newScan, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to record checkpoint scan" }, { status: 500 })
  }
}

export async function GET() {
  try {
    return NextResponse.json(checkpointScans)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch checkpoint scans" }, { status: 500 })
  }
}
