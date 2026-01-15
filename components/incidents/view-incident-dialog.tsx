"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, User, AlertTriangle, FileText, Send, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ViewIncidentDialogProps {
  incident: any
  open: boolean
  onOpenChange: (open: boolean) => void
  categories: any[]
  sites: any[]
  employees: any[]
}

export function ViewIncidentDialog({ incident, open, onOpenChange }: ViewIncidentDialogProps) {
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open && incident) {
      fetchComments()
    }
  }, [open, incident])

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/incidents/${incident.id}/comments`)
      const data = await response.json()
      setComments(data)
    } catch (error) {
      console.error("Failed to fetch comments:", error)
    }
  }

  const handleAddComment = async () => {
    if (!newComment.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`/api/incidents/${incident.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee_id: 1, // In real app, get from auth context
          comment: newComment,
        }),
      })

      if (response.ok) {
        setNewComment("")
        fetchComments()
      }
    } catch (error) {
      console.error("Failed to add comment:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitReport = async () => {
    setSubmitting(true)
    try {
      const response = await fetch(`/api/incidents/${incident.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submitted_to: "operations@security.com", // Operations Manager email
        }),
      })

      if (response.ok) {
        alert("Incident report submitted successfully to Operations Manager")
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Failed to submit report:", error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>{incident.title}</DialogTitle>
              <DialogDescription>Incident #{incident.incident_number}</DialogDescription>
            </div>
            <div className="flex gap-2">
              <Badge
                className={
                  incident.priority === "critical"
                    ? "bg-red-600"
                    : incident.priority === "high"
                      ? "bg-orange-600"
                      : "bg-blue-600"
                }
              >
                {incident.priority}
              </Badge>
              <Badge variant="outline">{incident.status}</Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Site</p>
                <p className="font-medium">{incident.site_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Incident Time</p>
                <p className="font-medium">{new Date(incident.incident_time).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Reported By</p>
                <p className="font-medium">{incident.reported_by_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Category</p>
                <p className="font-medium">{incident.category_name}</p>
              </div>
            </div>
          </div>

          {incident.location && (
            <div>
              <Label className="text-muted-foreground">Specific Location</Label>
              <p className="mt-1">{incident.location}</p>
            </div>
          )}

          {incident.victim_name && (
            <div>
              <Label className="text-muted-foreground">Victim/Affected Person</Label>
              <p className="mt-1">{incident.victim_name}</p>
            </div>
          )}

          <div>
            <Label className="text-muted-foreground">Description</Label>
            <p className="mt-1 text-sm">{incident.description}</p>
          </div>

          {incident.action_taken && (
            <div>
              <Label className="text-muted-foreground">Action Taken</Label>
              <p className="mt-1 text-sm">{incident.action_taken}</p>
            </div>
          )}

          {incident.notified_to && (
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Roster Manager Notified</p>
                  <p className="text-xs text-muted-foreground">
                    {incident.notified_at ? new Date(incident.notified_at).toLocaleString() : "Pending"}
                  </p>
                </div>
              </div>
            </div>
          )}

          <Separator />

          <div>
            <Label className="text-lg font-semibold">Comments & Updates</Label>
            <div className="mt-3 space-y-3">
              {comments.map((comment: any) => (
                <Card key={comment.id}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-sm">{comment.employee_name}</p>
                      <p className="text-xs text-muted-foreground">{new Date(comment.created_at).toLocaleString()}</p>
                    </div>
                    <p className="text-sm">{comment.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="new-comment">Add Comment</Label>
              <Textarea
                id="new-comment"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add your comment or update..."
                rows={3}
              />
              <Button onClick={handleAddComment} disabled={loading || !newComment.trim()} size="sm">
                <Send className="h-3 w-3 mr-2" />
                Add Comment
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleSubmitReport} disabled={submitting} className="bg-primary">
            <FileText className="h-4 w-4 mr-2" />
            {submitting ? "Submitting..." : "Submit to Operations Manager"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
