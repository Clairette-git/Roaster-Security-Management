"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Eye } from "lucide-react"
import { useState } from "react"
import useSWR from "swr"
import { CreatePatrolDialog } from "./create-patrol-dialog"
import { ViewPatrolDialog } from "./view-patrol-dialog"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function PatrolsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [selectedPatrol, setSelectedPatrol] = useState<any>(null)
  const [showViewDialog, setShowViewDialog] = useState(false)

  const {
    data: patrols,
    error,
    mutate,
  } = useSWR("/api/patrols", fetcher, {
    refreshInterval: 30000,
  })

  const filteredPatrols = patrols?.filter(
    (patrol: any) =>
      patrol.patrol_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patrol.patrol_commander_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patrol.vehicle_plate_number?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleView = (patrol: any) => {
    setSelectedPatrol(patrol)
    setShowViewDialog(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-600"
      case "in-progress":
        return "bg-yellow-600"
      case "cancelled":
        return "bg-red-600"
      default:
        return "bg-blue-600"
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Patrol Operations</CardTitle>
              <CardDescription>Schedule and monitor security patrols</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search patrols..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Patrol
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-sm">Patrol #</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Commander</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Driver</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Vehicle</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatrols?.map((patrol: any) => (
                  <tr key={patrol.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{patrol.patrol_number}</td>
                    <td className="py-3 px-4 text-sm">{new Date(patrol.patrol_date).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-sm">
                      {patrol.start_time} - {patrol.end_time || "Ongoing"}
                    </td>
                    <td className="py-3 px-4">{patrol.patrol_commander_name}</td>
                    <td className="py-3 px-4">{patrol.driver_name || "N/A"}</td>
                    <td className="py-3 px-4 font-mono text-sm">{patrol.vehicle_plate_number}</td>
                    <td className="py-3 px-4 text-sm">{patrol.patrol_contact}</td>
                    <td className="py-3 px-4">
                      <Badge className={`capitalize ${getStatusColor(patrol.status)}`}>{patrol.status}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="outline" onClick={() => handleView(patrol)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <CreatePatrolDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} onSuccess={() => mutate()} />

      {selectedPatrol && (
        <ViewPatrolDialog
          open={showViewDialog}
          onOpenChange={setShowViewDialog}
          patrol={selectedPatrol}
          onSuccess={() => {
            mutate()
            setSelectedPatrol(null)
          }}
        />
      )}
    </>
  )
}
