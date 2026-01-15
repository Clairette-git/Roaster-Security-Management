"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreateAssignmentDialog } from "./create-assignment-dialog"
import { Calendar, Clock, MapPin, Plus, Search } from "lucide-react"

interface Assignment {
  id: number
  employee_id: number
  employee_name: string
  shift_id: number
  shift_name: string
  site_name: string
  assignment_date: string
  start_time: string
  end_time: string
  status: "scheduled" | "completed" | "no_show" | "cancelled"
  check_in_time?: string
  check_out_time?: string
  notes?: string
}

export function AssignmentManager() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [filteredAssignments, setFilteredAssignments] = useState<Assignment[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAssignments()
  }, [])

  useEffect(() => {
    filterAssignments()
  }, [assignments, searchTerm, statusFilter, dateFilter])

  const fetchAssignments = async () => {
    try {
      const response = await fetch("/api/assignments")
      if (response.ok) {
        const data = await response.json()
        setAssignments(data)
      }
    } catch (error) {
      console.error("Failed to fetch assignments:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterAssignments = () => {
    let filtered = assignments

    if (searchTerm) {
      filtered = filtered.filter(
        (assignment) =>
          assignment.employee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          assignment.shift_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          assignment.site_name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((assignment) => assignment.status === statusFilter)
    }

    if (dateFilter) {
      filtered = filtered.filter((assignment) => assignment.assignment_date === dateFilter)
    }

    setFilteredAssignments(filtered)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-secondary text-secondary-foreground"
      case "completed":
        return "bg-accent text-accent-foreground"
      case "no_show":
        return "bg-destructive text-destructive-foreground"
      case "cancelled":
        return "bg-muted text-muted-foreground"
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

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString()
  }

  const updateAssignmentStatus = async (assignmentId: number, status: string) => {
    try {
      const response = await fetch(`/api/assignments/${assignmentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        fetchAssignments()
      }
    } catch (error) {
      console.error("Failed to update assignment:", error)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading assignments...</div>
  }

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filter Assignments</CardTitle>
            <CreateAssignmentDialog onUpdate={fetchAssignments}>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Assignment
              </Button>
            </CreateAssignmentDialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by employee, shift, or site..."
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
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="no_show">No Show</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full md:w-48"
            />
          </div>
        </CardContent>
      </Card>

      {/* Assignment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment) => (
          <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{assignment.employee_name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{assignment.shift_name}</p>
                </div>
                <Badge className={getStatusColor(assignment.status)}>{assignment.status.replace("_", " ")}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{assignment.site_name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{formatDate(assignment.assignment_date)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {formatTime(assignment.start_time)} - {formatTime(assignment.end_time)}
                  </span>
                </div>
              </div>

              {assignment.check_in_time && (
                <div className="text-sm">
                  <span className="font-medium">Check-in: </span>
                  <span>{new Date(assignment.check_in_time).toLocaleTimeString()}</span>
                </div>
              )}

              {assignment.check_out_time && (
                <div className="text-sm">
                  <span className="font-medium">Check-out: </span>
                  <span>{new Date(assignment.check_out_time).toLocaleTimeString()}</span>
                </div>
              )}

              {assignment.notes && (
                <div>
                  <p className="text-sm font-medium mb-1">Notes</p>
                  <p className="text-xs text-muted-foreground">{assignment.notes}</p>
                </div>
              )}

              {assignment.status === "scheduled" && (
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => updateAssignmentStatus(assignment.id, "completed")}
                  >
                    Mark Complete
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => updateAssignmentStatus(assignment.id, "no_show")}
                  >
                    No Show
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No assignments found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
