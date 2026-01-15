import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const patrols = await sql`
      SELECT 
        p.*,
        pc.name as patrol_commander_name,
        d.name as driver_name
      FROM patrols p
      JOIN employees pc ON p.patrol_commander_id = pc.id
      LEFT JOIN employees d ON p.driver_id = d.id
      ORDER BY p.patrol_date DESC, p.start_time DESC
    `
    return NextResponse.json(patrols)
  } catch (error) {
    console.error("Failed to fetch patrols:", error)
    return NextResponse.json({ error: "Failed to fetch patrols" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { patrol_date, start_time, patrol_commander_id, driver_id, vehicle_plate_number, patrol_contact, comments } =
      body

    // Generate patrol number
    const patrolNumber = `PAT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`

    const result = await sql`
      INSERT INTO patrols (
        patrol_number, 
        patrol_date, 
        start_time, 
        patrol_commander_id, 
        driver_id, 
        vehicle_plate_number, 
        patrol_contact,
        comments
      )
      VALUES (
        ${patrolNumber}, 
        ${patrol_date}, 
        ${start_time}, 
        ${patrol_commander_id}, 
        ${driver_id}, 
        ${vehicle_plate_number}, 
        ${patrol_contact},
        ${comments}
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Failed to create patrol:", error)
    return NextResponse.json({ error: "Failed to create patrol" }, { status: 500 })
  }
}
