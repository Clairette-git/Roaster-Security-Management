import { NextResponse } from "next/server"

// Mock sites data for the shift creation
const mockSites = [
  {
    id: 1,
    site_code: "SITE001",
    name: "Downtown Office Complex",
    address: "123 Business Ave",
    city: "Metro City",
    state: "CA",
    zip_code: "90210",
    status: "active",
  },
  {
    id: 2,
    site_code: "SITE002",
    name: "Westside Shopping Mall",
    address: "456 Commerce Blvd",
    city: "Metro City",
    state: "CA",
    zip_code: "90211",
    status: "active",
  },
  {
    id: 3,
    site_code: "SITE003",
    name: "Industrial Warehouse District",
    address: "789 Industrial Way",
    city: "Metro City",
    state: "CA",
    zip_code: "90212",
    status: "active",
  },
  {
    id: 4,
    site_code: "SITE004",
    name: "Residential Community",
    address: "321 Peaceful Lane",
    city: "Metro City",
    state: "CA",
    zip_code: "90213",
    status: "active",
  },
  {
    id: 5,
    site_code: "SITE005",
    name: "Corporate Headquarters",
    address: "654 Executive Dr",
    city: "Metro City",
    state: "CA",
    zip_code: "90214",
    status: "active",
  },
]

export async function GET() {
  return NextResponse.json(mockSites)
}
