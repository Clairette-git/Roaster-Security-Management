import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock incidents data - replace with actual database queries
    const incidents = [
      {
        id: 1,
        incident_number: "2024-0001",
        title: "Unauthorized Access Attempt",
        description: "Motion detected in restricted area after hours. Security responded immediately.",
        priority: "high",
        status: "investigating",
        site_name: "Downtown Office",
        reported_by_name: "Security System",
        category_name: "Security Breach",
        incident_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        incident_number: "2024-0002",
        title: "Equipment Malfunction",
        description: "CCTV camera in parking lot reported offline. Maintenance team notified.",
        priority: "medium",
        status: "resolved",
        site_name: "Downtown Office",
        reported_by_name: "John Smith",
        category_name: "Equipment Issue",
        incident_time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 3,
        incident_number: "2024-0003",
        title: "Visitor Badge Issue",
        description: "Visitor attempted to access restricted floor without proper authorization.",
        priority: "low",
        status: "closed",
        site_name: "Downtown Office",
        reported_by_name: "Jane Doe",
        category_name: "Visitor Issue",
        incident_time: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      },
    ]

    return NextResponse.json(incidents)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch incidents" }, { status: 500 })
  }
}
