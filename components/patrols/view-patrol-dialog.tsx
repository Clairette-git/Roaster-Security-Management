"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, User, Car, Phone, MapPin, FileText, Mail } from "lucide-react"

interface ViewPatrolDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  patrol: any
  onSuccess: () => void
}

export function ViewPatrolDialog({ open, onOpenChange, patrol, onSuccess }: ViewPatrolDialogProps) {
  const [visitedSites, setVisitedSites] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open && patrol) {
      fetchVisitedSites()
    }
  }, [open, patrol])

  const fetchVisitedSites = async () => {
    try {
      const response = await fetch(`/api/patrols/${patrol.id}/sites`)
      const data = await response.json()
      setVisitedSites(data)
    } catch (error) {
      console.error("Failed to fetch visited sites:", error)
    }
  }

  const handleSubmitReport = async () => {
    setSubmitting(true)
    try {
      const response = await fetch(`/api/patrols/${patrol.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submitted_to: "operations@security.com", // Operations Manager email
        }),
      })

      if (response.ok) {
        alert("Patrol report submitted successfully to Operations Manager")
        onSuccess()
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Failed to submit report:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-600"
      case "in-progress":
        return "bg-yellow-600"
      case "cancelled":
        return "bg-red-600"
      default:
        return "bg-blue-600"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Patrol Details</DialogTitle>
              <DialogDescription>{patrol.patrol_number}</DialogDescription>
            </div>
            <Badge className={`capitalize ${getStatusColor(patrol.status)}`}>{patrol.status}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Date</p>
                <p className="font-medium">{new Date(patrol.patrol_date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Time</p>
                <p className="font-medium">
                  {patrol.start_time} - {patrol.end_time || "Ongoing"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Patrol Commander</p>
                <p className="font-medium">{patrol.patrol_commander_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Driver</p>
                <p className="font-medium">{patrol.driver_name || "N/A"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Car className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Vehicle Plate</p>
                <p className="font-medium font-mono">{patrol.vehicle_plate_number}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Contact</p>
                <p className="font-medium">{patrol.patrol_contact}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <Label className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Visited Sites
            </Label>
            <div className="mt-3 space-y-2">
              {visitedSites.length > 0 ? (
                visitedSites.map((site: any) => (
                  <Card key={site.id}>
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{site.site_name}</p>
                          <p className="text-sm text-muted-foreground">
                            {site.visit_time ? new Date(site.visit_time).toLocaleString() : "Not visited yet"}
                          </p>
                          {site.notes && <p className="text-sm mt-1">{site.notes}</p>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No sites visited yet</p>
              )}
            </div>
          </div>

          {patrol.incidents_observed && (
            <div>
              <Label className="text-muted-foreground">Incidents Observed</Label>
              <p className="mt-1 text-sm">{patrol.incidents_observed}</p>
            </div>
          )}

          {patrol.comments && (
            <div>
              <Label className="text-muted-foreground">Comments</Label>
              <p className="mt-1 text-sm">{patrol.comments}</p>
            </div>
          )}

          {patrol.submitted_to && (
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Report Submitted</p>
                  <p className="text-xs text-muted-foreground">
                    Sent to {patrol.submitted_to} on {new Date(patrol.submitted_at).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {!patrol.submitted_to && patrol.status === "completed" && (
            <Button onClick={handleSubmitReport} disabled={submitting} className="bg-primary">
              <FileText className="h-4 w-4 mr-2" />
              {submitting ? "Submitting..." : "Submit to Operations Manager"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
