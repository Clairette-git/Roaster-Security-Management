import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const incidentId = Number.parseInt(params.id)
    const body = await request.json()
    const { submitted_to } = body

    // Update incident with submission details
    const result = await sql`
      UPDATE incidents
      SET 
        submitted_to = ${submitted_to},
        submitted_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${incidentId}
      RETURNING *
    `

    // In a real application, you would send an email here
    // For now, we'll just log it
    console.log(`[v0] Incident ${incidentId} submitted to ${submitted_to}`)

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Failed to submit incident:", error)
    return NextResponse.json({ error: "Failed to submit incident" }, { status: 500 })
  }
}
