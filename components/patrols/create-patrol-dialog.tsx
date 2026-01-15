"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface CreatePatrolDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function CreatePatrolDialog({ open, onOpenChange, onSuccess }: CreatePatrolDialogProps) {
  const [loading, setLoading] = useState(false)
  const { data: employees } = useSWR("/api/employees", fetcher)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      patrol_date: formData.get("patrol_date") as string,
      start_time: formData.get("start_time") as string,
      patrol_commander_id: Number.parseInt(formData.get("patrol_commander_id") as string),
      driver_id: formData.get("driver_id") ? Number.parseInt(formData.get("driver_id") as string) : null,
      vehicle_plate_number: formData.get("vehicle_plate_number") as string,
      patrol_contact: formData.get("patrol_contact") as string,
      comments: formData.get("comments") as string,
    }

    try {
      const response = await fetch("/api/patrols", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Failed to create patrol:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Schedule Patrol</DialogTitle>
          <DialogDescription>Create a new patrol operation</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patrol_date">Patrol Date</Label>
                <Input id="patrol_date" name="patrol_date" type="date" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="start_time">Start Time</Label>
                <Input id="start_time" name="start_time" type="time" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patrol_commander_id">Patrol Commander</Label>
                <Select name="patrol_commander_id" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select commander" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees?.map((emp: any) => (
                      <SelectItem key={emp.id} value={emp.id.toString()}>
                        {emp.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="driver_id">Driver</Label>
                <Select name="driver_id">
                  <SelectTrigger>
                    <SelectValue placeholder="Select driver (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees?.map((emp: any) => (
                      <SelectItem key={emp.id} value={emp.id.toString()}>
                        {emp.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle_plate_number">Vehicle Plate Number</Label>
                <Input id="vehicle_plate_number" name="vehicle_plate_number" placeholder="ABC-1234" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="patrol_contact">Contact Number</Label>
                <Input id="patrol_contact" name="patrol_contact" type="tel" placeholder="+1234567890" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comments">Comments</Label>
              <Textarea id="comments" name="comments" placeholder="Additional notes or instructions..." />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Schedule Patrol"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
