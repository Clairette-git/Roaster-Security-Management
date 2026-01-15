"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"

interface Site {
  id: number
  name: string
  site_code: string
}

interface AddShiftDialogProps {
  children: React.ReactNode
}

const dayOptions = [
  { value: 0, label: "Sunday" },
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
]

export function AddShiftDialog({ children }: AddShiftDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sites, setSites] = useState<Site[]>([])
  const [selectedDays, setSelectedDays] = useState<number[]>([])

  useEffect(() => {
    if (open) {
      fetchSites()
    }
  }, [open])

  const fetchSites = async () => {
    try {
      const response = await fetch("/api/sites")
      if (response.ok) {
        const data = await response.json()
        setSites(data)
      }
    } catch (error) {
      console.error("Failed to fetch sites:", error)
    }
  }

  const handleDayChange = (day: number, checked: boolean) => {
    if (checked) {
      setSelectedDays([...selectedDays, day])
    } else {
      setSelectedDays(selectedDays.filter((d) => d !== day))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const shiftData = {
      site_id: Number.parseInt(formData.get("site_id") as string),
      shift_name: formData.get("shift_name"),
      start_time: formData.get("start_time"),
      end_time: formData.get("end_time"),
      days_of_week: selectedDays,
      required_guards: Number.parseInt(formData.get("required_guards") as string),
      hourly_rate: Number.parseFloat(formData.get("hourly_rate") as string),
      special_requirements: formData.get("special_requirements"),
    }

    try {
      const response = await fetch("/api/shifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shiftData),
      })

      if (response.ok) {
        setOpen(false)
        setSelectedDays([])
        window.location.reload()
      } else {
        console.error("Failed to add shift")
      }
    } catch (error) {
      console.error("Error adding shift:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Shift</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="shift_name">Shift Name</Label>
              <Input id="shift_name" name="shift_name" placeholder="e.g., Morning Security" required />
            </div>
            <div>
              <Label htmlFor="site_id">Site</Label>
              <Select name="site_id" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select site" />
                </SelectTrigger>
                <SelectContent>
                  {sites.map((site) => (
                    <SelectItem key={site.id} value={site.id.toString()}>
                      {site.name} ({site.site_code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start_time">Start Time</Label>
              <Input id="start_time" name="start_time" type="time" required />
            </div>
            <div>
              <Label htmlFor="end_time">End Time</Label>
              <Input id="end_time" name="end_time" type="time" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="required_guards">Required Guards</Label>
              <Input id="required_guards" name="required_guards" type="number" min="1" defaultValue="1" required />
            </div>
            <div>
              <Label htmlFor="hourly_rate">Hourly Rate ($)</Label>
              <Input id="hourly_rate" name="hourly_rate" type="number" step="0.01" min="0" />
            </div>
          </div>

          <div>
            <Label>Days of Week</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
              {dayOptions.map((day) => (
                <div key={day.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`day-${day.value}`}
                    checked={selectedDays.includes(day.value)}
                    onCheckedChange={(checked) => handleDayChange(day.value, checked as boolean)}
                  />
                  <Label htmlFor={`day-${day.value}`} className="text-sm">
                    {day.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="special_requirements">Special Requirements</Label>
            <Textarea
              id="special_requirements"
              name="special_requirements"
              placeholder="Any special requirements or notes for this shift..."
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || selectedDays.length === 0}>
              {loading ? "Adding..." : "Add Shift"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
