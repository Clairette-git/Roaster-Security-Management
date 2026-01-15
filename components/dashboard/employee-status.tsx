"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

interface StatusData {
  name: string
  value: number
  color: string
  [key: string]: string | number
}

export function EmployeeStatus() {
  const [statusData, setStatusData] = useState<StatusData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEmployeeStatus()
  }, [])

  const fetchEmployeeStatus = async () => {
    try {
      const response = await fetch("/api/employees")
      if (response.ok) {
        const employees = await response.json()

        const statusCounts = employees.reduce((acc: any, emp: any) => {
          acc[emp.status] = (acc[emp.status] || 0) + 1
          return acc
        }, {})

        const data: StatusData[] = [
          { name: "Active", value: statusCounts.active || 0, color: "#06b6d4" }, // cyan-500 - brighter
          { name: "On Leave", value: statusCounts.on_leave || 0, color: "#14b8a6" }, // teal-500 - brighter
          { name: "Inactive", value: statusCounts.inactive || 0, color: "#94a3b8" }, // slate-400 - lighter
        ].filter((item) => item.value > 0)

        setStatusData(data)
      }
    } catch (error) {
      console.error("Failed to fetch employee status:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted animate-pulse rounded"></div>
        </CardContent>
      </Card>
    )
  }

  if (statusData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground">No employee data available</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Status Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(props) => `${props.name} ${((Number(props.percent) ?? 0) * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={2}
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
