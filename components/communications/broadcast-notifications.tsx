"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Clock, Users, AlertTriangle, Info, CheckCircle } from "lucide-react"

interface BroadcastNotification {
  id: number
  title: string
  message: string
  notification_type: string
  priority: string
  target_type: string
  is_read: boolean
  sent_at: string
  sender_name: string
}

interface BroadcastNotificationsProps {
  notifications: BroadcastNotification[]
  onNotificationUpdated: () => void
}

export function BroadcastNotifications({ notifications, onNotificationUpdated }: BroadcastNotificationsProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info className="h-4 w-4 text-blue-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
      case "alert":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "emergency":
        return <AlertTriangle className="h-4 w-4 text-red-700" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "text-green-700 bg-green-100",
      normal: "text-blue-700 bg-blue-100",
      high: "text-orange-700 bg-orange-100",
      critical: "text-red-700 bg-red-100",
    } as const

    return <Badge className={colors[priority as keyof typeof colors] || colors.normal}>{priority.toUpperCase()}</Badge>
  }

  const markAsRead = async (id: number) => {
    try {
      await fetch(`/api/broadcast-notifications/${id}/read`, {
        method: "POST",
      })
      onNotificationUpdated()
    } catch (error) {
      console.error("Error marking notification as read:", error)
    }
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleString()
  }

  if (notifications.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No notifications found.</div>
  }

  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <Card key={notification.id} className={`${!notification.is_read ? "border-primary bg-primary/5" : ""}`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {getTypeIcon(notification.notification_type)}
                  <h3 className="font-semibold text-foreground">{notification.title}</h3>
                  {getPriorityBadge(notification.priority)}
                  {!notification.is_read && (
                    <Badge variant="destructive" className="text-xs">
                      New
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-3">{notification.message}</p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    Target: {notification.target_type}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTime(notification.sent_at)}
                  </div>
                  <div>From: {notification.sender_name}</div>
                </div>
              </div>

              {!notification.is_read && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => markAsRead(notification.id)}
                  className="flex items-center gap-1"
                >
                  <CheckCircle className="h-3 w-3" />
                  Mark Read
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
