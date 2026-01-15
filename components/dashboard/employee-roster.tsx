"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Clock } from "lucide-react"
import { useState } from "react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function EmployeeRoster() {
  const [searchTerm, setSearchTerm] = useState("")
  const { data: employees, error } = useSWR("/api/employees", fetcher, {
    refreshInterval: 30000,
  })

  const { data: timeEntries } = useSWR("/api/time-entries", fetcher, {
    refreshInterval: 10000,
  })

  const filteredEmployees = employees?.filter(
    (emp: any) =>
      emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getTimeStatus = (employeeId: number) => {
    const entry = timeEntries?.find((te: any) => te.employee_id === employeeId && te.clock_out_time === null)
    return entry
      ? {
          status: "clocked-in",
          time: new Date(entry.clock_in_time).toLocaleTimeString(),
        }
      : { status: "clocked-out", time: null }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Employee Roster</CardTitle>
            <CardDescription>Current staff status and assignments</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-64"
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-sm">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Title/Post</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Contact</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Shift</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Time In</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Time Out</th>
                <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees?.map((employee: any) => {
                const timeStatus = getTimeStatus(employee.id)
                return (
                  <tr key={employee.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{employee.name}</td>
                    <td className="py-3 px-4">{employee.position}</td>
                    <td className="py-3 px-4 text-sm">{employee.phone}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-xs">
                        {employee.shift_preference || "Unassigned"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {timeStatus.status === "clocked-in" ? (
                        <span className="flex items-center gap-1 text-green-600">
                          <Clock className="h-3 w-3" />
                          {timeStatus.time}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">--:--</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {timeStatus.status === "clocked-out" ? "Clocked Out" : "Active"}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={employee.status === "active" ? "default" : "secondary"}
                        className={employee.status === "active" ? "bg-green-600" : ""}
                      >
                        {employee.status}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
