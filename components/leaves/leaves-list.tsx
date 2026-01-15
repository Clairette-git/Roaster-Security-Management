"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus } from "lucide-react"
import { useState } from "react"
import useSWR from "swr"
import { RequestLeaveDialog } from "./request-leave-dialog"
import { ReviewLeaveDialog } from "./review-leave-dialog"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function LeavesList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showRequestDialog, setShowRequestDialog] = useState(false)
  const [selectedLeave, setSelectedLeave] = useState<any>(null)
  const [showReviewDialog, setShowReviewDialog] = useState(false)

  const {
    data: leaves,
    error,
    mutate,
  } = useSWR("/api/leaves", fetcher, {
    refreshInterval: 30000,
  })

  const filteredLeaves = leaves?.filter(
    (leave: any) =>
      leave.employee_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.leave_type?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleReview = (leave: any) => {
    setSelectedLeave(leave)
    setShowReviewDialog(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-600"
      case "rejected":
        return "bg-red-600"
      case "cancelled":
        return "bg-gray-600"
      default:
        return "bg-yellow-600"
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Leave Requests</CardTitle>
              <CardDescription>Review and manage employee leave applications</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search leaves..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button onClick={() => setShowRequestDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Request Leave
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-sm">Employee</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Start Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">End Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Days</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Reason</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves?.map((leave: any) => (
                  <tr key={leave.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{leave.employee_name}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="capitalize">
                        {leave.leave_type}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm">{new Date(leave.start_date).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-sm">{new Date(leave.end_date).toLocaleDateString()}</td>
                    <td className="py-3 px-4 font-medium">{leave.total_days}</td>
                    <td className="py-3 px-4 text-sm max-w-xs truncate">{leave.reason}</td>
                    <td className="py-3 px-4">
                      <Badge className={`capitalize ${getStatusColor(leave.status)}`}>{leave.status}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      {leave.status === "pending" && (
                        <Button size="sm" variant="outline" onClick={() => handleReview(leave)}>
                          Review
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <RequestLeaveDialog open={showRequestDialog} onOpenChange={setShowRequestDialog} onSuccess={() => mutate()} />

      {selectedLeave && (
        <ReviewLeaveDialog
          open={showReviewDialog}
          onOpenChange={setShowReviewDialog}
          leave={selectedLeave}
          onSuccess={() => {
            mutate()
            setSelectedLeave(null)
          }}
        />
      )}
    </>
  )
}
