"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Calendar } from "lucide-react"
import { useState } from "react"
import useSWR from "swr"
import { RequestOffDialog } from "./request-off-dialog"
import { ReviewOffDialog } from "./review-off-dialog"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function OffsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showRequestDialog, setShowRequestDialog] = useState(false)
  const [selectedOff, setSelectedOff] = useState<any>(null)
  const [showReviewDialog, setShowReviewDialog] = useState(false)

  const {
    data: offs,
    error,
    mutate,
  } = useSWR("/api/offs", fetcher, {
    refreshInterval: 30000,
  })

  const filteredOffs = offs?.filter(
    (off: any) =>
      off.employee_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      off.off_type?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleReview = (off: any) => {
    setSelectedOff(off)
    setShowReviewDialog(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-600"
      case "rejected":
        return "bg-red-600"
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
              <CardTitle>Time Off Requests</CardTitle>
              <CardDescription>Review and manage employee offs</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search offs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button onClick={() => setShowRequestDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Request Off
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
                  <th className="text-left py-3 px-4 font-semibold text-sm">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Reason</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Requested</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOffs?.map((off: any) => (
                  <tr key={off.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{off.employee_name}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        {new Date(off.off_date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="capitalize">
                        {off.off_type}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm max-w-xs truncate">{off.reason}</td>
                    <td className="py-3 px-4">
                      <Badge className={`capitalize ${getStatusColor(off.status)}`}>{off.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {new Date(off.requested_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      {off.status === "pending" && (
                        <Button size="sm" variant="outline" onClick={() => handleReview(off)}>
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

      <RequestOffDialog open={showRequestDialog} onOpenChange={setShowRequestDialog} onSuccess={() => mutate()} />

      {selectedOff && (
        <ReviewOffDialog
          open={showReviewDialog}
          onOpenChange={setShowReviewDialog}
          off={selectedOff}
          onSuccess={() => {
            mutate()
            setSelectedOff(null)
          }}
        />
      )}
    </>
  )
}
