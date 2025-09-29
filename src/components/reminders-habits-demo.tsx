"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Bell, Clock, Repeat, Smartphone, Mail, Calendar } from "lucide-react"

export function RemindersHabitsDemo() {
  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: "Reunión con cliente",
      time: "09:00",
      date: "Hoy",
      type: "meeting",
      channels: ["push", "email"],
      active: true,
      repeat: "none",
    },
    {
      id: 2,
      title: "Tomar agua",
      time: "Cada 2 horas",
      date: "Diario",
      type: "habit",
      channels: ["push"],
      active: true,
      repeat: "daily",
    },
    {
      id: 3,
      title: "Revisar métricas",
      time: "17:00",
      date: "Lunes",
      type: "task",
      channels: ["push", "email"],
      active: false,
      repeat: "weekly",
    },
    {
      id: 4,
      title: "Ejercicio matutino",
      time: "07:00",
      date: "Diario",
      type: "habit",
      channels: ["push"],
      active: true,
      repeat: "daily",
    },
  ])

  const toggleReminder = (id: number) => {
    setReminders(
      reminders.map((reminder) => (reminder.id === id ? { ...reminder, active: !reminder.active } : reminder)),
    )
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "meeting":
        return Calendar
      case "habit":
        return Repeat
      case "task":
        return Clock
      default:
        return Bell
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "meeting":
        return "bg-blue-500"
      case "habit":
        return "bg-green-500"
      case "task":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="font-serif text-2xl font-bold">Recordatorios y Hábitos</h2>
        <Button>
          <Bell className="h-4 w-4 mr-2" />
          Nuevo Recordatorio
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Reminders */}
        <Card>
          <CardHeader>
            <CardTitle>Recordatorios Activos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reminders
              .filter((r) => r.active)
              .map((reminder) => {
                const Icon = getTypeIcon(reminder.type)
                return (
                  <div key={reminder.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(reminder.type)}`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{reminder.title}</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{reminder.time}</span>
                        <span>•</span>
                        <span>{reminder.date}</span>
                        {reminder.repeat !== "none" && (
                          <>
                            <span>•</span>
                            <Badge variant="secondary" className="text-xs">
                              {reminder.repeat === "daily"
                                ? "Diario"
                                : reminder.repeat === "weekly"
                                  ? "Semanal"
                                  : "Mensual"}
                            </Badge>
                          </>
                        )}
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        {reminder.channels.includes("push") && <Smartphone className="h-3 w-3 text-muted-foreground" />}
                        {reminder.channels.includes("email") && <Mail className="h-3 w-3 text-muted-foreground" />}
                      </div>
                    </div>
                    <Switch checked={reminder.active} onCheckedChange={() => toggleReminder(reminder.id)} />
                  </div>
                )
              })}
          </CardContent>
        </Card>

        {/* All Reminders */}
        <Card>
          <CardHeader>
            <CardTitle>Todos los Recordatorios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reminders.map((reminder) => {
              const Icon = getTypeIcon(reminder.type)
              return (
                <div
                  key={reminder.id}
                  className={`flex items-center space-x-3 p-2 rounded-lg ${
                    reminder.active ? "bg-muted/50" : "opacity-50"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${getTypeColor(reminder.type)}`}
                  >
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{reminder.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {reminder.time} • {reminder.date}
                    </div>
                  </div>
                  <Switch checked={reminder.active} onCheckedChange={() => toggleReminder(reminder.id)} size="sm" />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-primary" />
              <div>
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm text-muted-foreground">Recordatorios hoy</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Repeat className="h-5 w-5 text-accent" />
              <div>
                <div className="text-2xl font-bold">85%</div>
                <div className="text-sm text-muted-foreground">Hábitos completados</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-500" />
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-muted-foreground">Pendientes</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
