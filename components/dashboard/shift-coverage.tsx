"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CoverageData {
  day: string
  covered: number
  total: number
  percentage: number
}

export function ShiftCoverage() {
  const [coverageData, setCoverageData] = useState<CoverageData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCoverageData()
  }, [])

  const fetchCoverageData = async () => {
    try {
      // Mock data - in a real app, this would calculate actual coverage
      const mockData: CoverageData[] = [
        { day: "Mon", covered: 12, total: 12, percentage: 100 },
        { day: "Tue", covered: 11, total: 12, percentage: 92 },
        { day: "Wed", covered: 12, total: 12, percentage: 100 },
        { day: "Thu", covered: 10, total: 12, percentage: 83 },
        { day: "Fri", covered: 12, total: 12, percentage: 100 },
        { day: "Sat", covered: 8, total: 10, percentage: 80 },
        { day: "Sun", covered: 7, total: 8, percentage: 88 },
      ]

      setCoverageData(mockData)
    } catch (error) {
      console.error("Failed to fetch coverage data:", error)
    } finally {
      setLoading(false)
    }
  }

  const averageCoverage =
    coverageData.length > 0
      ? Math.round(coverageData.reduce((sum, day) => sum + day.percentage, 0) / coverageData.length)
      : 0

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Weekly Shift Coverage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-muted animate-pulse rounded"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Weekly Shift Coverage</CardTitle>
          <Badge
            variant={averageCoverage >= 95 ? "default" : "secondary"}
            className="bg-secondary text-secondary-foreground"
          >
            {averageCoverage}% Average
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={coverageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip
              formatter={(value, name) => [
                name === "covered" ? `${value} covered` : `${value} total`,
                name === "covered" ? "Covered Shifts" : "Total Shifts",
              ]}
            />
            <Bar dataKey="total" fill="hsl(var(--muted))" name="total" />
            <Bar dataKey="covered" fill="hsl(var(--primary))" name="covered" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
