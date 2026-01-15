"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Play, Square, Coffee, AlertCircle } from "lucide-react"

interface ClockInOutProps {
  currentEntry: any
  sites: any[]
  onTimeEntryUpdated: () => void
}

export function ClockInOut({ currentEntry, sites, onTimeEntryUpdated }: ClockInOutProps) {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [selectedSite, setSelectedSite] = useState("")
  const [notes, setNotes] = useState("")
  const [onBreak, setOnBreak] = useState(false)
  const [loading, setLoading] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // Update current time every second
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
        },
      )
    }
  }, [])

  const handleClockIn = async () => {
    if (!selectedSite) {
      alert("Please select a site")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/time-entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee_id: 1, // This would come from authentication
          site_id: Number.parseInt(selectedSite),
          clock_in_latitude: location?.latitude,
          clock_in_longitude: location?.longitude,
          notes: notes.trim() || null,
        }),
      })

      if (response.ok) {
        onTimeEntryUpdated()
        setNotes("")
      }
    } catch (error) {
      console.error("Error clocking in:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleClockOut = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/time-entries/${currentEntry.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clock_out_latitude: location?.latitude,
          clock_out_longitude: location?.longitude,
          notes: notes.trim() || null,
        }),
      })

      if (response.ok) {
        onTimeEntryUpdated()
        setNotes("")
      }
    } catch (error) {
      console.error("Error clocking out:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBreak = async (breakType: "start" | "end") => {
    setLoading(true)
    try {
      const response = await fetch("/api/break-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          time_entry_id: currentEntry.id,
          break_type: breakType,
          notes: notes.trim() || null,
        }),
      })

      if (response.ok) {
        setOnBreak(breakType === "start")
        onTimeEntryUpdated()
        setNotes("")
      }
    } catch (error) {
      console.error("Error managing break:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString()
  }

  const formatDuration = (startTime: string) => {
    const start = new Date(startTime)
    const now = new Date()
    const diffMs = now.getTime() - start.getTime()
    const hours = Math.floor(diffMs / (1000 * 60 * 60))
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-6">
      {/* Current Time Display */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6 text-center">
          <div className="text-4xl font-bold text-primary mb-2">{formatTime(currentTime)}</div>
          <div className="text-muted-foreground">
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      {currentEntry ? (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Clock className="h-5 w-5" />
              Currently Clocked In
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Clock In Time:</span>
                <div>{new Date(currentEntry.clock_in_time).toLocaleString()}</div>
              </div>
              <div>
                <span className="font-medium">Duration:</span>
                <div className="text-lg font-bold text-green-700">{formatDuration(currentEntry.clock_in_time)}</div>
              </div>
              <div>
                <span className="font-medium">Site:</span>
                <div>{currentEntry.site_name}</div>
              </div>
              <div>
                <span className="font-medium">Status:</span>
                <Badge variant={onBreak ? "secondary" : "default"}>{onBreak ? "On Break" : "Working"}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Notes (Optional)</label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes about your shift"
                rows={2}
              />
            </div>

            <div className="flex gap-2">
              {!onBreak ? (
                <Button
                  variant="outline"
                  onClick={() => handleBreak("start")}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <Coffee className="h-4 w-4" />
                  Start Break
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => handleBreak("end")}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  End Break
                </Button>
              )}

              <Button
                onClick={handleClockOut}
                disabled={loading}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700"
              >
                <Square className="h-4 w-4" />
                {loading ? "Clocking Out..." : "Clock Out"}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Clock In
            </CardTitle>
            <CardDescription>Start your shift by clocking in at your assigned site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Site</label>
              <Select value={selectedSite} onValueChange={setSelectedSite}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your work site" />
                </SelectTrigger>
                <SelectContent>
                  {sites.map((site) => (
                    <SelectItem key={site.id} value={site.id.toString()}>
                      {site.name} - {site.address}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Notes (Optional)</label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes about starting your shift"
                rows={2}
              />
            </div>

            {location && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-green-600" />
                Location verified: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
              </div>
            )}

            {!location && (
              <div className="flex items-center gap-2 text-sm text-orange-600">
                <AlertCircle className="h-4 w-4" />
                Location access required for clock in
              </div>
            )}

            <Button
              onClick={handleClockIn}
              disabled={loading || !selectedSite || !location}
              className="w-full flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <Play className="h-4 w-4" />
              {loading ? "Clocking In..." : "Clock In"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
