"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, UserPlus, Calendar, MapPin, AlertCircle } from "lucide-react"

interface Activity {
  id: number
  type: "employee_added" | "shift_created" | "assignment_made" | "site_added" | "no_show"
  description: string
  timestamp: string
  status?: string
}

export function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecentActivity()
  }, [])

  const fetchRecentActivity = async () => {
    try {
      // Mock recent activity data - in a real app, this would come from an activity log
      const mockActivities: Activity[] = [
        {
          id: 1,
          type: "assignment_made",
          description: "John Smith assigned to Day Shift at Downtown Office Complex",
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        },
        {
          id: 2,
          type: "employee_added",
          description: "New employee Sarah Johnson added to the system",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: 3,
          type: "no_show",
          description: "David Brown marked as no-show for Warehouse Security shift",
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          status: "alert",
        },
        {
          id: 4,
          type: "shift_created",
          description: "New Evening Patrol shift created for Residential Community",
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: 5,
          type: "site_added",
          description: "Corporate Headquarters added as new security site",
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        },
      ]

      setActivities(mockActivities)
    } catch (error) {
      console.error("Failed to fetch recent activity:", error)
    } finally {
      setLoading(false)
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "employee_added":
        return UserPlus
      case "shift_created":
        return Calendar
      case "assignment_made":
        return Clock
      case "site_added":
        return MapPin
      case "no_show":
        return AlertCircle
      default:
        return Clock
    }
  }

  const getActivityColor = (type: string, status?: string) => {
    if (status === "alert") return "text-destructive"

    switch (type) {
      case "employee_added":
        return "text-secondary"
      case "shift_created":
        return "text-primary"
      case "assignment_made":
        return "text-accent"
      case "site_added":
        return "text-primary"
      case "no_show":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60))

    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 bg-muted animate-pulse rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = getActivityIcon(activity.type)
            const color = getActivityColor(activity.type, activity.status)

            return (
              <div key={activity.id} className="flex items-start space-x-3">
                <Icon className={`h-4 w-4 mt-0.5 ${color}`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm">{activity.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{formatTimeAgo(activity.timestamp)}</p>
                    {activity.status === "alert" && (
                      <Badge variant="destructive" className="text-xs">
                        Alert
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
