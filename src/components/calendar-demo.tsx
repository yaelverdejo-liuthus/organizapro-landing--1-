"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, MapPin } from "lucide-react"

export function CalendarDemo() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState<"month" | "week" | "day">("month")

  const events = [
    {
      id: 1,
      title: "Reunión de equipo",
      time: "09:00 - 10:00",
      type: "meeting",
      attendees: 5,
      location: "Sala de juntas",
    },
    {
      id: 2,
      title: "Presentación cliente",
      time: "14:00 - 15:30",
      type: "presentation",
      attendees: 3,
      location: "Online",
    },
    {
      id: 3,
      title: "Revisión proyecto",
      time: "16:00 - 17:00",
      type: "review",
      attendees: 2,
      location: "Oficina",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="font-serif text-2xl font-bold">Calendario Inteligente</h2>
        <div className="flex gap-2">
          {(["month", "week", "day"] as const).map((viewType) => (
            <Button
              key={viewType}
              variant={view === viewType ? "default" : "outline"}
              size="sm"
              onClick={() => setView(viewType)}
            >
              {viewType === "month" ? "Mes" : viewType === "week" ? "Semana" : "Día"}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Enero 2024
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["L", "M", "X", "J", "V", "S", "D"].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 6 + 1
                const isToday = day === 15
                const hasEvents = [15, 16, 18, 22].includes(day)

                return (
                  <button
                    key={i}
                    className={`
                      aspect-square p-2 text-sm rounded-md transition-colors relative
                      ${day < 1 || day > 31 ? "text-muted-foreground/50" : "hover:bg-muted"}
                      ${isToday ? "bg-primary text-primary-foreground" : ""}
                    `}
                    onClick={() => day >= 1 && day <= 31 && setSelectedDate(new Date(2024, 0, day))}
                  >
                    {day >= 1 && day <= 31 ? day : ""}
                    {hasEvents && (
                      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
                    )}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Events Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle>Eventos de hoy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="border rounded-lg p-3 space-y-2">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium">{event.title}</h4>
                  <Badge variant="secondary" className="text-xs">
                    {event.type}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {event.time}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {event.attendees} participantes
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {event.location}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
