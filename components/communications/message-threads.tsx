"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Users, Clock, MapPin } from "lucide-react"
import { ChatDialog } from "./chat-dialog"

interface MessageThread {
  id: number
  title: string
  thread_type: string
  message_count: number
  last_message: string
  last_message_time: string
  participant_count: number
  unread_count: number
  site_name?: string
}

interface MessageThreadsProps {
  threads: MessageThread[]
  employees: any[]
  sites: any[]
  onThreadUpdated: () => void
}

export function MessageThreads({ threads, employees, sites, onThreadUpdated }: MessageThreadsProps) {
  const [selectedThread, setSelectedThread] = useState<MessageThread | null>(null)

  const getThreadTypeBadge = (type: string) => {
    const variants = {
      direct: "default",
      group: "secondary",
      broadcast: "outline",
      incident: "destructive",
    } as const

    return (
      <Badge variant={variants[type as keyof typeof variants] || "default"} className="text-xs">
        {type.replace("_", " ").toUpperCase()}
      </Badge>
    )
  }

  const formatTime = (timeString: string) => {
    const date = new Date(timeString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return "Just now"
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  if (threads.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No message threads found. Start a new conversation to get started.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {threads.map((thread) => (
        <Card
          key={thread.id}
          className="hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => setSelectedThread(thread)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{thread.title}</h3>
                  {getThreadTypeBadge(thread.thread_type)}
                  {thread.unread_count > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {thread.unread_count} new
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                  {thread.last_message || "No messages yet"}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {thread.participant_count} participants
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    {thread.message_count} messages
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTime(thread.last_message_time)}
                  </div>
                  {thread.site_name && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {thread.site_name}
                    </div>
                  )}
                </div>
              </div>

              <Button variant="outline" size="sm">
                Open Chat
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {selectedThread && (
        <ChatDialog
          thread={selectedThread}
          open={!!selectedThread}
          onOpenChange={(open) => !open && setSelectedThread(null)}
          employees={employees}
          onMessageSent={onThreadUpdated}
        />
      )}
    </div>
  )
}
