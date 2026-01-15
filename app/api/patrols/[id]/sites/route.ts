import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const patrolId = Number.parseInt(params.id)

    const sites = await sql`
      SELECT 
        ps.*,
        s.name as site_name,
        s.address as site_address
      FROM patrol_sites ps
      JOIN sites s ON ps.site_id = s.id
      WHERE ps.patrol_id = ${patrolId}
      ORDER BY ps.visit_time DESC
    `

    return NextResponse.json(sites)
  } catch (error) {
    console.error("Failed to fetch patrol sites:", error)
    return NextResponse.json({ error: "Failed to fetch patrol sites" }, { status: 500 })
  }
}
