"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, MapPin, Smartphone, Wifi } from "lucide-react"
import { CheckpointList } from "@/components/checkpoints/checkpoint-list"
import { AddCheckpointDialog } from "@/components/checkpoints/add-checkpoint-dialog"

interface Site {
  id: number
  name: string
  address: string
}

export default function CheckpointsPage() {
  const [checkpoints, setCheckpoints] = useState([])
  const [sites, setSites] = useState<Site[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSite, setSelectedSite] = useState<string>("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCheckpoints()
    fetchSites()
  }, [])

  const fetchCheckpoints = async () => {
    try {
      const response = await fetch("/api/checkpoints")
      const data = await response.json()
      setCheckpoints(data)
    } catch (error) {
      console.error("Error fetching checkpoints:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchSites = async () => {
    try {
      const response = await fetch("/api/sites")
      const data = await response.json()
      setSites(data)
    } catch (error) {
      console.error("Error fetching sites:", error)
    }
  }

  const filteredCheckpoints = checkpoints.filter((checkpoint: any) => {
    const matchesSearch =
      checkpoint.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      checkpoint.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSite = selectedSite === "all" || checkpoint.site_id.toString() === selectedSite
    return matchesSearch && matchesSite
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "qr_code":
        return <Smartphone className="h-4 w-4" />
      case "nfc":
        return <Wifi className="h-4 w-4" />
      case "gps":
        return <MapPin className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  const getTypeBadge = (type: string) => {
    const variants = {
      qr_code: "default",
      nfc: "secondary",
      gps: "outline",
    } as const

    return (
      <Badge variant={variants[type as keyof typeof variants] || "default"} className="flex items-center gap-1">
        {getTypeIcon(type)}
        {type.replace("_", " ").toUpperCase()}
      </Badge>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading checkpoints...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Checkpoint Management</h1>
          <p className="text-muted-foreground">Manage verification points for security patrols</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Checkpoint
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Checkpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{checkpoints.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">QR Code</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {checkpoints.filter((c: any) => c.checkpoint_type === "qr_code").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">NFC Tags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {checkpoints.filter((c: any) => c.checkpoint_type === "nfc").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">GPS Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {checkpoints.filter((c: any) => c.checkpoint_type === "gps").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Checkpoints</CardTitle>
          <CardDescription>Configure verification points that guards must scan during their patrols</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search checkpoints..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedSite}
              onChange={(e) => setSelectedSite(e.target.value)}
              className="px-3 py-2 border border-input bg-background rounded-md text-sm"
            >
              <option value="all">All Sites</option>
              {sites.map((site) => (
                <option key={site.id} value={site.id.toString()}>
                  {site.name}
                </option>
              ))}
            </select>
          </div>

          <CheckpointList
            checkpoints={filteredCheckpoints}
            sites={sites}
            onCheckpointUpdated={fetchCheckpoints}
            getTypeBadge={getTypeBadge}
          />
        </CardContent>
      </Card>

      <AddCheckpointDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        sites={sites}
        onCheckpointAdded={fetchCheckpoints}
      />
    </div>
  )
}
