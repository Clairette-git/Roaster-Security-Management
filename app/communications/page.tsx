"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Bell, AlertTriangle, Send } from "lucide-react"
import { MessageThreads } from "@/components/communications/message-threads"
import { BroadcastNotifications } from "@/components/communications/broadcast-notifications"
import { EmergencyAlerts } from "@/components/communications/emergency-alerts"
import { CreateThreadDialog } from "@/components/communications/create-thread-dialog"
import { CreateBroadcastDialog } from "@/components/communications/create-broadcast-dialog"

export default function CommunicationsPage() {
  const [threads, setThreads] = useState([])
  const [notifications, setNotifications] = useState([])
  const [alerts, setAlerts] = useState([])
  const [employees, setEmployees] = useState([])
  const [sites, setSites] = useState([])
  const [isCreateThreadOpen, setIsCreateThreadOpen] = useState(false)
  const [isCreateBroadcastOpen, setIsCreateBroadcastOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
    // Set up polling for real-time updates
    const interval = setInterval(fetchData, 30000) // Poll every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [threadsRes, notificationsRes, alertsRes, employeesRes, sitesRes] = await Promise.all([
        fetch("/api/message-threads"),
        fetch("/api/broadcast-notifications"),
        fetch("/api/emergency-alerts"),
        fetch("/api/employees"),
        fetch("/api/sites"),
      ])

      const [threadsData, notificationsData, alertsData, employeesData, sitesData] = await Promise.all([
        threadsRes.json(),
        notificationsRes.json(),
        alertsRes.json(),
        employeesRes.json(),
        sitesRes.json(),
      ])

      setThreads(threadsData)
      setNotifications(notificationsData)
      setAlerts(alertsData)
      setEmployees(employeesData)
      setSites(sitesData)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStats = () => {
    return {
      totalThreads: threads.length,
      activeAlerts: alerts.filter((a: any) => a.status === "active").length,
      unreadNotifications: notifications.filter((n: any) => !n.is_read).length,
      totalMessages: threads.reduce((sum: number, thread: any) => sum + (thread.message_count || 0), 0),
    }
  }

  const stats = getStats()

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading communications...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Communications</h1>
          <p className="text-muted-foreground">Manage messages, notifications, and emergency alerts</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setIsCreateThreadOpen(true)} variant="outline" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            New Thread
          </Button>
          <Button onClick={() => setIsCreateBroadcastOpen(true)} className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Send Broadcast
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              Active Threads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalThreads}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.activeAlerts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Bell className="h-3 w-3" />
              Unread Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.unreadNotifications}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Send className="h-3 w-3" />
              Total Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalMessages}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="threads" className="space-y-4">
        <TabsList>
          <TabsTrigger value="threads" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Message Threads
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
            {stats.unreadNotifications > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {stats.unreadNotifications}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Emergency Alerts
            {stats.activeAlerts > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {stats.activeAlerts}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="threads">
          <Card>
            <CardHeader>
              <CardTitle>Message Threads</CardTitle>
              <CardDescription>Ongoing conversations between team members</CardDescription>
            </CardHeader>
            <CardContent>
              <MessageThreads threads={threads} employees={employees} sites={sites} onThreadUpdated={fetchData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Broadcast Notifications</CardTitle>
              <CardDescription>System-wide announcements and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <BroadcastNotifications notifications={notifications} onNotificationUpdated={fetchData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Alerts</CardTitle>
              <CardDescription>Critical alerts requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <EmergencyAlerts alerts={alerts} employees={employees} sites={sites} onAlertUpdated={fetchData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <CreateThreadDialog
        open={isCreateThreadOpen}
        onOpenChange={setIsCreateThreadOpen}
        employees={employees}
        sites={sites}
        onThreadCreated={fetchData}
      />

      <CreateBroadcastDialog
        open={isCreateBroadcastOpen}
        onOpenChange={setIsCreateBroadcastOpen}
        sites={sites}
        onBroadcastCreated={fetchData}
      />
    </div>
  )
}
