"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Send, Clock, User } from "lucide-react"

interface Message {
  id: number
  sender_name: string
  message_text: string
  message_type: string
  created_at: string
  is_own_message: boolean
}

interface ChatDialogProps {
  thread: any
  open: boolean
  onOpenChange: (open: boolean) => void
  employees: any[]
  onMessageSent: () => void
}

export function ChatDialog({ thread, open, onOpenChange, employees, onMessageSent }: ChatDialogProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && thread) {
      fetchMessages()
    }
  }, [open, thread])

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const fetchMessages = async () => {
    try {
      const response = await fetch(`/api/message-threads/${thread.id}/messages`)
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error("Error fetching messages:", error)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`/api/message-threads/${thread.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message_text: newMessage,
          message_type: "text",
          sender_id: 1, // This would come from authentication
        }),
      })

      if (response.ok) {
        setNewMessage("")
        fetchMessages()
        onMessageSent()
      }
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleString()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle>{thread.title}</DialogTitle>
          <DialogDescription>
            {thread.thread_type.replace("_", " ").toUpperCase()} • {thread.participant_count} participants
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea className="flex-1 p-4 border rounded-md" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">No messages yet. Start the conversation!</div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`flex ${message.is_own_message ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.is_own_message ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {!message.is_own_message && (
                        <div className="flex items-center gap-1 text-xs mb-1">
                          <User className="h-3 w-3" />
                          {message.sender_name}
                        </div>
                      )}
                      <div className="text-sm">{message.message_text}</div>
                      <div className="flex items-center gap-1 text-xs mt-1 opacity-70">
                        <Clock className="h-3 w-3" />
                        {formatTime(message.created_at)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          <form onSubmit={handleSendMessage} className="flex gap-2 mt-4">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              disabled={loading}
              className="flex-1"
            />
            <Button type="submit" disabled={loading || !newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
