"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface Site {
  id: number
  site_code: string
  name: string
  address: string
  city: string
  state: string
  zip_code: string
  contact_person?: string
  contact_phone?: string
  contact_email?: string
  special_instructions?: string
  required_certifications: string[]
  status: "active" | "inactive" | "maintenance"
}

interface EditSiteDialogProps {
  site: Site
  children: React.ReactNode
  onUpdate: () => void
}

export function EditSiteDialog({ site, children, onUpdate }: EditSiteDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [certifications, setCertifications] = useState<string[]>(site.required_certifications || [])
  const [newCertification, setNewCertification] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const siteData = {
      site_code: formData.get("site_code"),
      name: formData.get("name"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip_code: formData.get("zip_code"),
      contact_person: formData.get("contact_person"),
      contact_phone: formData.get("contact_phone"),
      contact_email: formData.get("contact_email"),
      special_instructions: formData.get("special_instructions"),
      required_certifications: certifications,
      status: formData.get("status"),
    }

    try {
      const response = await fetch(`/api/sites/${site.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteData),
      })

      if (response.ok) {
        setOpen(false)
        onUpdate()
      } else {
        console.error("Failed to update site")
      }
    } catch (error) {
      console.error("Error updating site:", error)
    } finally {
      setLoading(false)
    }
  }

  const addCertification = () => {
    if (newCertification.trim() && !certifications.includes(newCertification.trim())) {
      setCertifications([...certifications, newCertification.trim()])
      setNewCertification("")
    }
  }

  const removeCertification = (cert: string) => {
    setCertifications(certifications.filter((c) => c !== cert))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Site</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="site_code">Site Code</Label>
              <Input id="site_code" name="site_code" defaultValue={site.site_code} required />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select name="status" defaultValue={site.status}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="name">Site Name</Label>
            <Input id="name" name="name" defaultValue={site.name} required />
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" defaultValue={site.address} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={site.city} required />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input id="state" name="state" defaultValue={site.state} required />
            </div>
            <div>
              <Label htmlFor="zip_code">ZIP Code</Label>
              <Input id="zip_code" name="zip_code" defaultValue={site.zip_code} required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact_person">Contact Person</Label>
              <Input id="contact_person" name="contact_person" defaultValue={site.contact_person || ""} />
            </div>
            <div>
              <Label htmlFor="contact_phone">Contact Phone</Label>
              <Input id="contact_phone" name="contact_phone" type="tel" defaultValue={site.contact_phone || ""} />
            </div>
          </div>

          <div>
            <Label htmlFor="contact_email">Contact Email</Label>
            <Input id="contact_email" name="contact_email" type="email" defaultValue={site.contact_email || ""} />
          </div>

          <div>
            <Label>Required Certifications</Label>
            <div className="flex gap-2 mt-1">
              <Input
                value={newCertification}
                onChange={(e) => setNewCertification(e.target.value)}
                placeholder="Add required certification"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCertification())}
              />
              <Button type="button" onClick={addCertification} variant="outline">
                Add
              </Button>
            </div>
            {certifications.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {certifications.map((cert) => (
                  <Badge key={cert} variant="secondary" className="gap-1">
                    {cert}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeCertification(cert)} />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="special_instructions">Special Instructions</Label>
            <Textarea
              id="special_instructions"
              name="special_instructions"
              defaultValue={site.special_instructions || ""}
              placeholder="Any special instructions or notes for this site..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Site"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
