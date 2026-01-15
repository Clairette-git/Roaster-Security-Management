"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Calendar, Search } from "lucide-react"

interface TimesheetViewProps {
  timeEntries: any[]
  employees: any[]
  sites: any[]
  onTimeEntryUpdated: () => void
}

export function TimesheetView({ timeEntries, employees, sites, onTimeEntryUpdated }: TimesheetViewProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEmployee, setSelectedEmployee] = useState("all")
  const [selectedSite, setSelectedSite] = useState("all")
  const [dateRange, setDateRange] = useState("week")

  const filteredEntries = timeEntries.filter((entry: any) => {
    const matchesSearch =
      entry.employee_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.site_name?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEmployee = selectedEmployee === "all" || entry.employee_id.toString() === selectedEmployee
    const matchesSite = selectedSite === "all" || entry.site_id.toString() === selectedSite

    // Date filtering logic would go here
    return matchesSearch && matchesEmployee && matchesSite
  })

  const getStatusBadge = (entry: any) => {
    if (!entry.clock_out_time) {
      return <Badge className="bg-green-100 text-green-700">Active</Badge>
    } else if (entry.status === "completed") {
      return <Badge className="bg-blue-100 text-blue-700">Completed</Badge>
    } else if (entry.status === "disputed") {
      return <Badge className="bg-red-100 text-red-700">Disputed</Badge>
    }
    return <Badge variant="outline">Incomplete</Badge>
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleString()
  }

  const formatDuration = (hours: number) => {
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    return `${h}h ${m}m`
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by employee or site..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Employees" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Employees</SelectItem>
            {employees.map((employee) => (
              <SelectItem key={employee.id} value={employee.id.toString()}>
                {employee.first_name} {employee.last_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedSite} onValueChange={setSelectedSite}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Sites" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sites</SelectItem>
            {sites.map((site) => (
              <SelectItem key={site.id} value={site.id.toString()}>
                {site.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">No time entries found for the selected criteria.</div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry: any) => (
            <Card key={entry.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground">
                        {entry.employee_name || `Employee ${entry.employee_id}`}
                      </h3>
                      {getStatusBadge(entry)}
                      {entry.overtime_hours > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          OT: {formatDuration(entry.overtime_hours)}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {entry.site_name || `Site ${entry.site_id}`}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        In: {formatTime(entry.clock_in_time)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Out: {entry.clock_out_time ? formatTime(entry.clock_out_time) : "Still working"}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Total: {entry.total_hours ? formatDuration(entry.total_hours) : "In progress"}
                      </div>
                    </div>

                    {entry.notes && <p className="text-sm text-muted-foreground italic">Notes: {entry.notes}</p>}
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    {entry.total_hours && (
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{formatDuration(entry.total_hours)}</div>
                        <div className="text-xs text-muted-foreground">
                          Regular: {formatDuration(entry.regular_hours || 0)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
