import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const offs = await sql`
      SELECT 
        o.*,
        e.name as employee_name,
        r.name as reviewed_by_name
      FROM offs o
      JOIN employees e ON o.employee_id = e.id
      LEFT JOIN employees r ON o.reviewed_by = r.id
      ORDER BY o.off_date DESC
    `
    return NextResponse.json(offs)
  } catch (error) {
    console.error("Failed to fetch offs:", error)
    return NextResponse.json({ error: "Failed to fetch offs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employee_id, off_date, off_type, reason } = body

    const result = await sql`
      INSERT INTO offs (employee_id, off_date, off_type, reason)
      VALUES (${employee_id}, ${off_date}, ${off_type}, ${reason})
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Failed to create off:", error)
    return NextResponse.json({ error: "Failed to create off" }, { status: 500 })
  }
}
