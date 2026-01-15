"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Camera } from "lucide-react"

interface CreateIncidentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  categories: any[]
  sites: any[]
  employees: any[]
  onIncidentCreated: () => void
}

export function CreateIncidentDialog({
  open,
  onOpenChange,
  categories,
  sites,
  employees,
  onIncidentCreated,
}: CreateIncidentDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    priority: "medium",
    site_id: "",
    location_details: "",
    incident_time: "",
    witnesses: "",
    actions_taken: "",
    follow_up_required: false,
    client_notified: false,
    police_notified: false,
    assigned_to: "",
  })
  const [attachments, setAttachments] = useState<File[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        ...formData,
        category_id: Number.parseInt(formData.category_id),
        site_id: Number.parseInt(formData.site_id),
        incident_time: new Date(formData.incident_time).toISOString(),
        reported_by: 1, // This would come from authentication
        gps_latitude: null, // Would be captured from device
        gps_longitude: null,
        assigned_to: formData.assigned_to ? Number.parseInt(formData.assigned_to) : null,
      }

      const response = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        const incident = await response.json()

        // Upload attachments if any
        if (attachments.length > 0) {
          await uploadAttachments(incident.id)
        }

        onIncidentCreated()
        onOpenChange(false)
        resetForm()
      }
    } catch (error) {
      console.error("Error creating incident:", error)
    } finally {
      setLoading(false)
    }
  }

  const uploadAttachments = async (incidentId: number) => {
    for (const file of attachments) {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("incident_id", incidentId.toString())

      try {
        await fetch("/api/incident-attachments", {
          method: "POST",
          body: formData,
        })
      } catch (error) {
        console.error("Error uploading attachment:", error)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category_id: "",
      priority: "medium",
      site_id: "",
      location_details: "",
      incident_time: "",
      witnesses: "",
      actions_taken: "",
      follow_up_required: false,
      client_notified: false,
      police_notified: false,
      assigned_to: "",
    })
    setAttachments([])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(Array.from(e.target.files))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Report New Incident</DialogTitle>
          <DialogDescription>Create a detailed incident report with photos and documentation.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Incident Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Brief description of incident"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category_id">Category</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData({ ...formData, category_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="site_id">Site</Label>
              <Select value={formData.site_id} onValueChange={(value) => setFormData({ ...formData, site_id: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select site" />
                </SelectTrigger>
                <SelectContent>
                  {sites.map((site) => (
                    <SelectItem key={site.id} value={site.id.toString()}>
                      {site.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned_to">Assign To (Optional)</Label>
              <Select
                value={formData.assigned_to}
                onValueChange={(value) => setFormData({ ...formData, assigned_to: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select employee" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((employee) => (
                    <SelectItem key={employee.id} value={employee.id.toString()}>
                      {employee.first_name} {employee.last_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incident_time">Incident Time</Label>
              <Input
                id="incident_time"
                type="datetime-local"
                value={formData.incident_time}
                onChange={(e) => setFormData({ ...formData, incident_time: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location_details">Specific Location</Label>
              <Input
                id="location_details"
                value={formData.location_details}
                onChange={(e) => setFormData({ ...formData, location_details: e.target.value })}
                placeholder="e.g., Building A, 2nd floor"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Detailed Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide a detailed description of what happened"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="actions_taken">Actions Taken</Label>
            <Textarea
              id="actions_taken"
              value={formData.actions_taken}
              onChange={(e) => setFormData({ ...formData, actions_taken: e.target.value })}
              placeholder="Describe any immediate actions taken"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="witnesses">Witnesses</Label>
            <Textarea
              id="witnesses"
              value={formData.witnesses}
              onChange={(e) => setFormData({ ...formData, witnesses: e.target.value })}
              placeholder="Names and contact information of witnesses"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="attachments">Photos/Videos</Label>
            <div className="flex items-center gap-2">
              <Input
                id="attachments"
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="flex-1"
              />
              <Button type="button" variant="outline" size="sm">
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            {attachments.length > 0 && (
              <div className="text-sm text-muted-foreground">{attachments.length} file(s) selected</div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="follow_up_required"
                checked={formData.follow_up_required}
                onCheckedChange={(checked) => setFormData({ ...formData, follow_up_required: checked })}
              />
              <Label htmlFor="follow_up_required" className="text-sm">
                Follow-up required
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="client_notified"
                checked={formData.client_notified}
                onCheckedChange={(checked) => setFormData({ ...formData, client_notified: checked })}
              />
              <Label htmlFor="client_notified" className="text-sm">
                Client notified
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="police_notified"
                checked={formData.police_notified}
                onCheckedChange={(checked) => setFormData({ ...formData, police_notified: checked })}
              />
              <Label htmlFor="police_notified" className="text-sm">
                Police notified
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Incident"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
