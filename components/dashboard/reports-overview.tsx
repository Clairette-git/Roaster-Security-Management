"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Download, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

export function ReportsOverview() {
  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900">Reports & Analytics</CardTitle>
        <CardDescription className="text-gray-500">Generate and download operational reports</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/reports/attendance" className="block">
            <Card className="hover:bg-gray-50 transition-colors cursor-pointer border-gray-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-violet-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Attendance Report</p>
                    <p className="text-xs text-gray-500">Time & attendance data</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/reports/incidents" className="block">
            <Card className="hover:bg-gray-50 transition-colors cursor-pointer border-gray-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <FileText className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Incidents Report</p>
                    <p className="text-xs text-gray-500">All incident records</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/reports/patrols" className="block">
            <Card className="hover:bg-gray-50 transition-colors cursor-pointer border-gray-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-100 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Patrol Report</p>
                    <p className="text-xs text-gray-500">Patrol activities</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="hover:bg-gray-50 transition-colors cursor-pointer border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Download className="h-5 w-5 text-pink-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Export Data</p>
                  <p className="text-xs text-gray-500">Download all reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
