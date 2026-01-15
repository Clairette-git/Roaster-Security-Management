"use client"

import type React from "react"

import { useState, useEffect } from "react"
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

interface Checkpoint {
  id: number
  site_id: number
  name: string
  description: string
  checkpoint_type: string
  qr_code?: string
  nfc_tag_id?: string
  gps_latitude?: number
  gps_longitude?: number
  gps_radius?: number
  is_required: boolean
}

interface EditCheckpointDialogProps {
  checkpoint: Checkpoint
  open: boolean
  onOpenChange: (open: boolean) => void
  sites: Array<{ id: number; name: string; address: string }>
  onCheckpointUpdated: () => void
}

export function EditCheckpointDialog({
  checkpoint,
  open,
  onOpenChange,
  sites,
  onCheckpointUpdated,
}: EditCheckpointDialogProps) {
  const [formData, setFormData] = useState({
    site_id: "",
    name: "",
    description: "",
    checkpoint_type: "qr_code",
    qr_code: "",
    nfc_tag_id: "",
    gps_latitude: "",
    gps_longitude: "",
    gps_radius: "50",
    is_required: true,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (checkpoint) {
      setFormData({
        site_id: checkpoint.site_id.toString(),
        name: checkpoint.name,
        description: checkpoint.description || "",
        checkpoint_type: checkpoint.checkpoint_type,
        qr_code: checkpoint.qr_code || "",
        nfc_tag_id: checkpoint.nfc_tag_id || "",
        gps_latitude: checkpoint.gps_latitude?.toString() || "",
        gps_longitude: checkpoint.gps_longitude?.toString() || "",
        gps_radius: checkpoint.gps_radius?.toString() || "50",
        is_required: checkpoint.is_required,
      })
    }
  }, [checkpoint])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        ...formData,
        site_id: Number.parseInt(formData.site_id),
        gps_latitude: formData.gps_latitude ? Number.parseFloat(formData.gps_latitude) : null,
        gps_longitude: formData.gps_longitude ? Number.parseFloat(formData.gps_longitude) : null,
        gps_radius: Number.parseInt(formData.gps_radius),
      }

      const response = await fetch(`/api/checkpoints/${checkpoint.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        onCheckpointUpdated()
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Error updating checkpoint:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Checkpoint</DialogTitle>
          <DialogDescription>Update the checkpoint verification settings.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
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
              <Label htmlFor="checkpoint_type">Type</Label>
              <Select
                value={formData.checkpoint_type}
                onValueChange={(value) => setFormData({ ...formData, checkpoint_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="qr_code">QR Code</SelectItem>
                  <SelectItem value="nfc">NFC Tag</SelectItem>
                  <SelectItem value="gps">GPS Location</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Checkpoint Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Main Entrance, Parking Lot A"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of the checkpoint location"
              rows={2}
            />
          </div>

          {formData.checkpoint_type === "qr_code" && (
            <div className="space-y-2">
              <Label htmlFor="qr_code">QR Code Data (Optional)</Label>
              <Input
                id="qr_code"
                value={formData.qr_code}
                onChange={(e) => setFormData({ ...formData, qr_code: e.target.value })}
                placeholder="Custom QR code data"
              />
            </div>
          )}

          {formData.checkpoint_type === "nfc" && (
            <div className="space-y-2">
              <Label htmlFor="nfc_tag_id">NFC Tag ID</Label>
              <Input
                id="nfc_tag_id"
                value={formData.nfc_tag_id}
                onChange={(e) => setFormData({ ...formData, nfc_tag_id: e.target.value })}
                placeholder="NFC tag identifier"
                required
              />
            </div>
          )}

          {formData.checkpoint_type === "gps" && (
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gps_latitude">Latitude</Label>
                <Input
                  id="gps_latitude"
                  type="number"
                  step="any"
                  value={formData.gps_latitude}
                  onChange={(e) => setFormData({ ...formData, gps_latitude: e.target.value })}
                  placeholder="40.7128"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gps_longitude">Longitude</Label>
                <Input
                  id="gps_longitude"
                  type="number"
                  step="any"
                  value={formData.gps_longitude}
                  onChange={(e) => setFormData({ ...formData, gps_longitude: e.target.value })}
                  placeholder="-74.0060"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gps_radius">Radius (m)</Label>
                <Input
                  id="gps_radius"
                  type="number"
                  value={formData.gps_radius}
                  onChange={(e) => setFormData({ ...formData, gps_radius: e.target.value })}
                  placeholder="50"
                />
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Switch
              id="is_required"
              checked={formData.is_required}
              onCheckedChange={(checked) => setFormData({ ...formData, is_required: checked })}
            />
            <Label htmlFor="is_required">Required checkpoint</Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Checkpoint"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
