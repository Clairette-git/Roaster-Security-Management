"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, MapPin, BarChart3, Clock, AlertTriangle } from "lucide-react"

interface DashboardData {
  totalEmployees: number
  activeEmployees: number
  totalSites: number
  activeSites: number
  todayShifts: number
  coverageRate: number
  pendingAssignments: number
  alerts: number
}

export function DashboardStats() {
  const [data, setData] = useState<DashboardData>({
    totalEmployees: 0,
    activeEmployees: 0,
    totalSites: 0,
    activeSites: 0,
    todayShifts: 0,
    coverageRate: 0,
    pendingAssignments: 0,
    alerts: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // In a real app, this would be a single API call to get dashboard stats
      const [employeesRes, sitesRes, shiftsRes, assignmentsRes] = await Promise.all([
        fetch("/api/employees"),
        fetch("/api/sites"),
        fetch("/api/shifts"),
        fetch("/api/assignments"),
      ])

      const [employees, sites, shifts, assignments] = await Promise.all([
        employeesRes.json(),
        sitesRes.json(),
        shiftsRes.json(),
        assignmentsRes.json(),
      ])

      const today = new Date().toISOString().split("T")[0]
      const todayAssignments = assignments.filter((a: any) => a.assignment_date === today)
      const scheduledToday = todayAssignments.filter((a: any) => a.status === "scheduled")

      setData({
        totalEmployees: employees.length,
        activeEmployees: employees.filter((e: any) => e.status === "active").length,
        totalSites: sites.length,
        activeSites: sites.filter((s: any) => s.status === "active").length,
        todayShifts: todayAssignments.length,
        coverageRate:
          todayAssignments.length > 0 ? Math.round((scheduledToday.length / todayAssignments.length) * 100) : 100,
        pendingAssignments: assignments.filter((a: any) => a.status === "scheduled").length,
        alerts: assignments.filter((a: any) => a.status === "no_show").length,
      })
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: "Total Employees",
      value: data.totalEmployees,
      subtitle: `${data.activeEmployees} active`,
      icon: Users,
      iconColor: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
    {
      title: "Active Sites",
      value: data.activeSites,
      subtitle: `${data.totalSites} total locations`,
      icon: MapPin,
      iconColor: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-50 dark:bg-cyan-950/30",
      borderColor: "border-cyan-200 dark:border-cyan-800",
    },
    {
      title: "Today's Shifts",
      value: data.todayShifts,
      subtitle: `${data.pendingAssignments} pending`,
      icon: Calendar,
      iconColor: "text-teal-600 dark:text-teal-400",
      bgColor: "bg-teal-50 dark:bg-teal-950/30",
      borderColor: "border-teal-200 dark:border-teal-800",
    },
    {
      title: "Coverage Rate",
      value: `${data.coverageRate}%`,
      subtitle: "All shifts covered",
      icon: BarChart3,
      iconColor: data.coverageRate >= 95 ? "text-green-600 dark:text-green-400" : "text-amber-600 dark:text-amber-400",
      bgColor: data.coverageRate >= 95 ? "bg-green-50 dark:bg-green-950/30" : "bg-amber-50 dark:bg-amber-950/30",
      borderColor:
        data.coverageRate >= 95 ? "border-green-200 dark:border-green-800" : "border-amber-200 dark:border-amber-800",
    },
    {
      title: "Pending Assignments",
      value: data.pendingAssignments,
      subtitle: "Scheduled shifts",
      icon: Clock,
      iconColor: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-50 dark:bg-indigo-950/30",
      borderColor: "border-indigo-200 dark:border-indigo-800",
    },
    {
      title: "Alerts",
      value: data.alerts,
      subtitle: "Require attention",
      icon: AlertTriangle,
      iconColor: data.alerts > 0 ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400",
      bgColor: data.alerts > 0 ? "bg-red-50 dark:bg-red-950/30" : "bg-gray-50 dark:bg-gray-950/30",
      borderColor: data.alerts > 0 ? "border-red-200 dark:border-red-800" : "border-gray-200 dark:border-gray-800",
    },
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-muted rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className={`hover:shadow-lg transition-shadow ${stat.bgColor} ${stat.borderColor} border-2`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.iconColor}`}>{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
