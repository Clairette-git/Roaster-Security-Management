import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with your actual database
const checkpoints: any[] = []
let nextId = 1

export async function GET() {
  try {
    // In a real app, this would be a database query with JOIN
    const checkpointsWithSites = checkpoints.map((checkpoint) => ({
      ...checkpoint,
      site_name: `Site ${checkpoint.site_id}`, // Replace with actual site lookup
    }))

    return NextResponse.json(checkpointsWithSites)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch checkpoints" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const newCheckpoint = {
      id: nextId++,
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    checkpoints.push(newCheckpoint)

    return NextResponse.json(newCheckpoint, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create checkpoint" }, { status: 500 })
  }
}
