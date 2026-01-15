import { NextResponse } from "next/server"

// Mock categories data
const categories = [
  { id: 1, name: "Security Breach", description: "Unauthorized access or security violations", color: "#ef4444" },
  { id: 2, name: "Theft/Vandalism", description: "Property damage or theft incidents", color: "#f97316" },
  { id: 3, name: "Medical Emergency", description: "Health-related incidents requiring attention", color: "#dc2626" },
  { id: 4, name: "Fire/Safety", description: "Fire alarms, safety hazards, or evacuations", color: "#ea580c" },
  { id: 5, name: "Suspicious Activity", description: "Unusual behavior or potential threats", color: "#eab308" },
  { id: 6, name: "Equipment Issue", description: "Security equipment malfunctions", color: "#6366f1" },
  { id: 7, name: "Visitor Issue", description: "Problems with visitors or access control", color: "#8b5cf6" },
  { id: 8, name: "Other", description: "Miscellaneous incidents not covered above", color: "#6b7280" },
]

export async function GET() {
  try {
    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
