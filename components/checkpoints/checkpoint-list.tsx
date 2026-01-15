"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Edit, Trash2, MapPin, QrCode } from "lucide-react"
import { EditCheckpointDialog } from "./edit-checkpoint-dialog"
import type { JSX } from "react/jsx-runtime"

interface Checkpoint {
  id: number
  site_id: number
  name: string
  description: string
  checkpoint_type: string
  qr_code?: string
  nfc_tag_id?: string
  gps_latitude?: number
  gps_longitude?: number
  gps_radius?: number
  is_required: boolean
  site_name: string
}

interface CheckpointListProps {
  checkpoints: Checkpoint[]
  sites: Array<{ id: number; name: string; address: string }>
  onCheckpointUpdated: () => void
  getTypeBadge: (type: string) => JSX.Element
}

export function CheckpointList({ checkpoints, sites, onCheckpointUpdated, getTypeBadge }: CheckpointListProps) {
  const [editingCheckpoint, setEditingCheckpoint] = useState<Checkpoint | null>(null)

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this checkpoint?")) return

    try {
      const response = await fetch(`/api/checkpoints/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        onCheckpointUpdated()
      }
    } catch (error) {
      console.error("Error deleting checkpoint:", error)
    }
  }

  const generateQRCode = (checkpoint: Checkpoint) => {
    const qrData = `checkpoint:${checkpoint.id}:${checkpoint.name}`
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`
    window.open(qrUrl, "_blank")
  }

  if (checkpoints.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No checkpoints found. Add your first checkpoint to get started.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {checkpoints.map((checkpoint) => (
        <Card key={checkpoint.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{checkpoint.name}</h3>
                  {getTypeBadge(checkpoint.checkpoint_type)}
                  {checkpoint.is_required && (
                    <Badge variant="destructive" className="text-xs">
                      Required
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{checkpoint.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {checkpoint.site_name}
                  </span>
                  {checkpoint.checkpoint_type === "gps" && checkpoint.gps_latitude && (
                    <span>
                      GPS: {checkpoint.gps_latitude.toFixed(6)}, {checkpoint.gps_longitude?.toFixed(6)}
                    </span>
                  )}
                  {checkpoint.checkpoint_type === "nfc" && checkpoint.nfc_tag_id && (
                    <span>NFC ID: {checkpoint.nfc_tag_id}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {checkpoint.checkpoint_type === "qr_code" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => generateQRCode(checkpoint)}
                    className="flex items-center gap-1"
                  >
                    <QrCode className="h-3 w-3" />
                    QR Code
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => setEditingCheckpoint(checkpoint)}>
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(checkpoint.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {editingCheckpoint && (
        <EditCheckpointDialog
          checkpoint={editingCheckpoint}
          sites={sites}
          open={!!editingCheckpoint}
          onOpenChange={(open) => !open && setEditingCheckpoint(null)}
          onCheckpointUpdated={onCheckpointUpdated}
        />
      )}
    </div>
  )
}
