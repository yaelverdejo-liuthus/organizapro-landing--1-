"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, CheckCircle, Circle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { CreateTaskDialog } from "./create-task-dialog"

interface Task {
  id: string
  title: string
  completed: boolean
  priority: string
  due_date: string | null
  created_at: string
}

interface List {
  id: string
  title: string
  description: string | null
  color: string
  created_at: string
  tasks: Task[]
}

interface ListCardProps {
  list: List
  userId: string
}

export function ListCard({ list, userId }: ListCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCreateTask, setShowCreateTask] = useState(false)

  const completedTasks = list.tasks.filter((task) => task.completed).length
  const totalTasks = list.tasks.length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const handleDeleteList = async () => {
    if (!confirm("¿Estás seguro de que quieres eliminar esta lista y todas sus tareas?")) return

    setIsDeleting(true)
    const supabase = createClient()

    const { error } = await supabase.from("lists").delete().eq("id", list.id).eq("user_id", userId)

    if (!error) {
      router.refresh()
    }
    setIsDeleting(false)
  }

  const handleToggleTask = async (taskId: string, completed: boolean) => {
    const supabase = createClient()

    const { error } = await supabase
      .from("tasks")
      .update({ completed: !completed })
      .eq("id", taskId)
      .eq("user_id", userId)

    if (!error) {
      router.refresh()
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta"
      case "medium":
        return "Media"
      case "low":
        return "Baja"
      default:
        return "Media"
    }
  }

  return (
    <>
      <Card className="border-l-4" style={{ borderLeftColor: list.color }}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{list.title}</CardTitle>
              {list.description && <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{list.description}</p>}
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {completedTasks}/{totalTasks} tareas
                </span>
                {totalTasks > 0 && <Badge variant="secondary">{completionRate}% completado</Badge>}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeleteList}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 mb-4">
            {list.tasks.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <button onClick={() => handleToggleTask(task.id, task.completed)} className="flex-shrink-0">
                  {task.completed ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm truncate ${
                      task.completed ? "line-through text-gray-500" : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {task.title}
                  </p>
                </div>
                <Badge className={getPriorityColor(task.priority)}>{getPriorityText(task.priority)}</Badge>
              </div>
            ))}
            {list.tasks.length > 3 && (
              <p className="text-sm text-gray-500 text-center">+{list.tasks.length - 3} tareas más</p>
            )}
          </div>

          <Button variant="outline" size="sm" onClick={() => setShowCreateTask(true)} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Tarea
          </Button>
        </CardContent>
      </Card>

      <CreateTaskDialog open={showCreateTask} onOpenChange={setShowCreateTask} listId={list.id} userId={userId} />
    </>
  )
}
