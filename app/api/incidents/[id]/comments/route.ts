import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const incidentId = Number.parseInt(params.id)

    const comments = await sql`
      SELECT 
        ic.*,
        e.name as employee_name
      FROM incident_comments ic
      JOIN employees e ON ic.employee_id = e.id
      WHERE ic.incident_id = ${incidentId}
      ORDER BY ic.created_at DESC
    `

    return NextResponse.json(comments)
  } catch (error) {
    console.error("Failed to fetch comments:", error)
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const incidentId = Number.parseInt(params.id)
    const body = await request.json()
    const { employee_id, comment } = body

    const result = await sql`
      INSERT INTO incident_comments (incident_id, employee_id, comment)
      VALUES (${incidentId}, ${employee_id}, ${comment})
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Failed to create comment:", error)
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 })
  }
}
