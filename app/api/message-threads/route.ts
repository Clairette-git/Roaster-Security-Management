import { NextResponse } from "next/server"

// Mock data - replace with your actual database
const threads = [
  {
    id: 1,
    title: "General Security Updates",
    thread_type: "broadcast",
    message_count: 15,
    last_message: "New security protocols are now in effect.",
    last_message_time: new Date().toISOString(),
    participant_count: 25,
    unread_count: 3,
    site_name: "All Sites",
  },
  {
    id: 2,
    title: "Night Shift Coordination",
    thread_type: "group",
    message_count: 8,
    last_message: "Patrol routes updated for tonight.",
    last_message_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    participant_count: 6,
    unread_count: 0,
    site_name: "Downtown Office",
  },
  {
    id: 3,
    title: "Site A Security Team",
    thread_type: "group",
    message_count: 23,
    last_message: "All checkpoints completed successfully.",
    last_message_time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    participant_count: 4,
    unread_count: 1,
    site_name: "Site A",
  },
]

export async function GET() {
  try {
    return NextResponse.json(threads)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch threads" }, { status: 500 })
  }
}
