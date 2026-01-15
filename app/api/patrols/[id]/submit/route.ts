import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const patrolId = Number.parseInt(params.id)
    const body = await request.json()
    const { submitted_to } = body

    const result = await sql`
      UPDATE patrols
      SET 
        submitted_to = ${submitted_to},
        submitted_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${patrolId}
      RETURNING *
    `

    // In a real application, you would send an email here
    console.log(`[v0] Patrol ${patrolId} report submitted to ${submitted_to}`)

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Failed to submit patrol:", error)
    return NextResponse.json({ error: "Failed to submit patrol" }, { status: 500 })
  }
}
