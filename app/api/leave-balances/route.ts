import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const balances = await sql`
      SELECT 
        lb.*,
        e.name as employee_name
      FROM leave_balances lb
      JOIN employees e ON lb.employee_id = e.id
      WHERE lb.year = EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER
      ORDER BY e.name
    `
    return NextResponse.json(balances)
  } catch (error) {
    console.error("Failed to fetch leave balances:", error)
    return NextResponse.json({ error: "Failed to fetch leave balances" }, { status: 500 })
  }
}
