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
import { Check, X, Calendar } from "lucide-react"

interface ReviewLeaveDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  leave: any
  onSuccess: () => void
}

export function ReviewLeaveDialog({ open, onOpenChange, leave, onSuccess }: ReviewLeaveDialogProps) {
  const [loading, setLoading] = useState(false)
  const [notes, setNotes] = useState("")

  const handleReview = async (status: "approved" | "rejected") => {
    setLoading(true)

    try {
      const response = await fetch(`/api/leaves/${leave.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
      }
    } catch (error) {
      console.error("Failed to review leave:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Review Leave Request</DialogTitle>
          <DialogDescription>Approve or reject this leave request</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Employee</Label>
              <p className="font-medium">{leave.employee_name}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Leave Type</Label>
              <Badge variant="outline" className="capitalize mt-1">
                {leave.leave_type}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Start Date</Label>
              <div className="flex items-center gap-1 mt-1">
                <Calendar className="h-3 w-3 text-muted-foreground" />
                <p className="font-medium">{new Date(leave.start_date).toLocaleDateString()}</p>
              </div>
            </div>
            <div>
              <Label className="text-muted-foreground">End Date</Label>
              <div className="flex items-center gap-1 mt-1">
                <Calendar className="h-3 w-3 text-muted-foreground" />
                <p className="font-medium">{new Date(leave.end_date).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div>
            <Label className="text-muted-foreground">Total Days</Label>
            <p className="font-semibold text-lg text-primary">{leave.total_days} days</p>
          </div>

          <div>
            <Label className="text-muted-foreground">Reason</Label>
            <p className="mt-1">{leave.reason}</p>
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
