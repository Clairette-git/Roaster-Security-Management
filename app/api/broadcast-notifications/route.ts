import { NextResponse } from "next/server"

// Mock data - replace with your actual database
const notifications = [
  {
    id: 1,
    title: "System Maintenance Tonight",
    message: "The security system will undergo maintenance from 2 AM to 4 AM. Please use backup procedures.",
    notification_type: "info",
    priority: "normal",
    target_type: "all",
    is_read: false,
    sent_at: new Date().toISOString(),
    sender_name: "System Administrator",
  },
  {
    id: 2,
    title: "Weather Alert",
    message: "Severe weather expected. Increase patrols and secure outdoor equipment.",
    notification_type: "warning",
    priority: "high",
    target_type: "all",
    is_read: true,
    sent_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    sender_name: "Operations Manager",
  },
]

export async function GET() {
  try {
    return NextResponse.json(notifications)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}
