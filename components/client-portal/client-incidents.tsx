"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Clock, MapPin, User, Search, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ClientIncidentsProps {
  incidents: any[]
}

export function ClientIncidents({ incidents }: ClientIncidentsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const filteredIncidents = incidents.filter((incident: any) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter
    const matchesPriority = priorityFilter === "all" || incident.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "text-green-700 bg-green-100",
      medium: "text-blue-700 bg-blue-100",
      high: "text-orange-700 bg-orange-100",
      critical: "text-red-700 bg-red-100",
    } as const

    return <Badge className={colors[priority as keyof typeof colors] || colors.medium}>{priority.toUpperCase()}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      open: "text-orange-700 bg-orange-100",
      investigating: "text-blue-700 bg-blue-100",
      resolved: "text-green-700 bg-green-100",
      closed: "text-gray-700 bg-gray-100",
    } as const

    return <Badge className={colors[status as keyof typeof colors] || colors.open}>{status.toUpperCase()}</Badge>
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleString()
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search incidents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="investigating">Investigating</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredIncidents.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">No incidents found matching your criteria.</div>
      ) : (
        <div className="space-y-4">
          {filteredIncidents.map((incident: any) => (
            <Card key={incident.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <h3 className="font-semibold text-foreground">{incident.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        #{incident.incident_number}
                      </Badge>
                      {getPriorityBadge(incident.priority)}
                      {getStatusBadge(incident.status)}
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{incident.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {incident.site_name}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {incident.reported_by_name}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatTime(incident.incident_time)}
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        {incident.category_name}
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                    <Eye className="h-3 w-3" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
