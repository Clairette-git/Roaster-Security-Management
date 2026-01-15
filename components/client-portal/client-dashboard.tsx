"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, Clock, MapPin, User, AlertTriangle, CheckCircle, Activity } from "lucide-react"

interface ClientDashboardProps {
  dashboardData: any
  incidents: any[]
  guardActivity: any[]
  clientInfo: any
}

export function ClientDashboard({ dashboardData, incidents, guardActivity, clientInfo }: ClientDashboardProps) {
  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleString()
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "text-green-700 bg-green-100",
      medium: "text-blue-700 bg-blue-100",
      high: "text-orange-700 bg-orange-100",
      critical: "text-red-700 bg-red-100",
    } as const

    return <Badge className={colors[priority as keyof typeof colors] || colors.medium}>{priority.toUpperCase()}</Badge>
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "checkpoint":
        return <MapPin className="h-4 w-4 text-blue-600" />
      case "incident":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "patrol":
        return <Shield className="h-4 w-4 text-green-600" />
      default:
        return <CheckCircle className="h-4 w-4 text-gray-600" />
    }
  }

  // Calculate coverage percentage (mock calculation)
  const coveragePercentage = Math.min(100, (dashboardData?.completed_checkpoints || 0) / 2)

  return (
    <div className="space-y-6">
      {/* Site Coverage Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Coverage Overview
          </CardTitle>
          <CardDescription>Real-time security status for your facilities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Checkpoint Coverage</span>
                <span>{coveragePercentage.toFixed(0)}%</span>
              </div>
              <Progress value={coveragePercentage} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Guard Attendance</span>
                <span>95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Response Time</span>
                <span>98%</span>
              </div>
              <Progress value={98} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Incidents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Recent Incidents
            </CardTitle>
            <CardDescription>Latest security incidents requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            {incidents.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-600" />
                No recent incidents. Your facilities are secure.
              </div>
            ) : (
              <div className="space-y-4">
                {incidents.map((incident: any) => (
                  <div key={incident.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm truncate">{incident.title}</h4>
                        {getPriorityBadge(incident.priority)}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{incident.description}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{incident.site_name}</span>
                        <span>{formatTime(incident.incident_time)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Live Guard Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Live Guard Activity
            </CardTitle>
            <CardDescription>Real-time updates from your security team</CardDescription>
          </CardHeader>
          <CardContent>
            {guardActivity.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No recent activity to display.</div>
            ) : (
              <div className="space-y-4">
                {guardActivity.map((activity: any, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{activity.description}</h4>
                        <Badge variant="outline" className="text-xs">
                          {activity.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {activity.guard_name}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {activity.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTime(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Service Level Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Service Level Summary</CardTitle>
          <CardDescription>Key performance indicators for your security service</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">99.2%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">2.3 min</div>
              <div className="text-sm text-muted-foreground">Avg Response</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">156</div>
              <div className="text-sm text-muted-foreground">Patrols Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">0</div>
              <div className="text-sm text-muted-foreground">Open Issues</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
