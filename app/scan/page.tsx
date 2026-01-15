"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, QrCode, Wifi, CheckCircle, AlertCircle } from "lucide-react"

export default function ScanPage() {
  const [scanResult, setScanResult] = useState<string>("")
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [notes, setNotes] = useState("")
  const [scanning, setScanning] = useState(false)
  const [lastScan, setLastScan] = useState<any>(null)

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

  const handleScan = async () => {
    if (!scanResult.trim()) return

    setScanning(true)
    try {
      const response = await fetch("/api/checkpoint-scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scan_data: scanResult,
          gps_latitude: location?.latitude,
          gps_longitude: location?.longitude,
          notes: notes.trim() || null,
          scan_type: "manual",
        }),
      })

      if (response.ok) {
        const result = await response.json()
        setLastScan(result)
        setScanResult("")
        setNotes("")
      }
    } catch (error) {
      console.error("Error recording scan:", error)
    } finally {
      setScanning(false)
    }
  }

  const simulateQRScan = () => {
    // Simulate QR code scanning
    setScanResult("checkpoint:1:Main Entrance")
  }

  const simulateNFCScan = () => {
    // Simulate NFC tag scanning
    setScanResult("nfc:tag:entrance-001")
  }

  return (
    <div className="container mx-auto p-6 max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">Checkpoint Scanner</h1>
        <p className="text-muted-foreground">Scan checkpoints during your patrol</p>
      </div>

      {location && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              Current Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Scan Checkpoint</CardTitle>
          <CardDescription>Use QR code, NFC, or manual entry to record checkpoint visits</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={simulateQRScan} className="flex items-center gap-2 bg-transparent">
              <QrCode className="h-4 w-4" />
              QR Scan
            </Button>
            <Button variant="outline" onClick={simulateNFCScan} className="flex items-center gap-2 bg-transparent">
              <Wifi className="h-4 w-4" />
              NFC Scan
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Manual Entry</label>
            <Input
              value={scanResult}
              onChange={(e) => setScanResult(e.target.value)}
              placeholder="Enter checkpoint ID or scan data"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Notes (Optional)</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any observations or notes"
              rows={2}
            />
          </div>

          <Button onClick={handleScan} disabled={!scanResult.trim() || scanning} className="w-full">
            {scanning ? "Recording..." : "Record Checkpoint"}
          </Button>
        </CardContent>
      </Card>

      {lastScan && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">Checkpoint Recorded</span>
            </div>
            <div className="text-sm text-green-700">
              <div>Scan: {lastScan.scan_data}</div>
              <div>Time: {new Date(lastScan.scan_time).toLocaleString()}</div>
              {lastScan.notes && <div>Notes: {lastScan.notes}</div>}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Instructions</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground space-y-2">
          <div className="flex items-start gap-2">
            <QrCode className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Tap "QR Scan" and point camera at QR code</span>
          </div>
          <div className="flex items-start gap-2">
            <Wifi className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Tap "NFC Scan" and hold phone near NFC tag</span>
          </div>
          <div className="flex items-start gap-2">
            <AlertCircle className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span>Ensure location services are enabled for accurate tracking</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
