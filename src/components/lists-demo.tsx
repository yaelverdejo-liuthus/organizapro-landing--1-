"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Users, MessageCircle } from "lucide-react"

export function ListsDemo() {
  const [lists, setLists] = useState([
    {
      id: 1,
      name: "Proyecto Web",
      tasks: [
        { id: 1, text: "Diseñar mockups", completed: true, assignee: "Ana" },
        { id: 2, text: "Desarrollar frontend", completed: false, assignee: "Carlos" },
        { id: 3, text: "Configurar backend", completed: false, assignee: "Luis" },
        { id: 4, text: "Testing y QA", completed: false, assignee: "María" },
      ],
      collaborators: 4,
      comments: 12,
    },
    {
      id: 2,
      name: "Marketing Q1",
      tasks: [
        { id: 5, text: "Campaña redes sociales", completed: true, assignee: "Sara" },
        { id: 6, text: "Contenido blog", completed: false, assignee: "Pedro" },
        { id: 7, text: "Email marketing", completed: false, assignee: "Ana" },
      ],
      collaborators: 3,
      comments: 8,
    },
  ])

  const [newTask, setNewTask] = useState("")

  const toggleTask = (listId: number, taskId: number) => {
    setLists(
      lists.map((list) =>
        list.id === listId
          ? {
              ...list,
              tasks: list.tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)),
            }
          : list,
      ),
    )
  }

  const addTask = (listId: number) => {
    if (!newTask.trim()) return

    setLists(
      lists.map((list) =>
        list.id === listId
          ? {
              ...list,
              tasks: [
                ...list.tasks,
                {
                  id: Date.now(),
                  text: newTask,
                  completed: false,
                  assignee: "Tú",
                },
              ],
            }
          : list,
      ),
    )
    setNewTask("")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="font-serif text-2xl font-bold">Listas Colaborativas</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Lista
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {lists.map((list) => (
          <Card key={list.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">{list.name}</CardTitle>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {list.collaborators}
                  </div>
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    {list.comments}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Tasks */}
              <div className="space-y-3">
                {list.tasks.map((task) => (
                  <div key={task.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50">
                    <Checkbox checked={task.completed} onCheckedChange={() => toggleTask(list.id, task.id)} />
                    <span className={`flex-1 ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                      {task.text}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {task.assignee}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Add new task */}
              <div className="flex space-x-2">
                <Input
                  placeholder="Nueva tarea..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTask(list.id)}
                />
                <Button size="sm" onClick={() => addTask(list.id)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Progress */}
              <div className="pt-2">
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                  <span>Progreso</span>
                  <span>
                    {list.tasks.filter((t) => t.completed).length}/{list.tasks.length}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(list.tasks.filter((t) => t.completed).length / list.tasks.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
