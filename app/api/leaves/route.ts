import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const leaves = await sql`
      SELECT 
        l.*,
        e.name as employee_name,
        a.name as approved_by_name
      FROM leaves l
      JOIN employees e ON l.employee_id = e.id
      LEFT JOIN employees a ON l.approved_by = a.id
      ORDER BY l.start_date DESC
    `
    return NextResponse.json(leaves)
  } catch (error) {
    console.error("Failed to fetch leaves:", error)
    return NextResponse.json({ error: "Failed to fetch leaves" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employee_id, leave_type, start_date, end_date, total_days, reason } = body

    const result = await sql`
      INSERT INTO leaves (employee_id, leave_type, start_date, end_date, total_days, reason)
      VALUES (${employee_id}, ${leave_type}, ${start_date}, ${end_date}, ${total_days}, ${reason})
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Failed to create leave:", error)
    return NextResponse.json({ error: "Failed to create leave" }, { status: 500 })
  }
}
