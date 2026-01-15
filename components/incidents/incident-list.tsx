"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Eye, MapPin, Clock, User, AlertTriangle } from "lucide-react"
import { ViewIncidentDialog } from "./view-incident-dialog"
import { EditIncidentDialog } from "./edit-incident-dialog"

interface Incident {
  id: number
  incident_number: string
  title: string
  description: string
  priority: string
  status: string
  incident_time: string
  reported_time: string
  site_name: string
  reported_by_name: string
  category_name: string
  category_color: string
}

interface IncidentListProps {
  incidents: Incident[]
  categories: any[]
  sites: any[]
  employees: any[]
  onIncidentUpdated: () => void
}

export function IncidentList({ incidents, categories, sites, employees, onIncidentUpdated }: IncidentListProps) {
  const [viewingIncident, setViewingIncident] = useState<Incident | null>(null)
  const [editingIncident, setEditingIncident] = useState<Incident | null>(null)

  const getPriorityBadge = (priority: string) => {
    const variants = {
      low: "secondary",
      medium: "default",
      high: "destructive",
      critical: "destructive",
    } as const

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

    return (
      <Badge className={colors[status as keyof typeof colors] || colors.open}>
        {status.replace("_", " ").toUpperCase()}
      </Badge>
    )
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  if (incidents.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No incidents found. Create your first incident report to get started.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {incidents.map((incident) => (
        <Card key={incident.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{incident.title}</h3>
                  <Badge variant="outline" className="text-xs">
                    {incident.incident_number}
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
                    {formatDateTime(incident.incident_time)}
                  </div>
                  <div className="flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    {incident.category_name}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button variant="outline" size="sm" onClick={() => setViewingIncident(incident)}>
                  <Eye className="h-3 w-3" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setEditingIncident(incident)}>
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {viewingIncident && (
        <ViewIncidentDialog
          incident={viewingIncident}
          open={!!viewingIncident}
          onOpenChange={(open) => !open && setViewingIncident(null)}
          categories={categories}
          sites={sites}
          employees={employees}
        />
      )}

      {editingIncident && (
        <EditIncidentDialog
          incident={editingIncident}
          open={!!editingIncident}
          onOpenChange={(open) => !open && setEditingIncident(null)}
          categories={categories}
          sites={sites}
          employees={employees}
          onIncidentUpdated={onIncidentUpdated}
        />
      )}
    </div>
  )
}
