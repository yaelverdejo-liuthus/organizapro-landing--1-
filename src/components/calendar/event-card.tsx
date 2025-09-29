"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Event {
  id: string
  title: string
  description: string | null
  start_date: string
  end_date: string
  color: string
}

interface EventCardProps {
  event: Event
  userId: string
}

export function EventCard({ event, userId }: EventCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que quieres eliminar este evento?")) return

    setIsDeleting(true)
    const supabase = createClient()

    const { error } = await supabase.from("events").delete().eq("id", event.id).eq("user_id", userId)

    if (!error) {
      router.refresh()
    }
    setIsDeleting(false)
  }

  return (
    <Card className="border-l-4" style={{ borderLeftColor: event.color }}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 dark:text-white">{event.title}</h3>
            {event.description && <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{event.description}</p>}
            <p className="text-xs text-gray-500 mt-2">
              {format(new Date(event.start_date), "HH:mm", { locale: es })} -{" "}
              {format(new Date(event.end_date), "HH:mm", { locale: es })}
            </p>
          </div>
          <div className="flex items-center space-x-1 ml-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
