"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Activity, FileText, Bell, Download, Eye, Clock, MapPin } from "lucide-react"
import { ClientDashboard } from "@/components/client-portal/client-dashboard"
import { ClientReports } from "@/components/client-portal/client-reports"
import { ClientIncidents } from "@/components/client-portal/client-incidents"
import { ClientActivity } from "@/components/client-portal/client-activity"
import { ClientNotifications } from "@/components/client-portal/client-notifications"

export default function ClientPortalPage() {
  const [dashboardData, setDashboardData] = useState(null)
  const [incidents, setIncidents] = useState([])
  const [reports, setReports] = useState([])
  const [notifications, setNotifications] = useState([])
  const [guardActivity, setGuardActivity] = useState([])
  const [clientInfo, setClientInfo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClientData()
    // Set up polling for real-time updates
    const interval = setInterval(fetchClientData, 60000) // Poll every minute
    return () => clearInterval(interval)
  }, [])

  const fetchClientData = async () => {
    try {
      const [dashboardRes, incidentsRes, reportsRes, notificationsRes, activityRes, clientRes] = await Promise.all([
        fetch("/api/client-portal/dashboard"),
        fetch("/api/client-portal/incidents"),
        fetch("/api/client-portal/reports"),
        fetch("/api/client-portal/notifications"),
        fetch("/api/client-portal/activity"),
        fetch("/api/client-portal/info"),
      ])

      const [dashboardData, incidentsData, reportsData, notificationsData, activityData, clientData] =
        await Promise.all([
          dashboardRes.json(),
          incidentsRes.json(),
          reportsRes.json(),
          notificationsRes.json(),
          activityRes.json(),
          clientRes.json(),
        ])

      setDashboardData(dashboardData)
      setIncidents(incidentsData)
      setReports(reportsData)
      setNotifications(notificationsData)
      setGuardActivity(activityData)
      setClientInfo(clientData)
    } catch (error) {
      console.error("Error fetching client data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStats = () => {
    if (!dashboardData) return { incidents: 0, guards: 0, checkpoints: 0, hours: 0, unreadNotifications: 0 }

    return {
      incidents: dashboardData.total_incidents || 0,
      guards: dashboardData.active_guards || 0,
      checkpoints: dashboardData.completed_checkpoints || 0,
      hours: dashboardData.total_hours || 0,
      unreadNotifications: notifications.filter((n: any) => !n.is_read).length,
    }
  }

  const stats = getStats()

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading client portal...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Security Portal</h1>
          <p className="text-muted-foreground">
            Welcome back, {clientInfo?.contact_name} - {clientInfo?.company_name}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
          <Button className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
            {stats.unreadNotifications > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs">
                {stats.unreadNotifications}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Security Incidents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.incidents}</div>
            <div className="text-xs text-muted-foreground">Last 7 days</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Activity className="h-3 w-3" />
              Active Guards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.guards}</div>
            <div className="text-xs text-muted-foreground">Currently on duty</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Checkpoints
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.checkpoints}</div>
            <div className="text-xs text-muted-foreground">Completed this week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Guard Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.hours}</div>
            <div className="text-xs text-muted-foreground">Total this week</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="incidents" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Incidents
            {stats.incidents > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs">
                {stats.incidents}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Guard Activity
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
        </TabsList>

        <TabsContent value="dashboard">
          <ClientDashboard
            dashboardData={dashboardData}
            incidents={incidents.slice(0, 5)}
            guardActivity={guardActivity.slice(0, 10)}
            clientInfo={clientInfo}
          />
        </TabsContent>

        <TabsContent value="incidents">
          <Card>
            <CardHeader>
              <CardTitle>Security Incidents</CardTitle>
              <CardDescription>Recent security incidents at your facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ClientIncidents incidents={incidents} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Security Reports</CardTitle>
              <CardDescription>Download and view your security reports</CardDescription>
            </CardHeader>
            <CardContent>
              <ClientReports reports={reports} onReportRequested={fetchClientData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Guard Activity</CardTitle>
              <CardDescription>Real-time guard activity and patrol updates</CardDescription>
            </CardHeader>
            <CardContent>
              <ClientActivity guardActivity={guardActivity} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Important updates and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <ClientNotifications notifications={notifications} onNotificationUpdated={fetchClientData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
