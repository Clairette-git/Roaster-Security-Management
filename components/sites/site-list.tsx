"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EditSiteDialog } from "./edit-site-dialog"
import { Search, MapPin, Phone, Mail, FileText } from "lucide-react"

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

export function SiteList() {
  const [sites, setSites] = useState<Site[]>([])
  const [filteredSites, setFilteredSites] = useState<Site[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSites()
  }, [])

  useEffect(() => {
    filterSites()
  }, [sites, searchTerm, statusFilter])

  const fetchSites = async () => {
    try {
      const response = await fetch("/api/sites")
      if (response.ok) {
        const data = await response.json()
        setSites(data)
      }
    } catch (error) {
      console.error("Failed to fetch sites:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterSites = () => {
    let filtered = sites

    if (searchTerm) {
      filtered = filtered.filter(
        (site) =>
          site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          site.site_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          site.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
          site.city.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((site) => site.status === statusFilter)
    }

    setFilteredSites(filtered)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-secondary text-secondary-foreground"
      case "inactive":
        return "bg-destructive text-destructive-foreground"
      case "maintenance":
        return "bg-accent text-accent-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading sites...</div>
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Sites</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, code, address, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Site Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSites.map((site) => (
          <Card key={site.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{site.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">Code: {site.site_code}</p>
                </div>
                <Badge className={getStatusColor(site.status)}>{site.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <div>{site.address}</div>
                    <div className="text-muted-foreground">
                      {site.city}, {site.state} {site.zip_code}
                    </div>
                  </div>
                </div>

                {site.contact_person && (
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>Contact: {site.contact_person}</span>
                  </div>
                )}

                {site.contact_phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{site.contact_phone}</span>
                  </div>
                )}

                {site.contact_email && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{site.contact_email}</span>
                  </div>
                )}
              </div>

              {site.required_certifications && site.required_certifications.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Required Certifications</p>
                  <div className="flex flex-wrap gap-1">
                    {site.required_certifications.map((cert, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {site.special_instructions && (
                <div>
                  <p className="text-sm font-medium mb-1">Special Instructions</p>
                  <p className="text-xs text-muted-foreground">{site.special_instructions}</p>
                </div>
              )}

              <div className="pt-2">
                <EditSiteDialog site={site} onUpdate={fetchSites}>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Edit Site
                  </Button>
                </EditSiteDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSites.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No sites found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
