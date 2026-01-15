"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, User } from "lucide-react"

interface UpcomingShift {
  id: number
  employee_name: string
  shift_name: string
  site_name: string
  start_time: string
  assignment_date: string
  status: string
}

export function UpcomingShifts() {
  const [upcomingShifts, setUpcomingShifts] = useState<UpcomingShift[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUpcomingShifts()
  }, [])

  const fetchUpcomingShifts = async () => {
    try {
      const response = await fetch("/api/assignments")
      if (response.ok) {
        const assignments = await response.json()

        // Filter for upcoming shifts (today and next few days)
        const today = new Date()
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)

        const upcoming = assignments
          .filter((assignment: any) => {
            const assignmentDate = new Date(assignment.assignment_date)
            return assignmentDate >= today && assignmentDate <= nextWeek && assignment.status === "scheduled"
          })
          .sort((a: any, b: any) => new Date(a.assignment_date).getTime() - new Date(b.assignment_date).getTime())
          .slice(0, 5)

        setUpcomingShifts(upcoming)
      }
    } catch (error) {
      console.error("Failed to fetch upcoming shifts:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: string) => {
    const assignmentDate = new Date(date)
    const today = new Date()
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)

    if (assignmentDate.toDateString() === today.toDateString()) {
      return "Today"
    } else if (assignmentDate.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow"
    } else {
      return assignmentDate.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Shifts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 bg-muted animate-pulse rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Shifts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingShifts.length > 0 ? (
            upcomingShifts.map((shift) => (
              <div key={shift.id} className="flex items-start space-x-3 p-3 rounded-lg border bg-card">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{shift.shift_name}</p>
                    <Badge variant="outline" className="text-xs">
                      {formatDate(shift.assignment_date)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{shift.employee_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{shift.site_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formatTime(shift.start_time)}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">No upcoming shifts scheduled</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
