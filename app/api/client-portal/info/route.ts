import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock client info - replace with actual database query
    const clientInfo = {
      id: 1,
      company_name: "Acme Corporation",
      contact_name: "John Smith",
      email: "john.smith@acme.com",
      phone: "+1-555-0123",
      sites: [
        {
          id: 1,
          name: "Downtown Office",
          address: "123 Business Ave, Downtown",
        },
      ],
      last_login: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    }

    return NextResponse.json(clientInfo)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch client info" }, { status: 500 })
  }
}
