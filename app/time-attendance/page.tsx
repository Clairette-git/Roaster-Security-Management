"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Calendar, Users, AlertTriangle, CheckCircle, Timer } from "lucide-react"
import { ClockInOut } from "@/components/time-attendance/clock-in-out"
import { TimesheetView } from "@/components/time-attendance/timesheet-view"
import { AttendanceReports } from "@/components/time-attendance/attendance-reports"
import { AttendanceExceptions } from "@/components/time-attendance/attendance-exceptions"

export default function TimeAttendancePage() {
  const [timeEntries, setTimeEntries] = useState([])
  const [exceptions, setExceptions] = useState([])
  const [currentEntry, setCurrentEntry] = useState(null)
  const [employees, setEmployees] = useState([])
  const [sites, setSites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
    // Set up polling for real-time updates
    const interval = setInterval(fetchData, 60000) // Poll every minute
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [entriesRes, exceptionsRes, employeesRes, sitesRes, currentRes] = await Promise.all([
        fetch("/api/time-entries"),
        fetch("/api/attendance-exceptions"),
        fetch("/api/employees"),
        fetch("/api/sites"),
        fetch("/api/time-entries/current"),
      ])

      const [entriesData, exceptionsData, employeesData, sitesData, currentData] = await Promise.all([
        entriesRes.json(),
        exceptionsRes.json(),
        employeesRes.json(),
        sitesRes.json(),
        currentRes.json(),
      ])

      setTimeEntries(entriesData)
      setExceptions(exceptionsData)
      setEmployees(employeesData)
      setSites(sitesData)
      setCurrentEntry(currentData)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStats = () => {
    const today = new Date().toDateString()
    const todayEntries = timeEntries.filter((entry: any) => new Date(entry.clock_in_time).toDateString() === today)

    return {
      activeEmployees: todayEntries.filter((entry: any) => !entry.clock_out_time).length,
      totalHoursToday: todayEntries.reduce((sum: number, entry: any) => sum + (entry.total_hours || 0), 0),
      openExceptions: exceptions.filter((ex: any) => ex.status === "open").length,
      completedShifts: todayEntries.filter((entry: any) => entry.clock_out_time).length,
    }
  }

  const stats = getStats()

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading time & attendance...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Time & Attendance</h1>
          <p className="text-muted-foreground">Track work hours and manage employee attendance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Users className="h-3 w-3" />
              Active Now
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.activeEmployees}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Hours Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalHoursToday.toFixed(1)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Exceptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.openExceptions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.completedShifts}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="clock" className="space-y-4">
        <TabsList>
          <TabsTrigger value="clock" className="flex items-center gap-2">
            <Timer className="h-4 w-4" />
            Clock In/Out
          </TabsTrigger>
          <TabsTrigger value="timesheet" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Timesheets
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="exceptions" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Exceptions
            {stats.openExceptions > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {stats.openExceptions}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clock">
          <Card>
            <CardHeader>
              <CardTitle>Employee Clock In/Out</CardTitle>
              <CardDescription>Track employee work hours with GPS verification</CardDescription>
            </CardHeader>
            <CardContent>
              <ClockInOut currentEntry={currentEntry} sites={sites} onTimeEntryUpdated={fetchData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timesheet">
          <Card>
            <CardHeader>
              <CardTitle>Employee Timesheets</CardTitle>
              <CardDescription>View and manage employee work hours and attendance</CardDescription>
            </CardHeader>
            <CardContent>
              <TimesheetView
                timeEntries={timeEntries}
                employees={employees}
                sites={sites}
                onTimeEntryUpdated={fetchData}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Reports</CardTitle>
              <CardDescription>Generate payroll and attendance reports</CardDescription>
            </CardHeader>
            <CardContent>
              <AttendanceReports timeEntries={timeEntries} employees={employees} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exceptions">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Exceptions</CardTitle>
              <CardDescription>Review and resolve attendance issues</CardDescription>
            </CardHeader>
            <CardContent>
              <AttendanceExceptions exceptions={exceptions} employees={employees} onExceptionUpdated={fetchData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
