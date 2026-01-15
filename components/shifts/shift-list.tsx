"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EditShiftDialog } from "./edit-shift-dialog"
import { Search, Clock, MapPin, Users, DollarSign } from "lucide-react"

interface Shift {
  id: number
  site_id: number
  site_name: string
  shift_name: string
  start_time: string
  end_time: string
  days_of_week: number[]
  required_guards: number
  hourly_rate: number
  special_requirements?: string
  status: "active" | "inactive" | "temporary"
}

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export function ShiftList() {
  const [shifts, setShifts] = useState<Shift[]>([])
  const [filteredShifts, setFilteredShifts] = useState<Shift[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [siteFilter, setSiteFilter] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchShifts()
  }, [])

  useEffect(() => {
    filterShifts()
  }, [shifts, searchTerm, statusFilter, siteFilter])

  const fetchShifts = async () => {
    try {
      const response = await fetch("/api/shifts")
      if (response.ok) {
        const data = await response.json()
        setShifts(data)
      }
    } catch (error) {
      console.error("Failed to fetch shifts:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterShifts = () => {
    let filtered = shifts

    if (searchTerm) {
      filtered = filtered.filter(
        (shift) =>
          shift.shift_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          shift.site_name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((shift) => shift.status === statusFilter)
    }

    if (siteFilter !== "all") {
      filtered = filtered.filter((shift) => shift.site_id.toString() === siteFilter)
    }

    setFilteredShifts(filtered)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-secondary text-secondary-foreground"
      case "inactive":
        return "bg-destructive text-destructive-foreground"
      case "temporary":
        return "bg-accent text-accent-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDays = (days: number[]) => {
    return days.map((day) => dayNames[day]).join(", ")
  }

  const uniqueSites = [...new Set(shifts.map((shift) => ({ id: shift.site_id, name: shift.site_name })))]

  if (loading) {
    return <div className="text-center py-8">Loading shifts...</div>
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Shifts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by shift name or site..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="temporary">Temporary</SelectItem>
              </SelectContent>
            </Select>
            <Select value={siteFilter} onValueChange={setSiteFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by site" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sites</SelectItem>
                {uniqueSites.map((site) => (
                  <SelectItem key={site.id} value={site.id.toString()}>
                    {site.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Shift Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredShifts.map((shift) => (
          <Card key={shift.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{shift.shift_name}</CardTitle>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3" />
                    {shift.site_name}
                  </p>
                </div>
                <Badge className={getStatusColor(shift.status)}>{shift.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {formatTime(shift.start_time)} - {formatTime(shift.end_time)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {shift.required_guards} guard{shift.required_guards !== 1 ? "s" : ""} required
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span>${shift.hourly_rate}/hour</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-1">Schedule</p>
                <Badge variant="outline" className="text-xs">
                  {formatDays(shift.days_of_week)}
                </Badge>
              </div>

              {shift.special_requirements && (
                <div>
                  <p className="text-sm font-medium mb-1">Special Requirements</p>
                  <p className="text-xs text-muted-foreground">{shift.special_requirements}</p>
                </div>
              )}

              <div className="pt-2">
                <EditShiftDialog shift={shift} onUpdate={fetchShifts}>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Edit Shift
                  </Button>
                </EditShiftDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredShifts.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No shifts found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
