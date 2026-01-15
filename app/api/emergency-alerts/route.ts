import { NextResponse } from "next/server"

// Mock data - replace with your actual database
const alerts = [
  {
    id: 1,
    alert_type: "security_breach",
    title: "Unauthorized Access Detected",
    description: "Motion detected in restricted area after hours.",
    location_description: "Building A, 3rd Floor Server Room",
    site_name: "Downtown Office",
    triggered_by_name: "Security System",
    status: "active",
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
]

export async function GET() {
  try {
    return NextResponse.json(alerts)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch alerts" }, { status: 500 })
  }
}
