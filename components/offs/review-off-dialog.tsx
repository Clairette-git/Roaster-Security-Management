"use client"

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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"

interface ReviewOffDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  off: any
  onSuccess: () => void
}

export function ReviewOffDialog({ open, onOpenChange, off, onSuccess }: ReviewOffDialogProps) {
  const [loading, setLoading] = useState(false)
  const [notes, setNotes] = useState("")

  const handleReview = async (status: "approved" | "rejected") => {
    setLoading(true)

    try {
      const response = await fetch(`/api/offs/${off.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Failed to review off:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Review Time Off Request</DialogTitle>
          <DialogDescription>Approve or reject this time off request</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Employee</Label>
              <p className="font-medium">{off.employee_name}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Date</Label>
              <p className="font-medium">{new Date(off.off_date).toLocaleDateString()}</p>
            </div>
          </div>

          <div>
            <Label className="text-muted-foreground">Type</Label>
            <Badge variant="outline" className="capitalize mt-1">
              {off.off_type}
            </Badge>
          </div>

          <div>
            <Label className="text-muted-foreground">Reason</Label>
            <p className="mt-1">{off.reason}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Review Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about your decision..."
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={() => handleReview("rejected")} disabled={loading}>
            <X className="h-4 w-4 mr-2" />
            Reject
          </Button>
          <Button
            type="button"
            onClick={() => handleReview("approved")}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700"
          >
            <Check className="h-4 w-4 mr-2" />
            Approve
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
