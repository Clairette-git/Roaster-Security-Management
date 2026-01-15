import { type NextRequest, NextResponse } from "next/server"

// Mock database - replace with your actual database
const checkpoints: any[] = []

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const data = await request.json()

    const index = checkpoints.findIndex((c) => c.id === id)
    if (index === -1) {
      return NextResponse.json({ error: "Checkpoint not found" }, { status: 404 })
    }

    checkpoints[index] = {
      ...checkpoints[index],
      ...data,
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json(checkpoints[index])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update checkpoint" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    const index = checkpoints.findIndex((c) => c.id === id)
    if (index === -1) {
      return NextResponse.json({ error: "Checkpoint not found" }, { status: 404 })
    }

    checkpoints.splice(index, 1)

    return NextResponse.json({ message: "Checkpoint deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete checkpoint" }, { status: 500 })
  }
}
