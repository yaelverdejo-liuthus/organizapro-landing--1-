"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, Plus, MoreHorizontal } from "lucide-react"

export function AgendaKanbanDemo() {
  const [tasks, setTasks] = useState({
    todo: [
      { id: 1, title: "Diseñar landing page", assignee: "Ana", priority: "high", time: "4h" },
      { id: 2, title: "Configurar analytics", assignee: "Carlos", priority: "medium", time: "2h" },
    ],
    inProgress: [
      { id: 3, title: "Desarrollar API", assignee: "Luis", priority: "high", time: "6h" },
      { id: 4, title: "Testing unitarios", assignee: "María", priority: "low", time: "3h" },
    ],
    review: [{ id: 5, title: "Revisar documentación", assignee: "Pedro", priority: "medium", time: "1h" }],
    done: [
      { id: 6, title: "Setup inicial proyecto", assignee: "Ana", priority: "high", time: "2h" },
      { id: 7, title: "Configurar CI/CD", assignee: "Carlos", priority: "medium", time: "3h" },
    ],
  })

  const agendaItems = [
    { time: "09:00", title: "Standup diario", type: "meeting", duration: "30min" },
    { time: "10:00", title: "Desarrollar API", type: "task", duration: "2h" },
    { time: "12:00", title: "Almuerzo", type: "break", duration: "1h" },
    { time: "13:00", title: "Revisión código", type: "review", duration: "1h" },
    { time: "14:30", title: "Reunión cliente", type: "meeting", duration: "1h" },
    { time: "16:00", title: "Testing features", type: "task", duration: "2h" },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "meeting":
        return "border-l-blue-500"
      case "task":
        return "border-l-green-500"
      case "review":
        return "border-l-orange-500"
      case "break":
        return "border-l-gray-500"
      default:
        return "border-l-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="font-serif text-2xl font-bold">Agenda y Kanban</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>

      <Tabs defaultValue="kanban" className="w-full">
        <TabsList>
          <TabsTrigger value="kanban">Vista Kanban</TabsTrigger>
          <TabsTrigger value="agenda">Agenda del Día</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(tasks).map(([status, taskList]) => (
              <Card key={status}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center justify-between">
                    <span className="capitalize">
                      {status === "todo"
                        ? "Por Hacer"
                        : status === "inProgress"
                          ? "En Progreso"
                          : status === "review"
                            ? "Revisión"
                            : "Completado"}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {taskList.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {taskList.map((task) => (
                    <div key={task.id} className="p-3 border rounded-lg space-y-2 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                          <span className="text-xs text-muted-foreground">{task.assignee}</span>
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {task.time}
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full text-xs">
                    <Plus className="h-3 w-3 mr-1" />
                    Agregar tarea
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="agenda" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Agenda de Hoy - 15 Enero 2024
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {agendaItems.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-4 p-3 border-l-4 rounded-r-lg ${getTypeColor(item.type)}`}
                  >
                    <div className="text-sm font-mono text-muted-foreground min-w-[50px]">{item.time}</div>
                    <div className="flex-1">
                      <h4 className="font-medium">{item.title}</h4>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{item.duration}</span>
                        <Badge variant="outline" className="text-xs">
                          {item.type === "meeting"
                            ? "Reunión"
                            : item.type === "task"
                              ? "Tarea"
                              : item.type === "review"
                                ? "Revisión"
                                : "Descanso"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resumen del Día</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Tiempo total planificado</span>
                    <span className="font-medium">8h 30min</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Reuniones</span>
                    <span className="font-medium">2 (1h 30min)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tareas de desarrollo</span>
                    <span className="font-medium">4h</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tiempo libre</span>
                    <span className="font-medium">3h</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Próximas tareas</h4>
                  <div className="space-y-2">
                    <div className="text-sm p-2 bg-muted rounded">
                      <div className="font-medium">Preparar presentación</div>
                      <div className="text-xs text-muted-foreground">Mañana 10:00</div>
                    </div>
                    <div className="text-sm p-2 bg-muted rounded">
                      <div className="font-medium">Revisar métricas</div>
                      <div className="text-xs text-muted-foreground">Mañana 15:00</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
